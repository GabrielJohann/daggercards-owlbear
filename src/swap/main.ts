import OBR from "@owlbear-rodeo/sdk";
import "../styles/base.css";
import "../styles/card.css";
import "../styles/modal.css";
import "./swap.css";
import { countTowardLimit, countsTowardLimit, getCard } from "../data/cards";
import { escapeHtml, renderCard } from "../shared/cardView";
import { resourcesOf } from "../shared/resources";
import { renderKeepingScroll } from "../shared/dom";
import { MAX_HAND, SPEND_CHANNEL, SWAP_MODAL_ID } from "../shared/constants";
import { previewStates } from "../shared/preview";
import { loadPlayerState, onStatesChange, savePlayerStateSince } from "../shared/storage";
import type { CardDef, PlayerCardState, SpendMessage } from "../shared/types";
import { onLangChange, t } from "../i18n";
import { cardName } from "../i18n/content";

/** Nome da carta no idioma atual (para as mensagens de troca). */
const nameOf = (id: string) => { const c = getCard(id); return c ? cardName(c) : id; };

const LIVE = OBR.isAvailable;
const app = document.getElementById("app")!;

interface SwapView {
  state?: PlayerCardState;
  vaultPick?: string;
  handPick?: string;
  message?: string;
  /** Troca esperando a resposta "está num descanso?" (carta da reserva com custo de troca). */
  pending?: "swap" | "to-hand";
}

const view: SwapView = {};

/** Custo de troca da carta que vai sair da reserva. */
const swapCostOf = (id: string | undefined) => (id ? (getCard(id)?.swapCost ?? 0) : 0);

function cardsOf(ids: string[]): CardDef[] {
  return ids.map(getCard).filter((c): c is CardDef => Boolean(c));
}

function render() {
  const state = view.state;
  if (!state) {
    renderKeepingScroll(app, `
      <div class="modal">
        <header class="modal__header">
          <h1>${t("swap.title")}</h1>
          <button class="icon-btn" data-action="close" title="${t("swap.close")}">✕</button>
        </header>
        <div class="modal__body"><p class="muted">${t("swap.noCards")}</p></div>
      </div>`);
    return;
  }

  const vault = cardsOf(state.vault);
  const hand = cardsOf(state.hand);
  const handCount = countTowardLimit(state.hand);
  const handFull = handCount >= MAX_HAND;

  // Cartas `noLimit` não podem ir para a reserva, então não são selecionáveis na mão.
  const pickable = (cards: CardDef[], zone: "vault" | "hand", picked?: string) =>
    cards
      .map((c) => {
        const locked = zone === "hand" && c.noLimit;
        return `
          <button class="pick" data-action="pick-${zone}" data-card-id="${c.id}" ${locked ? `disabled title="${t("swap.locked")}"` : ""}>
            ${renderCard(c, { selected: c.id === picked, used: Boolean(state.used[c.id]) })}
          </button>`;
      })
      .join("");

  const canSwap = Boolean(view.vaultPick && view.handPick);
  // Pergaminhos não contam no limite: sempre podem voltar para a mão.
  const canMoveToHand = Boolean(view.vaultPick && (!handFull || !countsTowardLimit(view.vaultPick)));
  const canMoveToVault = Boolean(view.handPick && !view.vaultPick);

  renderKeepingScroll(app, `
    <div class="modal">
      <header class="modal__header">
        <div>
          <h1>${t("swap.title")}</h1>
          <p class="muted">${t("swap.subtitle", { max: MAX_HAND })}</p>
        </div>
        <button class="icon-btn" data-action="close" title="${t("swap.close")}">✕</button>
      </header>

      <div class="modal__body" data-keep-scroll="body">
        <section class="zone">
          <h2>${t("swap.vault")} <span class="muted">(${vault.length})</span></h2>
          <div class="card-grid">
            ${vault.length ? pickable(vault, "vault", view.vaultPick) : `<p class="muted">${t("swap.vaultEmpty")}</p>`}
          </div>
        </section>

        <section class="zone">
          <h2>${t("swap.hand")} <span class="muted">(${handCount}/${MAX_HAND})</span></h2>
          <div class="card-grid">
            ${hand.length ? pickable(hand, "hand", view.handPick) : `<p class="muted">${t("swap.handEmpty")}</p>`}
          </div>
        </section>
      </div>

      <footer class="modal__footer">
        <div class="summary">${view.message ? `<span class="swap-msg">${view.message}</span>` : ""}</div>
        <div class="footer-actions">
          <button data-action="to-vault" ${canMoveToVault ? "" : "disabled"} title="${t("swap.toVaultTitle")}">${t("swap.toVault")}</button>
          <button data-action="to-hand" ${canMoveToHand ? "" : "disabled"} title="${t("swap.toHandTitle")}">${t("swap.toHand")}</button>
          <button class="primary" data-action="swap" ${canSwap ? "" : "disabled"}>${t("swap.swap")}</button>
          <button data-action="close">${t("swap.close")}</button>
        </div>
      </footer>
      ${renderRestDialog()}
    </div>`);
}

/** Pergunta se a troca é feita num descanso (no descanso não se marca o custo de troca). */
function renderRestDialog(): string {
  if (!view.pending || !view.vaultPick) return "";
  const cost = swapCostOf(view.vaultPick);
  return `
    <div class="rest-dialog" role="dialog" aria-modal="true">
      <div class="rest-dialog__box">
        <h2>${t("swap.restTitle")}</h2>
        <p>${t("swap.restQuestion", { card: escapeHtml(nameOf(view.vaultPick)), n: cost })}</p>
        <div class="rest-dialog__actions">
          <button data-action="rest-cancel">${t("swap.restCancel")}</button>
          <button data-action="rest-yes">${t("swap.restYes")}</button>
          <button class="primary" data-action="rest-no">◆ ${t("swap.restNo", { n: cost })}</button>
        </div>
      </div>
    </div>`;
}

