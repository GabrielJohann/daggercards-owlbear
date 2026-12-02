import OBR from "@owlbear-rodeo/sdk";
import {
  ACTION_LIBRARY_ID,
  ACTION_SETUP_ID,
  FX_IN_CHANNEL,
  FX_OUT_CHANNEL,
  MODE_ID,
  PLAY_CHANNEL,
  SPEND_CHANNEL,
  TOOL_ID,
} from "../shared/constants";
import {
  closeHandPopover,
  newFxInstanceId,
  openFxOverlay,
  openHandPopover,
  openLibraryModal,
  openSetupModal,
} from "../shared/obrUi";
import { spendLabel } from "../shared/cardView";
import type { FxInMessage, FxOutMessage, PlayEvent, SpendMessage } from "../shared/types";
import { boardHandlers, listenHandDrag } from "./drop";
import { getCard } from "../data/cards";
import { onLangChange, t } from "../i18n";
import { cardName } from "../i18n/content";

const log = (...args: unknown[]) => console.info("[DaggerCards]", ...args);

async function setup() {
  const role = await OBR.player.getRole();
  log("background carregado — papel:", role);

  // Ferramenta exibida na barra de ferramentas da direita (para mestre e jogadores).
  await OBR.tool.create({
    id: TOOL_ID,
    icons: [{ icon: "/icon.svg", label: "DaggerCards" }],
    defaultMode: MODE_ID,
  });

  await registerModeAndAction();
  listenHandDrag();
  // Os nomes da ferramenta seguem o idioma escolhido: recria o modo e a ação quando ele muda.
  onLangChange(() => {
    registerModeAndAction().catch((err) => console.error("[DaggerCards] erro ao trocar idioma", err));
  });

  log("ferramenta registrada");

  setupFxRouting();

  // Avisos para a mesa quando alguém gasta Esperança ou marca Estresse por uma carta
  // (montados no idioma de quem recebe).
  OBR.broadcast.onMessage(SPEND_CHANNEL, ({ data }) => {
    const msg = data as SpendMessage;
    if (!msg?.playerName) return;
    const card = msg.cardId ? getCard(msg.cardId) : undefined;
    OBR.notification.show(
      t("notice.spent", { player: msg.playerName, action: spendLabel(msg.resource, msg.amount), card: card ? cardName(card) : msg.cardName }),
      msg.resource === "hope" ? "INFO" : "WARNING",
    );
  });
}

/** Modo "Mão de cartas" e ação "Escolher cartas", com os nomes no idioma atual. */
async function registerModeAndAction() {
  // Modo único da ferramenta: enquanto ativo, a mão de cartas fica aberta na parte de baixo.
  await OBR.tool.createMode({
    id: MODE_ID,
    icons: [
      {
        icon: "/icon.svg",
        label: t("tool.mode"),
        filter: { activeTools: [TOOL_ID] },
      },
    ],
    onActivate: () => {
      openHandPopover().catch((err) => console.error("[DaggerCards] erro ao abrir a mão", err));
    },
    onDeactivate: () => {
      closeHandPopover();
    },
    // Soltar/clicar no tabuleiro com uma carta armada = jogar a carta ali.
    ...boardHandlers,
  });

  // Ação para o jogador (re)escolher classe, nível e cartas.
  await OBR.tool.createAction({
    id: ACTION_SETUP_ID,
    icons: [
      {
        icon: "/setup.svg",
        label: t("tool.setup"),
        filter: { activeTools: [TOOL_ID], roles: ["PLAYER"] },
      },
    ],
    onClick: () => {
      openSetupModal();
    },
  });

  // Ação do mestre: criar cartas de domínio, pergaminhos e itens (biblioteca do mestre).
  await OBR.tool.createAction({
    id: ACTION_LIBRARY_ID,
    icons: [
      {
        icon: "/library.svg",
        label: t("tool.library"),
        filter: { activeTools: [TOOL_ID], roles: ["GM"] },
      },
    ],
    onClick: () => {
      openLibraryModal();
    },
  });
}

