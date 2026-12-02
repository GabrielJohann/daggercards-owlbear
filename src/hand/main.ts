import OBR from "@owlbear-rodeo/sdk";
import "../styles/base.css";
import "../styles/card.css";
import "../styles/trackers.css";
import "./hand.css";
import { countTowardLimit, getCard } from "../data/cards";
import { domainsOf, getClass } from "../data/classes";
import { cardColors, escapeHtml, renderCard } from "../shared/cardView";
import { renderKeepingScroll } from "../shared/dom";
import { resourcesOf } from "../shared/resources";
import { renderTracker, trackerLabel } from "../shared/resourceUi";
import { onLangChange, renderLangToggle, t, toggleLang } from "../i18n";
import { cardName, className, domainName } from "../i18n/content";
import {
  DRAG_CHANNEL,
  HAND_POPOVER_ID,
  MAX_HAND,
  SPEND_CHANNEL,
} from "../shared/constants";
import {
  handAnchorFor,
  openHandPopover,
  openLibraryModal,
  openSettingsModal,
  openSetupModal,
  openSwapModal,
  type HandAnchor,
} from "../shared/obrUi";
import { PREVIEW_PLAYER_ID, previewRole, previewStates } from "../shared/preview";
import { onStatesChange, savePlayerState, statesFromMetadata } from "../shared/storage";
import type { CardDef, DragMessage, PlayerCardState, Resource, SpendMessage } from "../shared/types";

/** true dentro do Owlbear Rodeo; false ao abrir a página direto no navegador (modo preview). */
const LIVE = OBR.isAvailable;

/** Tempo para minimizar depois que o mouse sai da mão (evita "piscar"). */
const COLLAPSE_DELAY_MS = 250;
const MAX_QTY = 10;
/** Distância mínima (px) para um clique virar arrasto. */
const DRAG_THRESHOLD = 8;
/** Intervalo para conferir se a janela do Owlbear mudou de tamanho (ex.: DevTools aberto/fechado). */
const VIEWPORT_POLL_MS = 1500;

/**
 * Âncora da mão (centro-inferior), passada na URL por openHandPopover.
 * Com ela sabemos onde o iframe está na tela do Owlbear.
 */
const params = new URLSearchParams(location.search);
const anchor: HandAnchor & { vw: number; vh: number } = {
  left: Number(params.get("ax")) || 0,
  top: Number(params.get("ay")) || 0,
  vw: Number(params.get("vw")) || 0,
  vh: Number(params.get("vh")) || 0,
};

type Zone = "hand" | "vault" | "items";

interface View {
  role: "GM" | "PLAYER";
  myId: string;
  myName: string;
  states: PlayerCardState[];
  online: Set<string>;
  expanded: boolean;
  /** Mestre: jogador cuja mão está sendo exibida. */
  gmSelected?: string;
  /** Mestre: o que mostrar do jogador selecionado (mão, reserva ou itens). */
  gmZone: Zone;
  /** Jogador: mostrar os itens em vez das cartas da mão. */
  showItems: boolean;
  maxWidth: number;
  /** Quantidade escolhida nos controles de valor variável (chave: carta|recurso). */
  qty: Map<string, number>;
}

const app = document.getElementById("app")!;
let view: View;
let setupPrompted = false;

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

function cardsOf(ids: string[]): CardDef[] {
  return ids.map(getCard).filter((c): c is CardDef => Boolean(c));
}

function myState() {
  return view.states.find((s) => s.playerId === view.myId);
}

function renderPeekCard(card: CardDef, used: boolean) {
  return `
    <div class="peek-card ${used ? "is-used" : ""}" style="--domain:${cardColors(card).color}" title="${escapeHtml(cardName(card))}">
      <span class="peek-card__lvl">${card.kind === "scroll" ? "✉" : card.level}</span>
      <span class="peek-card__name">${escapeHtml(cardName(card))}</span>
    </div>`;
}