/**
 * Fora de um descanso, puxar uma carta da reserva marca o custo de troca em Estresse
 * (até o máximo). Devolve o estado com os marcadores atualizados e o texto para a mensagem.
 */
function payCost(state: PlayerCardState, cardId: string, rest: boolean): { state: PlayerCardState; note: string } {
  const cost = swapCostOf(cardId);
  if (rest || cost <= 0) return { state, note: "" };
  const r = resourcesOf(state);
  const free = r.stressMax - r.stress;
  const marked = Math.min(free, cost);
  if (free <= 0) notify(t("notice.stressFull"));
  else if (marked < cost) notify(t("notice.stressCapped", { free }));
  if (marked <= 0) return { state, note: "" };
  r.stress += marked;
  announce(state, cardId, marked);
  return { state: { ...state, resources: r }, note: ` ${t("swap.stressMarked", { n: marked })}` };
}

function notify(message: string) {
  if (LIVE) OBR.notification.show(message, "WARNING");
  else console.warn("[preview]", message);
}

/** Avisa a mesa (como os botões das cartas): "Fulano: Marcou 1 Estresse — Carta". */
function announce(state: PlayerCardState, cardId: string, amount: number) {
  const card = getCard(cardId);
  const msg: SpendMessage = { playerName: state.playerName, cardId, cardName: card?.name ?? cardId, resource: "stress", amount };
  if (LIVE) OBR.broadcast.sendMessage(SPEND_CHANNEL, msg, { destination: "ALL" });
  else console.info("[preview] spend", msg);
}

/** Botões Trocar / Mover para a mão: com custo de troca, pergunta antes se é um descanso. */
function request(kind: "swap" | "to-hand") {
  if (swapCostOf(view.vaultPick) > 0) {
    view.pending = kind;
    render();
  } else run(kind, true);
}

function run(kind: "swap" | "to-hand", rest: boolean) {
  view.pending = undefined;
  if (kind === "swap") swap(rest);
  else moveToHand(rest);
}

async function commit(next: PlayerCardState, message: string) {
  const base = view.state;
  view.state = next;
  view.vaultPick = undefined;
  view.handPick = undefined;
  view.message = message;
  render();
  // Mantém cartas que o mestre tenha enviado enquanto esta tela estava aberta.
  if (LIVE) await savePlayerStateSince(next, base);
}

function swap(rest: boolean) {
  const current = view.state;
  const { vaultPick, handPick } = view;
  if (!current || !vaultPick || !handPick) return;
  const { state, note } = payCost(current, vaultPick, rest);
  const hand = state.hand.map((id) => (id === handPick ? vaultPick : id));
  const vault = state.vault.map((id) => (id === vaultPick ? handPick : id));
  commit(
    { ...state, hand, vault },
    t("swap.swapped", { in: nameOf(vaultPick), out: nameOf(handPick) }) + note,
  );
}

function moveToHand(rest: boolean) {
  const current = view.state;
  const id = view.vaultPick;
  if (!current || !id || (countsTowardLimit(id) && countTowardLimit(current.hand) >= MAX_HAND)) return;
  const { state, note } = payCost(current, id, rest);
  commit(
    { ...state, hand: [...state.hand, id], vault: state.vault.filter((x) => x !== id) },
    t("swap.movedToHand", { card: nameOf(id) }) + note,
  );
}

function moveToVault() {
  const state = view.state;
  const id = view.handPick;
  if (!state || !id) return;
  commit(
    { ...state, hand: state.hand.filter((x) => x !== id), vault: [...state.vault, id] },
    t("swap.movedToVault", { card: nameOf(id) }),
  );
}

app.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-action]");
  if (!target) return;
  const id = target.dataset.cardId;

  switch (target.dataset.action) {
    case "pick-vault":
      view.vaultPick = view.vaultPick === id ? undefined : id;
      view.message = undefined;
      render();
      break;
    case "pick-hand":
      view.handPick = view.handPick === id ? undefined : id;
      view.message = undefined;
      render();
      break;
    case "swap":
      request("swap");
      break;
    case "to-hand":
      request("to-hand");
      break;
    case "rest-yes":
      if (view.pending) run(view.pending, true);
      break;
    case "rest-no":
      if (view.pending) run(view.pending, false);
      break;
    case "rest-cancel":
      view.pending = undefined;
      render();
      break;
    case "to-vault":
      moveToVault();
      break;
    case "close":
      if (LIVE) OBR.modal.close(SWAP_MODAL_ID);
      break;
  }
});

if (LIVE) {
  OBR.onReady(async () => {
    const playerId = await OBR.player.getId();
    view.state = await loadPlayerState(playerId);
    render();
    // Acompanha mudanças feitas fora desta tela (ex.: o mestre enviou uma carta).
    onStatesChange((states) => {
      const next = states.find((s) => s.playerId === playerId);
      if (!next) return;
      view.state = next;
      const owned = new Set([...next.hand, ...next.vault]);
      if (view.vaultPick && !next.vault.includes(view.vaultPick)) view.vaultPick = undefined;
      if (view.handPick && !owned.has(view.handPick)) view.handPick = undefined;
      render();
    });
  });
} else {
  view.state = previewStates()[0];
  render();
}

// Trocar o idioma em outra janela da extensão redesenha esta tela.
onLangChange(() => render());