/**
 * Encaminha as cartas jogadas para a camada de efeitos (fx.html).
 *
 * A camada só fica aberta enquanto há algo para mostrar. Enquanto ela carrega, os eventos
 * ficam numa fila e são enviados quando ela avisa que está pronta. Cada mensagem espera um
 * "ack": se a camada tiver sido fechada por fora (ex.: Esc fecha modais no Owlbear), o ack
 * não chega e a camada é reaberta com o evento na fila.
 */
const ACK_TIMEOUT_MS = 900;
const OPEN_TIMEOUT_MS = 4000;
const MAX_OPEN_RETRIES = 2;

function setupFxRouting() {
  let state: "closed" | "opening" | "open" = "closed";
  /** Id da abertura atual da camada. Mensagens de aberturas antigas são ignoradas. */
  let instance: string | null = null;
  let queue: PlayEvent[] = [];
  let openTimer = 0;
  let retries = 0;
  const pendingAcks = new Map<string, { timer: number; event?: PlayEvent }>();

  const markClosed = (reason: string) => {
    if (state !== "closed") console.info("[DaggerCards] camada de efeitos indisponível:", reason);
    state = "closed";
    window.clearTimeout(openTimer);
  };

  const ensureOpen = () => {
    if (state !== "closed") return;
    state = "opening";
    // Fecha a abertura anterior (se ainda existir) e abre uma nova com id próprio.
    const previous = instance;
    instance = newFxInstanceId();
    if (previous) OBR.modal.close(previous).catch(() => undefined);
    log("abrindo camada de efeitos", instance);

    window.clearTimeout(openTimer);
    // Se a camada não avisar que está pronta, tenta de novo algumas vezes.
    openTimer = window.setTimeout(() => {
      if (state !== "opening") return;
      markClosed("não respondeu ao abrir");
      if (queue.length && retries++ < MAX_OPEN_RETRIES) ensureOpen();
      else {
        if (queue.length) console.warn("[DaggerCards] efeitos descartados: camada não abriu", queue);
        queue = [];
      }
    }, OPEN_TIMEOUT_MS);
    openFxOverlay(instance).catch((err) => {
      markClosed("erro ao abrir");
      console.error("[DaggerCards] erro ao abrir a camada de efeitos", err);
    });
  };

  const send = (msg: FxInMessage, id: string, event?: PlayEvent) => {
    const timer = window.setTimeout(() => {
      pendingAcks.delete(id);
      if (state === "open") markClosed("sem resposta (provavelmente fechada)");
      if (event) queue.push(event);
      ensureOpen();
    }, ACK_TIMEOUT_MS);
    pendingAcks.set(id, { timer, event });
    OBR.broadcast.sendMessage(FX_IN_CHANNEL, msg, { destination: "LOCAL" });
  };

  const forward = (event: PlayEvent) => send({ type: "play", event }, event.id, event);

  OBR.broadcast.onMessage(PLAY_CHANNEL, ({ data }) => {
    const event = data as PlayEvent;
    if (!event?.cardId) return;
    log("carta jogada recebida", event.cardId, "camada:", state);
    if (state === "open") forward(event);
    else {
      queue.push(event);
      if (state === "closed") retries = 0; // jogada nova: tenta abrir do zero
      ensureOpen();
    }
  });

  // Importante: a camada NÃO é aberta no início do arrasto. Abrir uma janela em tela cheia
  // no meio do arrasto fazia o navegador perder o mouse e a carta ficava presa na tela.

  OBR.broadcast.onMessage(FX_OUT_CHANNEL, ({ data }) => {
    const msg = data as FxOutMessage;
    if (msg?.type === "ack") {
      const pending = pendingAcks.get(msg.id);
      if (pending) window.clearTimeout(pending.timer);
      pendingAcks.delete(msg.id);
    } else if (msg?.type === "ready" && msg.instance === instance) {
      state = "open";
      retries = 0;
      window.clearTimeout(openTimer);
      const toSend = queue;
      queue = [];
      toSend.forEach(forward);
    } else if (msg?.type === "closed" && msg.instance === instance) {
      markClosed("fechou por ociosidade");
      if (queue.length) ensureOpen();
    }
  });
}

OBR.onReady(() => {
  setup().catch((err) => console.error("[DaggerCards] falha ao registrar a ferramenta", err));
});