function renderDeck(count: number, action: string, label: string, active = false, attrs = "") {
  return `
    <button class="deck ${active ? "is-active" : ""}" data-action="${action}" ${attrs} title="${escapeHtml(label)}">
      <span class="deck__stack"><i></i><i></i><i></i></span>
      <span class="deck__text"><strong>${count}</strong><small>${escapeHtml(label)}</small></span>
    </button>`;
}

function renderPeekDeck(count: number) {
  return `<div class="peek-deck" title="${t("hand.vaultTitle")}"><span class="deck__stack"><i></i><i></i></span><strong>${count}</strong></div>`;
}

const qtyOf = (key: string) => view.qty.get(key) ?? 1;

/** Marcadores de Estresse e Esperança (como na ficha). */
function renderResources(state: PlayerCardState, readOnly: boolean): string {
  const r = resourcesOf(state);
  return renderTracker("stress", r.stress, r.stressMax, readOnly) + renderTracker("hope", r.hope, r.hopeMax, readOnly);
}

/** Resumo dos marcadores na mão minimizada. */
function renderPeekResources(state: PlayerCardState): string {
  const r = resourcesOf(state);
  return `
    <div class="peek-res" title="${t("hand.resourcesTitle", { hope: trackerLabel("hope"), stress: trackerLabel("stress") })}">
      <span class="peek-res__hope">✦ ${r.hope}/${r.hopeMax}</span>
      <span class="peek-res__stress">◆ ${r.stress}/${r.stressMax}</span>
    </div>`;
}

function renderPlayer(): string {
  const state = myState();

  if (!state) {
    return `
      <div class="hand-root bar">
        <span class="muted">${t("hand.noCards")}</span>
        <button class="primary" data-action="setup">${t("hand.chooseCards")}</button>
        ${renderLangToggle()}
      </div>`;
  }

  const hand = cardsOf(state.hand);
  const vaultCount = cardsOf(state.vault).length;

  if (!view.expanded) {
    return `
      <div class="hand-root peek">
        ${renderPeekResources(state)}
        ${hand.map((c) => renderPeekCard(c, Boolean(state.used[c.id]))).join("")}
        ${hand.length === 0 ? `<div class="peek-empty">${t("hand.empty")}</div>` : ""}
        ${vaultCount ? renderPeekDeck(vaultCount) : ""}
      </div>`;
  }

  const cls = getClass(state.classId);
  const items = cardsOf(state.items ?? []);
  const showItems = view.showItems && items.length > 0;
  const cardsHtml = showItems
    ? items.map((c) => renderCard(c, { showControls: true })).join("")
    : hand.length
      ? hand
          .map((c) =>
            renderCard(c, {
              used: Boolean(state.used[c.id]),
              showControls: true,
              qty: qtyOf,
              className: "is-draggable",
            }),
          )
          .join("")
      : `<div class="hand__empty">${t("hand.emptyLong")}</div>`;
  return `
    <div class="hand-root hand">
      <div class="hand__resources">${renderResources(state, false)}</div>
      <div class="hand__cards ${showItems ? "hand__cards--items" : ""}">${cardsHtml}</div>
      <div class="hand__side">
        ${vaultCount ? renderDeck(vaultCount, "swap", t("hand.vault")) : ""}
        ${
          items.length
            ? renderDeck(items.length, "items", showItems ? t("hand.showHand") : t("hand.items"), showItems)
            : ""
        }
        <div class="hand__meta">
          <strong>${escapeHtml(className(cls))}</strong>
          <span>${t("hand.level", { n: state.level })}</span>
          <span>${t("hand.count", { n: countTowardLimit(state.hand), max: MAX_HAND })}</span>
        </div>
        <button class="hand__edit" data-action="setup" title="${t("hand.editTitle")}">${t("hand.edit")}</button>
        <button class="hand__edit" data-action="settings" title="${t("hand.optionsTitle")}">${t("hand.options")}</button>
        ${renderLangToggle()}
        ${hand.length && !showItems ? `<div class="hand__hint">${t("hand.dragHint")}</div>` : ""}
      </div>
    </div>`;
}

