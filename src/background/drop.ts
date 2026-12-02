import OBR, { type Item, type Layer, type ToolEvent, type Vector2 } from "@owlbear-rodeo/sdk";
import { DRAG_CHANNEL, PLAY_CHANNEL } from "../shared/constants";
import { fxOf } from "../shared/fxSettings";
import { t } from "../i18n";
import { loadPlayerState, savePlayerState } from "../shared/storage";
import { getCard } from "../data/cards";
import { cardName } from "../i18n/content";
import type { DragMessage, PlayEvent } from "../shared/types";

/**
 * Controle da carta sendo jogada ("armada").
 *
 * O arrasto começa na mão (iframe do popover). Quando o mouse sai da mão, nem sempre o
 * navegador devolve o "soltar" para o iframe — por isso o background é quem decide:
 * - se a mão avisar que a carta foi solta fora dela, usa a posição calculada pela mão;
 * - se o tabuleiro receber o soltar/clique (ferramenta DaggerCards ativa), usa a posição exata
 *   do tabuleiro. Assim, se a carta ficar "flutuando", basta clicar no mapa para usá-la;
 * - Esc cancela.
 * O efeito só acontece se a carta cair sobre Mapa, Desenho, Objeto, Montaria ou Personagem.
 */

const DROP_LAYERS: Layer[] = ["MAP", "DRAWING", "PROP", "MOUNT", "CHARACTER"];
/** Tempo máximo que uma carta fica armada sem ser usada. */
const ARMED_TIMEOUT_MS = 30_000;

let armed: { cardId: string; since: number } | null = null;

const log = (...args: unknown[]) => console.info("[DaggerCards]", ...args);

function sendDrag(msg: DragMessage) {
  return OBR.broadcast.sendMessage(DRAG_CHANNEL, msg, { destination: "LOCAL" });
}

function isArmed() {
  if (armed && Date.now() - armed.since > ARMED_TIMEOUT_MS) {
    cancel("tempo esgotado");
  }
  return armed !== null;
}

function cancel(reason: string) {
  if (!armed) return;
  log("carta cancelada:", reason);
  const cardId = armed.cardId;
  armed = null;
  sendDrag({ type: "end", cardId, played: false, source: "board" });
}

const inside = (p: Vector2, b: { min: Vector2; max: Vector2 }) =>
  p.x >= b.min.x && p.x <= b.max.x && p.y >= b.min.y && p.y <= b.max.y;

/** A posição está sobre algum item das camadas permitidas? (mapas primeiro, que cobrem mais área) */
async function isOnBoard(position: Vector2, target?: Item): Promise<boolean> {
  if (target && DROP_LAYERS.includes(target.layer)) return true;
  const items = await OBR.scene.items.getItems((item) => DROP_LAYERS.includes(item.layer) && item.visible);
  const ordered = [...items.filter((i) => i.layer === "MAP"), ...items.filter((i) => i.layer !== "MAP")];
  for (let i = 0; i < ordered.length; i += 25) {
    const chunk = ordered.slice(i, i + 25);
    const bounds = await Promise.all(chunk.map((item) => OBR.scene.items.getItemBounds([item.id])));
    if (bounds.some((b) => inside(position, b))) return true;
  }
  return false;
}

async function playAt(position: Vector2, target?: Item) {
  if (!armed) return;
  const { cardId } = armed;
  armed = null; // evita jogar duas vezes (mão e tabuleiro podem avisar ao mesmo tempo)

  const valid = await isOnBoard(position, target);
  log("carta solta", { cardId, position, layer: target?.layer, valid });
  await sendDrag({ type: "end", cardId, played: valid, source: "board" });

  if (!valid) {
    OBR.notification.show(t("notice.dropInvalid"), "WARNING");
    return;
  }

  const [playerId, playerName] = await Promise.all([OBR.player.getId(), OBR.player.getName()]);
  // Preferências de efeito do jogador (tamanho, cor, ligado/desligado) vão junto: todos veem igual.
  const state = await loadPlayerState(playerId);
  const fx = fxOf(state);
  const card = getCard(cardId);
  const event: PlayEvent = {
    id: crypto.randomUUID(),
    cardId,
    playerId,
    playerName,
    position,
    fx,
    // Cartas do mestre vão junto: a camada de efeitos não lê a sala.
    card: card?.custom ? card : undefined,
    at: Date.now(),
  };
  await OBR.broadcast.sendMessage(PLAY_CHANNEL, event, { destination: "ALL" });

  // Pergaminho de uso único jogado no mapa: sai da mão e volta para a reserva.
  if (card?.singleUse && state?.hand.includes(cardId)) {
    const { [cardId]: _, ...used } = state.used;
    await savePlayerState({
      ...state,
      hand: state.hand.filter((id) => id !== cardId),
      vault: [...state.vault.filter((id) => id !== cardId), cardId],
      used,
    });
    OBR.notification.show(t("notice.scrollUsed", { card: cardName(card) }), "INFO");
  }
}

/** Mensagens da mão: início do arrasto e "soltei fora da mão" (com a posição na tela). */
export function listenHandDrag() {
  OBR.broadcast.onMessage(DRAG_CHANNEL, async ({ data }) => {
    const msg = data as DragMessage;
    if (!msg?.type) return;
    if (msg.type === "start") {
      armed = { cardId: msg.cardId, since: Date.now() };
      log("carta armada", msg.cardId);
    } else if (msg.type === "cancel") {
      cancel("Esc na mão");
    } else if (msg.type === "end" && msg.source === "hand" && armed?.cardId === msg.cardId) {
      if (msg.played && msg.x !== undefined && msg.y !== undefined) {
        playAt(await OBR.viewport.inverseTransformPoint({ x: msg.x, y: msg.y }));
      } else {
        cancel("solta dentro da mão");
      }
    }
  });
}

/** Handlers do modo da ferramenta (tabuleiro). Retornam true quando consumiram o evento. */
export const boardHandlers = {
  onToolUp(_ctx: unknown, event: ToolEvent) {
    if (isArmed()) playAt(event.pointerPosition, event.target);
  },
  onToolDragEnd(_ctx: unknown, event: ToolEvent) {
    if (isArmed()) playAt(event.pointerPosition, event.target);
  },
  onToolClick(_ctx: unknown, event: ToolEvent) {
    if (!isArmed()) return;
    playAt(event.pointerPosition, event.target);
    return true;
  },
  onKeyDown(_ctx: unknown, event: { key: string }) {
    if (event.key === "Escape") cancel("Esc");
  },
};
