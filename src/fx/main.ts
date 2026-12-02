import OBR from "@owlbear-rodeo/sdk";
import "../styles/base.css";
import "./fx.css";
import { CARDS, getCard } from "../data/cards";
import { DOMAIN_ORDER, DOMAINS } from "../data/domains";
import { cardColors, cardHeadLabel, cardTypeLine, escapeHtml, RESOURCE_ICON } from "../shared/cardView";
import { FX_IN_CHANNEL, FX_MODAL_ID, FX_OUT_CHANNEL } from "../shared/constants";

/** Id desta abertura da camada (vem na URL); usado para fechar a si mesma e se identificar. */
const INSTANCE = new URLSearchParams(location.search).get("instance") ?? FX_MODAL_ID;
import { DEFAULT_FX, FX_SIZE_CELLS, FX_SIZES, sizeLabel } from "../shared/fxSettings";
import { t } from "../i18n";
import { cardName, domainName } from "../i18n/content";
import type {
  CardDef,
  DomainId,
  FxInMessage,
  FxOutMessage,
  FxSettings,
  PlayEvent,
} from "../shared/types";
import { drawEffectAt, type Effect } from "./effects";
import { createCardEffect, variantIdFor, variantOptions } from "./factory";

/**
 * Camada de efeitos: modal transparente em tela cheia que NÃO bloqueia o mouse.
 * - desenha os efeitos das cartas jogadas PRESOS AO MAPA: acompanham zoom e movimento
 *   da câmera, com tamanho definido em quadrados do grid;
 * - (a carta arrastada é desenhada pela própria mão, não por esta camada);
 * - mostra a carta jogada no canto inferior direito por alguns segundos (como o Dice).
 * Fecha sozinha quando não há mais nada para mostrar.
 */

const LIVE = OBR.isAvailable;
const TOAST_MS = 6000;
const MAX_TOASTS = 4;
const IDLE_CLOSE_MS = 700;
/** Grid padrão (px por quadrado) usado na prévia fora do Owlbear. */
const PREVIEW_DPI = 50;