function renderGm(): string {
  // Só jogadores conectados à sala agora (quem saiu da mesa não aparece).
  const states = view.states.filter((s) => view.online.has(s.playerId));

  if (!view.expanded) {
    return `
      <div class="hand-root peek peek--gm">
        <div class="gm-pill">
          ${t("gm.hands")}
          <span class="gm-pill__count">${states.length}</span>
        </div>
      </div>`;
  }

  const createBtn = `<button class="gm-create" data-action="library" title="${t("gm.createTitle")}">${t("gm.create")}</button>`;

  if (!states.length) {
    return `
      <div class="hand-root bar">
        <span class="muted">${t("gm.none")}</span>
        ${createBtn}
        ${renderLangToggle()}
      </div>`;
  }

  const selected = states.find((s) => s.playerId === view.gmSelected) ?? states[0];
  const cls = getClass(selected.classId);
  const domains = domainsOf(selected).map((d) => domainName(d)).join(" & ");
  const zone = view.gmZone;
  const shown = cardsOf(zone === "vault" ? selected.vault : zone === "items" ? (selected.items ?? []) : selected.hand);
  const vaultCount = cardsOf(selected.vault).length;
  const itemCount = cardsOf(selected.items ?? []).length;
  const emptyText = zone === "vault" ? t("gm.vaultEmpty") : zone === "items" ? t("gm.itemsEmpty") : t("gm.handEmpty");

  const tabs = states
    .map(
      (s) => `
        <button class="gm-tab ${s.playerId === selected.playerId ? "is-active" : ""}"
                data-action="gm-tab" data-player-id="${escapeHtml(s.playerId)}">
          ${escapeHtml(s.playerName)}
        </button>`,
    )
    .join("");

  return `
    <div class="hand-root gm">
      <div class="gm__header">
        <div class="gm__tabs">${tabs}</div>
        <div class="gm__info">${escapeHtml(className(cls) || "?")} · ${t("gm.level", { n: selected.level })} · ${escapeHtml(domains)}</div>
        ${createBtn}
        ${renderLangToggle()}
      </div>
      <div class="hand">
        <div class="hand__resources">${renderResources(selected, false)}</div>
        <div class="hand__cards">
          ${
            shown.length
              ? shown
                  .map((c) =>
                    renderCard(c, { used: Boolean(selected.used[c.id]), showControls: true, readOnly: true }),
                  )
                  .join("")
              : `<div class="hand__empty">${emptyText}</div>`
          }
        </div>
        <div class="hand__side">
          ${
            vaultCount || zone === "vault"
              ? renderDeck(vaultCount, "gm-zone", zone === "vault" ? t("gm.showHand") : t("hand.vault"), zone === "vault",
                  `data-zone="${zone === "vault" ? "hand" : "vault"}"`)
              : ""
          }
          ${
            itemCount || zone === "items"
              ? renderDeck(itemCount, "gm-zone", zone === "items" ? t("gm.showHand") : t("hand.items"), zone === "items",
                  `data-zone="${zone === "items" ? "hand" : "items"}"`)
              : ""
          }
        </div>
      </div>
    </div>`;
}

let pendingRender = false;

function render() {
  // Durante o arrasto o DOM não pode ser recriado (perderia a carta sendo arrastada).
  if (drag?.active) {
    pendingRender = true;
    return;
  }
  pendingRender = false;

  // Expandida, a janela da mão cobre a tela; ao trocar de modo o conteúdo fica oculto
  // até o Owlbear terminar de redimensionar/posicionar a janela (evita o "piscar").
  const full = isFullscreen();
  if (LIVE && full !== document.body.classList.contains("fullscreen")) {
    beginResizeHide();
    document.body.classList.toggle("fullscreen", full);
  }

  renderKeepingScroll(app, view.role === "GM" ? renderGm() : renderPlayer());
  app.dataset.expanded = String(view.expanded);
  scheduleResize();
}

// ---------------------------------------------------------------------------
// Tamanho da janela da mão (popover)
//
// - Minimizada: a janela tem exatamente o tamanho das abas das cartas.
// - Expandida (mouse sobre a mão): a janela cobre a tela, transparente, com as cartas
//   embaixo e ao centro. Assim, ao pegar e arrastar uma carta NADA muda de tamanho —
//   cada mudança de tamanho faz o Owlbear desenhar a janela fora do lugar por um instante.
// ---------------------------------------------------------------------------

let resizeFrame = 0;
let lastSize = { w: 0, h: 0 };

/** Margem que o Owlbear mantém entre o popover e a borda da tela. */
const POPOVER_MARGIN = 8;
/** O conteúdo fica oculto até passar este tempo sem a janela mudar de tamanho... */
const RESIZE_SETTLE_MS = 160;
/** ...ou no máximo este tempo. */
const RESIZE_HIDE_MAX_MS = 450;

function isFullscreen() {
  return LIVE && Boolean(view?.expanded);
}

let hideStartedAt = 0;
let lastResizeAt = 0;
let revealTimer = 0;

function beginResizeHide() {
  document.body.classList.add("is-resizing");
  hideStartedAt = performance.now();
  lastResizeAt = hideStartedAt;
  checkReveal();
}

function checkReveal() {
  window.clearTimeout(revealTimer);
  revealTimer = window.setTimeout(() => {
    const now = performance.now();
    if (now - lastResizeAt >= RESIZE_SETTLE_MS || now - hideStartedAt >= RESIZE_HIDE_MAX_MS) {
      document.body.classList.remove("is-resizing");
    } else {
      checkReveal();
    }
  }, 40);
}

window.addEventListener("resize", () => {
  lastResizeAt = performance.now();
});

function scheduleResize() {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(applyResize);
}

async function applyResize() {
  const root = app.firstElementChild as HTMLElement | null;
  if (!root) return;

  root.style.zoom = "1";
  const rect = root.getBoundingClientRect();
  let w = Math.ceil(rect.width);
  let h = Math.ceil(rect.height);

  // Se não couber na largura da tela, reduz tudo proporcionalmente.
  if (w > view.maxWidth) {
    const scale = view.maxWidth / w;
    root.style.zoom = String(scale);
    w = Math.floor(w * scale);
    h = Math.ceil(h * scale);
  }

  if (isFullscreen()) {
    w = Math.max(320, anchor.vw - POPOVER_MARGIN * 2);
    h = Math.max(200, anchor.top - POPOVER_MARGIN);
  }

  if (w === lastSize.w && h === lastSize.h) return;
  const first = lastSize.w === 0;
  lastSize = { w, h };

  if (LIVE) {
    if (!first) beginResizeHide();
    await Promise.all([OBR.popover.setWidth(HAND_POPOVER_ID, w), OBR.popover.setHeight(HAND_POPOVER_ID, h)]);
  } else {
    document.body.style.width = `${w}px`;
    document.body.style.height = `${h}px`;
  }
}

// ---------------------------------------------------------------------------
// Hover: minimizado <-> expandido
// ---------------------------------------------------------------------------

let collapseTimer = 0;

/** Logo após minimizar, a janela ainda está grande por um instante: não reexpande nesse meio-tempo. */
const REEXPAND_COOLDOWN_MS = 350;
let collapsedAt = 0;

function setExpanded(expanded: boolean) {
  window.clearTimeout(collapseTimer);
  collapseTimer = 0;
  if (!view || view.expanded === expanded || drag) return;
  if (expanded && performance.now() - collapsedAt < REEXPAND_COOLDOWN_MS) return;
  if (!expanded) collapsedAt = performance.now();
  view.expanded = expanded;
  render();
}

function scheduleCollapse() {
  if (collapseTimer || drag) return;
  collapseTimer = window.setTimeout(() => {
    collapseTimer = 0;
    setExpanded(false);
  }, COLLAPSE_DELAY_MS);
}

function cancelCollapse() {
  window.clearTimeout(collapseTimer);
  collapseTimer = 0;
}