const canvas = document.getElementById("fx-canvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;
const toasts = document.getElementById("fx-toasts")!;

interface Running {
  fx: Effect;
  start: number;
  /** Ponto do efeito na cena (coordenadas do mapa). */
  world: { x: number; y: number };
  /** Raio do efeito em unidades da cena. */
  worldRadius: number;
  /** Último ponto na tela conhecido (atualizado a cada quadro). */
  screen?: { x: number; y: number };
  pending: boolean;
}

let running: Running[] = [];
let viewScale = 1;
let scalePending = false;
let gridDpi = 0;
let frame = 0;
let idleTimer = 0;
let closing = false;

// ---------------------------------------------------------------------------
// Canvas
// ---------------------------------------------------------------------------

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

/** Atualiza (sem travar o desenho) a posição de cada efeito na tela e o zoom atual. */
function refreshProjection() {
  if (!LIVE) return;
  if (!scalePending) {
    scalePending = true;
    OBR.viewport
      .getScale()
      .then((s) => (viewScale = s))
      .finally(() => (scalePending = false));
  }
  for (const r of running) {
    if (r.pending) continue;
    r.pending = true;
    OBR.viewport
      .transformPoint(r.world)
      .then((p) => (r.screen = p))
      .finally(() => (r.pending = false));
  }
}

function loop() {
  const now = performance.now();
  refreshProjection();
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  running = running.filter((r) => {
    const t = (now - r.start) / 1000;
    if (t > r.fx.duration) return false;
    if (r.screen) drawEffectAt(ctx, r.fx, t, r.screen.x, r.screen.y, r.worldRadius * viewScale);
    return true;
  });
  frame = running.length ? requestAnimationFrame(loop) : 0;
  if (!running.length) scheduleIdleCheck();
}

function ensureLoop() {
  if (!frame) frame = requestAnimationFrame(loop);
}

// ---------------------------------------------------------------------------
// Carta no canto inferior direito
// ---------------------------------------------------------------------------

function miniCard(card: CardDef, footer: string) {
  const domain = cardColors(card);
  return `
    <div class="mini" style="--domain:${domain.color};--on-domain:${domain.onColor}">
      <div class="mini__head">
        <span class="mini__lvl">${card.level}</span>
        <span class="mini__domain">${escapeHtml(cardHeadLabel(card))}</span>
        <span class="mini__cost">${RESOURCE_ICON.stress} ${card.recallCost}</span>
      </div>
      <div class="mini__body">
        <strong>${escapeHtml(cardName(card))}</strong>
        <small>${footer}</small>
      </div>
    </div>`;
}

function addToast(card: CardDef, playerName: string) {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = miniCard(card, t("card.playedBy", { type: escapeHtml(cardTypeLine(card)), player: escapeHtml(playerName) }));
  toasts.prepend(el);
  while (toasts.children.length > MAX_TOASTS) toasts.lastElementChild!.remove();
  window.setTimeout(() => {
    el.classList.add("is-leaving");
    window.setTimeout(() => {
      el.remove();
      scheduleIdleCheck();
    }, 400);
  }, TOAST_MS);
}

// ---------------------------------------------------------------------------
// Jogar carta
// ---------------------------------------------------------------------------

const playedIds = new Set<string>();

async function play(event: PlayEvent) {
  // Cartas criadas pelo mestre chegam junto com a jogada (esta camada não lê a sala).
  const card = event.card ?? getCard(event.cardId);
  if (!card || playedIds.has(event.id)) return; // evita repetir se o background reenviar
  playedIds.add(event.id);
  cancelIdle();
  addToast(card, event.playerName);

  const fx: FxSettings = { ...DEFAULT_FX, ...(event.fx ?? {}) };
  if (!fx.enabled) {
    scheduleIdleCheck();
    return;
  }

  if (!gridDpi) gridDpi = LIVE ? await OBR.scene.grid.getDpi() : PREVIEW_DPI;
  const entry: Running = {
    fx: createCardEffect(card.domain, fx),
    start: performance.now(),
    world: event.position,
    worldRadius: FX_SIZE_CELLS[fx.size] * gridDpi,
    screen: LIVE ? undefined : event.position,
    pending: false,
  };
  running.push(entry);
  ensureLoop();
}

// ---------------------------------------------------------------------------
// Fechar quando ocioso
// ---------------------------------------------------------------------------

function cancelIdle() {
  window.clearTimeout(idleTimer);
  idleTimer = 0;
}

function scheduleIdleCheck() {
  if (!LIVE || closing) return;
  cancelIdle();
  idleTimer = window.setTimeout(() => {
    if (running.length || toasts.children.length) return;
    closing = true;
    const msg: FxOutMessage = { type: "closed", instance: INSTANCE };
    OBR.broadcast.sendMessage(FX_OUT_CHANNEL, msg, { destination: "LOCAL" });
    OBR.modal.close(INSTANCE);
  }, IDLE_CLOSE_MS);
}

function sendOut(msg: FxOutMessage) {
  return OBR.broadcast.sendMessage(FX_OUT_CHANNEL, msg, { destination: "LOCAL" });
}

// ---------------------------------------------------------------------------
// Inicialização
// ---------------------------------------------------------------------------

if (LIVE) {
  document.body.classList.add("live");
  OBR.onReady(() => {
    OBR.broadcast.onMessage(FX_IN_CHANNEL, ({ data }) => {
      const msg = data as FxInMessage;
      if (!msg?.type || closing) return;
      // Confirma o recebimento: se o background não receber isso, ele reabre a camada.
      sendOut({ type: "ack", id: msg.type === "play" ? msg.event.id : msg.id });
      if (msg.type === "play") play(msg.event);
    });
    sendOut({ type: "ready", instance: INSTANCE });
    scheduleIdleCheck();
  });
} else {
  initPreview();
}

/** Fora do Owlbear: painel para testar os efeitos clicando na tela. */
function initPreview() {
  document.body.classList.add("preview");
  let domain: DomainId = "esplendor";
  let settings: FxSettings = { ...DEFAULT_FX };
  const panel = document.createElement("div");
  panel.className = "preview-panel";
  const renderPanel = () => {
    panel.innerHTML = `
      <strong>${t("fxp.title")}</strong>
      <span class="muted">${t("fxp.hint", { px: PREVIEW_DPI })}</span>
      <div class="preview-panel__domains">
        ${DOMAIN_ORDER.map(
          (d) => `<button data-domain="${d}" class="${d === domain ? "is-active" : ""}" style="--domain:${DOMAINS[d].color}">${domainName(d)}</button>`,
        ).join("")}
      </div>
      <div class="preview-panel__domains">
        ${FX_SIZES.map(
          (s) => `<button data-size="${s}" class="${s === settings.size ? "is-active" : ""}">${sizeLabel(s)}</button>`,
        ).join("")}
        <input type="color" data-color value="${settings.color ?? "#ffffff"}" title="${t("fxp.customColor")}" />
        <button data-color-reset class="${settings.color ? "" : "is-active"}">${t("fxp.domainColor")}</button>
      </div>
      <div class="preview-panel__domains">
        ${variantOptions(domain)
          .map(
            ([id, name]) =>
              `<button data-variant="${id}" class="${id === variantIdFor(domain, settings) ? "is-active" : ""}">${name}</button>`,
          )
          .join("")}
      </div>`;
  };
  renderPanel();
  document.body.append(panel);

  panel.addEventListener("click", (e) => {
    e.stopPropagation();
    const el = e.target as HTMLElement;
    const btn = el.closest<HTMLElement>("button");
    if (!btn) return;
    if (btn.dataset.domain) domain = btn.dataset.domain as DomainId;
    if (btn.dataset.size) settings = { ...settings, size: btn.dataset.size as FxSettings["size"] };
    if (btn.dataset.variant) settings = { ...settings, variants: { ...settings.variants, [domain]: btn.dataset.variant } };
    if (btn.hasAttribute("data-color-reset")) settings = { ...settings, color: null };
    renderPanel();
  });
  panel.addEventListener("input", (e) => {
    const input = e.target as HTMLInputElement;
    if (input.hasAttribute("data-color")) settings = { ...settings, color: input.value };
  });
  panel.addEventListener("change", () => renderPanel());

  document.addEventListener("click", (e) => {
    const options = CARDS.filter((c) => c.domain === domain);
    const card = options[Math.floor(Math.random() * options.length)];
    play({
      id: crypto.randomUUID(),
      cardId: card.id,
      playerId: "preview",
      playerName: "Bruno",
      position: { x: e.clientX, y: e.clientY },
      fx: settings,
      at: Date.now(),
    });
  });

}