// Minimizada, a janela é só a mão: movimento sobre as abas expande.
document.documentElement.addEventListener("mouseover", (event) => {
  if (view && !view.expanded && !isOutsideHand(event.clientX, event.clientY)) setExpanded(true);
});
document.documentElement.addEventListener("mouseleave", () => {
  if (view?.expanded) scheduleCollapse();
});
// Expandida em tela cheia: minimiza quando o mouse se afasta das cartas.
document.addEventListener("pointermove", (event) => {
  if (!view?.expanded || drag) return;
  if (isOutsideHand(event.clientX, event.clientY, 16)) scheduleCollapse();
  else cancelCollapse();
});

// ---------------------------------------------------------------------------
// Arrastar carta para o tabuleiro
// ---------------------------------------------------------------------------

/**
 * Como o arrasto funciona:
 * com a mão expandida, a janela dela já cobre a tela (transparente). Ao arrastar, a carta
 * segue o cursor por cima do mapa dentro dessa mesma janela: o mouse nunca sai dela, nada
 * muda de tamanho e a posição em que a carta é solta é exata.
 * (Antes a carta "fantasma" era desenhada pela camada de efeitos, que abria no meio do
 * arrasto e fazia o navegador perder o mouse — a carta ficava presa na tela.)
 */
interface DragState {
  cardId: string;
  pointerId: number;
  /** Início do arrasto em coordenadas da tela do Owlbear. */
  startX: number;
  startY: number;
  el: HTMLElement;
  active: boolean;
  outside: boolean;
}

let drag: DragState | null = null;

/**
 * Canto superior esquerdo do iframe da mão na tela do Owlbear.
 * A mão é ancorada pelo centro-inferior, então basta o tamanho ATUAL do iframe.
 */
function handOrigin() {
  if (!LIVE) return { x: 0, y: 0 };
  return { x: anchor.left - window.innerWidth / 2, y: anchor.top - window.innerHeight };
}

function toScreen(event: PointerEvent) {
  const origin = handOrigin();
  return { x: origin.x + event.clientX, y: origin.y + event.clientY };
}

function sendDrag(msg: DragMessage) {
  if (LIVE) OBR.broadcast.sendMessage(DRAG_CHANNEL, msg, { destination: "LOCAL" });
}

/** O ponto (coordenadas do iframe) está fora da área das cartas? `margin` amplia a área. */
function isOutsideHand(x: number, y: number, margin = 0) {
  const rect = (app.firstElementChild as HTMLElement | null)?.getBoundingClientRect();
  if (!rect) return true;
  return (
    x < rect.left - margin || x > rect.right + margin || y < rect.top - margin || y > rect.bottom + margin
  );
}

app.addEventListener("pointerdown", (event) => {
  // Itens não são jogados no mapa.
  if (!view || view.role !== "PLAYER" || !view.expanded || view.showItems || event.button !== 0) return;
  const frameEl = (event.target as HTMLElement).closest<HTMLElement>(".hand__cards .dc-card__frame");
  const cardId = frameEl?.closest<HTMLElement>(".dc-card")?.dataset.cardId;
  if (!frameEl || !cardId) return;
  event.preventDefault();
  // Captura o ponteiro (garantia caso ele saia da janela da mão durante o arrasto).
  frameEl.setPointerCapture(event.pointerId);
  const start = toScreen(event);
  drag = {
    cardId,
    pointerId: event.pointerId,
    startX: start.x,
    startY: start.y,
    el: frameEl,
    active: false,
    outside: false,
  };
});

app.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.pointerId) return;
  // Calculado na tela do Owlbear: continua certo mesmo se a janela da mão mudar de tamanho.
  const now = toScreen(event);
  const dx = now.x - drag.startX;
  const dy = now.y - drag.startY;
  if (!drag.active) {
    if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    drag.active = true;
    cancelCollapse();
    drag.el.classList.add("is-dragging");
    document.body.classList.add("dragging");
    sendDrag({ type: "start", cardId: drag.cardId });
  }
  drag.outside = isOutsideHand(event.clientX, event.clientY);
  // Se a mão estiver reduzida (tela estreita), o deslocamento precisa compensar o zoom.
  const zoom = Number((app.firstElementChild as HTMLElement | null)?.style.zoom || 1) || 1;
  const tilt = Math.max(-8, Math.min(8, dx / 25));
  drag.el.style.transform = `translate(${dx / zoom}px, ${dy / zoom}px) rotate(${tilt}deg)`;
  drag.el.classList.toggle("is-outside", drag.outside);
});

/** Desfaz o visual do arrasto na mão e libera renders/minimização que estavam travados. */
function resetDrag(collapse: boolean) {
  const current = drag;
  if (!current) return null;
  drag = null;
  try {
    if (current.el.hasPointerCapture(current.pointerId)) current.el.releasePointerCapture(current.pointerId);
  } catch {
    // o elemento pode já ter saído da página
  }
  current.el.classList.remove("is-dragging", "is-outside");
  current.el.style.transform = "";
  document.body.classList.remove("dragging");
  if (pendingRender) render();
  if (collapse) setExpanded(false);
  return current;
}

/**
 * Soltou a carta. Quem decide se vira jogada é o background (ver background/drop.ts):
 * a mão só informa se foi fora dela e onde, em coordenadas da tela do Owlbear.
 */
function finishDrag(event: PointerEvent, canceled: boolean) {
  if (!drag || event.pointerId !== drag.pointerId) return;
  // Posição calculada ANTES de a mão minimizar (a janela muda de tamanho depois).
  const drop = toScreen(event);
  const current = resetDrag(false)!;
  if (!current.active) return;

  const played = !canceled && current.outside;
  const msg: DragMessage = {
    type: "end",
    cardId: current.cardId,
    played,
    x: drop.x,
    y: drop.y,
    source: "hand",
  };
  if (LIVE) sendDrag(msg);
  else console.info("[preview] carta solta", msg);

  // Soltou fora da mão: o mouse já não está sobre ela, então minimiza.
  if (current.outside) setExpanded(false);
}

// Depois de arrastar, o foco do teclado costuma ficar na mão: o Esc é tratado aqui também.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (drag) resetDrag(true);
  if (LIVE) sendDrag({ type: "cancel" });
});

app.addEventListener("pointerup", (event) => finishDrag(event, false));
app.addEventListener("pointercancel", (event) => finishDrag(event, true));

// O navegador pode entregar o mouse ao tabuleiro no meio do arrasto (sem "pointerup" aqui).
// A carta continua armada no background: soltar/clicar no mapa joga a carta, Esc cancela.
app.addEventListener("lostpointercapture", (event) => {
  if (!drag || event.pointerId !== drag.pointerId) return;
  if (drag.active) console.info("[DaggerCards] arrasto passou para o tabuleiro", drag.cardId);
  resetDrag(drag.active);
});

/**
 * Se a janela do Owlbear mudar de tamanho (ex.: DevTools aberto/fechado), a âncora da mão
 * fica no lugar errado. Nesse caso reabre a mão com a nova âncora.
 */
function watchViewport() {
  window.setInterval(async () => {
    if (drag) return;
    const [vw, vh] = await Promise.all([OBR.viewport.getWidth(), OBR.viewport.getHeight()]);
    if (vw !== anchor.vw || vh !== anchor.vh) {
      console.info("[DaggerCards] tela mudou de tamanho; reposicionando a mão", { vw, vh });
      openHandPopover();
    }
  }, VIEWPORT_POLL_MS);
}

// ---------------------------------------------------------------------------
// Ações
// ---------------------------------------------------------------------------

async function persist(state: PlayerCardState) {
  // Atualização otimista para a interface responder na hora.
  view.states = view.states.map((s) => (s.playerId === state.playerId ? state : s));
  render();
  if (LIVE) await savePlayerState(state);
}

async function toggleUsed(cardId: string, used: boolean) {
  const state = myState();
  if (!state) return;
  await persist({ ...state, used: { ...state.used, [cardId]: used } });
}

function notify(message: string, variant: "WARNING" | "INFO" = "WARNING") {
  if (LIVE) OBR.notification.show(message, variant);
  else console.warn("[preview]", message);
}

/**
 * Botão "Usar" de uso único. Pergaminho: sai da mão e volta para a reserva.
 * Item: sai dos itens do jogador (a carta continua na biblioteca do mestre).
 */
async function consume(cardId: string) {
  const state = myState();
  const card = getCard(cardId);
  if (!state || !card?.singleUse) return;
  if (card.kind === "item") {
    if (!state.items?.includes(cardId)) return;
    const items = state.items.filter((id) => id !== cardId);
    if (!items.length) view.showItems = false;
    await persist({ ...state, items });
    notify(t("notice.itemUsed", { card: cardName(card) }), "INFO");
    return;
  }
  if (!state.hand.includes(cardId)) return;
  const { [cardId]: _, ...used } = state.used;
  await persist({
    ...state,
    hand: state.hand.filter((id) => id !== cardId),
    vault: [...state.vault.filter((id) => id !== cardId), cardId],
    used,
  });
  notify(t("notice.scrollUsed", { card: cardName(card) }), "INFO");
}

/**
 * Botões das cartas: "Gastar N Esperança" tira dos marcadores (se houver o suficiente) e
 * "Marcar N Estresse" preenche espaços de Estresse (até o máximo). A mesa recebe um aviso.
 */
async function spend(cardId: string, resource: Resource, amount: number) {
  const card = getCard(cardId);
  const state = myState();
  if (!card || !state || !(amount > 0)) return;
  const r = resourcesOf(state);

  if (resource === "hope") {
    if (r.hope < amount) {
      notify(t("notice.hopeShort", { have: r.hope, need: amount }));
      return;
    }
    r.hope -= amount;
  } else {
    const free = r.stressMax - r.stress;
    if (free <= 0) {
      notify(t("notice.stressFull"));
      return;
    }
    if (amount > free) notify(t("notice.stressCapped", { free }));
    r.stress = Math.min(r.stressMax, r.stress + amount);
  }
  await persist({ ...state, resources: r });

  const msg: SpendMessage = { playerName: view.myName, cardId: card.id, cardName: card.name, resource, amount };
  if (LIVE) {
    await OBR.broadcast.sendMessage(SPEND_CHANNEL, msg, { destination: "ALL" });
  } else {
    console.info("[preview] spend", msg);
  }
}

/**
 * De quem são os marcadores mostrados: o próprio jogador, ou — para o mestre — o jogador
 * selecionado nas abas. O mestre pode aumentar/diminuir a Esperança e o Estresse de cada um.
 */
function trackerOwner(): PlayerCardState | undefined {
  if (view.role === "PLAYER") return myState();
  const online = view.states.filter((s) => view.online.has(s.playerId));
  return online.find((s) => s.playerId === view.gmSelected) ?? online[0];
}

/** Ajuste manual dos marcadores (botões − / + ou clicando nos losangos). */
async function setResource(kind: Resource, value: number) {
  const state = trackerOwner();
  if (!state) return;
  const r = resourcesOf(state);
  if (kind === "hope") r.hope = Math.max(0, Math.min(r.hopeMax, value));
  else r.stress = Math.max(0, Math.min(r.stressMax, value));
  await persist({ ...state, resources: r });
}

function changeQty(key: string, delta: number) {
  const next = Math.min(MAX_QTY, Math.max(1, qtyOf(key) + delta));
  view.qty.set(key, next);
  render();
}

app.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-action]");
  if (!target || target instanceof HTMLInputElement) return;
  const { action, cardId, resource, amount, key, playerId } = target.dataset;

  switch (action) {
    case "setup":
      if (LIVE) openSetupModal();
      break;
    case "swap":
      if (LIVE) openSwapModal();
      break;
    case "lang":
      toggleLang();
      break;
    case "settings":
      if (LIVE) openSettingsModal();
      break;
    case "library":
      if (LIVE) openLibraryModal();
      else window.open("/library.html", "_blank");
      break;
    case "items":
      view.showItems = !view.showItems;
      render();
      break;
    case "consume":
      if (view.role === "PLAYER") consume(cardId!);
      break;
    case "spend":
      if (view.role === "PLAYER") spend(cardId!, resource as Resource, Number(amount));
      break;
    case "res": {
      const state = trackerOwner();
      if (!state) break;
      const kind = target.dataset.kind as Resource;
      const r = resourcesOf(state);
      setResource(kind, (kind === "hope" ? r.hope : r.stress) + Number(target.dataset.delta));
      break;
    }
    case "res-set":
      setResource(target.dataset.kind as Resource, Number(target.dataset.value));
      break;
    case "qty-inc":
      changeQty(key!, 1);
      break;
    case "qty-dec":
      changeQty(key!, -1);
      break;
    case "gm-tab":
      view.gmSelected = playerId;
      view.gmZone = "hand";
      render();
      break;
    case "gm-zone":
      view.gmZone = (target.dataset.zone as Zone) ?? "hand";
      render();
      break;
  }
});

app.addEventListener("change", (event) => {
  const input = event.target as HTMLInputElement;
  if (input.dataset.action === "toggle-used" && view.role === "PLAYER") {
    toggleUsed(input.dataset.cardId!, input.checked);
  }
});

// ---------------------------------------------------------------------------
// Inicialização
// ---------------------------------------------------------------------------

async function initLive() {
  const [role, myId, myName, metadata, players, vw, vh] = await Promise.all([
    OBR.player.getRole(),
    OBR.player.getId(),
    OBR.player.getName(),
    OBR.room.getMetadata(),
    OBR.party.getPlayers(),
    OBR.viewport.getWidth(),
    OBR.viewport.getHeight(),
  ]);

  // Sem âncora na URL (aberta por uma versão antiga): calcula a mesma que openHandPopover usa.
  if (!anchor.vw) Object.assign(anchor, handAnchorFor(vw, vh), { vw, vh });
  console.info("[DaggerCards] mão aberta", { anchor, viewport: { vw, vh } });
  watchViewport();

  // O background avisa quando a carta foi jogada/cancelada pelo tabuleiro: limpa o arrasto aqui.
  OBR.broadcast.onMessage(DRAG_CHANNEL, ({ data }) => {
    const msg = data as DragMessage;
    if (msg?.type === "end" && msg.source === "board" && drag?.cardId === msg.cardId) resetDrag(true);
  });

  view = {
    role,
    myId,
    myName,
    states: statesFromMetadata(metadata),
    online: new Set(players.map((p) => p.id)),
    expanded: false,
    gmZone: "hand",
    showItems: false,
    maxWidth: Math.max(320, vw - 32),
    qty: new Map(),
  };
  render();

  // Trocar o idioma (aqui ou em outra janela da extensão) redesenha a mão.
  onLangChange(() => render());

  onStatesChange((states) => {
    view.states = states;
    render();
  });

  OBR.party.onChange((players) => {
    view.online = new Set(players.map((p) => p.id));
    if (view.role === "GM") render();
  });

  OBR.player.onChange(async (player) => {
    const roleChanged = player.role !== view.role;
    view.role = player.role;
    view.myName = player.name;
    // Mantém o nome salvo atualizado para o mestre.
    const state = myState();
    if (state && state.playerName !== player.name) {
      await persist({ ...state, playerName: player.name });
    } else if (roleChanged) {
      render();
    }
  });

  // Primeira vez usando a ferramenta: abre direto a escolha de cartas.
  if (role === "PLAYER" && !myState() && !setupPrompted) {
    setupPrompted = true;
    openSetupModal();
  }
}

function initPreview() {
  view = {
    role: previewRole(),
    myId: PREVIEW_PLAYER_ID,
    myName: "Bruno",
    states: previewStates(),
    online: new Set([PREVIEW_PLAYER_ID]),
    expanded: new URLSearchParams(location.search).has("expanded"),
    gmZone: "hand",
    showItems: new URLSearchParams(location.search).has("items"),
    maxWidth: window.innerWidth - 32,
    qty: new Map(),
  };
  document.body.classList.add("preview");
  onLangChange(() => render());
  render();
}

if (LIVE) {
  OBR.onReady(initLive);
} else {
  initPreview();
}
