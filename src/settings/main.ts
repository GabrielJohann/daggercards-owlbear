import OBR from "@owlbear-rodeo/sdk";
import "../styles/base.css";
import "../styles/modal.css";
import "../styles/trackers.css";
import "./settings.css";
import { domainsOf } from "../data/classes";
import { DOMAIN_ORDER, DOMAINS } from "../data/domains";
import { SETTINGS_MODAL_ID } from "../shared/constants";
import { escapeHtml } from "../shared/cardView";
import { renderKeepingScroll } from "../shared/dom";
import { FX_COLOR_PRESETS, FX_SIZE_CELLS, FX_SIZES, fxOf, sizeLabel } from "../shared/fxSettings";
import { previewStates } from "../shared/preview";
import { RESOURCE_MAX_LIMIT, RESOURCE_MIN_LIMIT, resourcesOf } from "../shared/resources";
import { renderMaxStepper } from "../shared/resourceUi";
import { loadPlayerState, savePlayerStateSince } from "../shared/storage";
import type { DomainId, FxSettings, PlayerCardState, Resources } from "../shared/types";
import { drawEffectAt, type Effect } from "../fx/effects";
import { createCardEffect, variantIdFor, variantOptions } from "../fx/factory";
import { getLang, LANG_LABEL, LANGS, onLangChange, setLang, t, type Lang } from "../i18n";
import { domainName } from "../i18n/content";

/**
 * Modal de opções do jogador:
 * - Recursos: quantidade máxima de espaços de Esperança e Estresse;
 * - Efeitos: ligar/desligar, animação de cada domínio, tamanho e cor — com prévia ao vivo.
 */

const LIVE = OBR.isAvailable;
const app = document.getElementById("app")!;
/** Na prévia, cada quadrado do grid vale este tanto de px (só para comparar os tamanhos). */
const PREVIEW_CELL_PX = 28;

interface SettingsView {
  state?: PlayerCardState;
  fx: FxSettings;
  resources: Resources;
  domain: DomainId;
  saving: boolean;
}

let view: SettingsView;

function playerDomains(): DomainId[] {
  const list = domainsOf(view.state);
  return list.length ? list : DOMAIN_ORDER;
}

function render() {
  if (!view.state) {
    renderKeepingScroll(
      app,
      `<div class="modal">
        <header class="modal__header">
          <h1>${t("opt.title")}</h1>
          <button class="icon-btn" data-action="close" title="${t("setup.close")}">✕</button>
        </header>
        <div class="modal__body"><p class="muted">${t("opt.noCards")}</p></div>
      </div>`,
    );
    return;
  }

  const { fx } = view;
  const domains = playerDomains();

  const animationRows = domains
    .map((d) => {
      const current = variantIdFor(d, fx);
      return `
        <label class="anim-row" style="--domain:${DOMAINS[d].color}">
          <span class="anim-row__domain">${escapeHtml(domainName(d))}</span>
          <select data-action="variant" data-domain="${d}">
            ${variantOptions(d)
              .map(([id, name]) => `<option value="${id}" ${id === current ? "selected" : ""}>${escapeHtml(name)}</option>`)
              .join("")}
          </select>
        </label>`;
    })
    .join("");

  renderKeepingScroll(
    app,
    `<div class="modal">
      <header class="modal__header">
        <div>
          <h1>${t("opt.title")}</h1>
          <p class="muted">${t("opt.subtitle")}</p>
        </div>
        <button class="icon-btn" data-action="close" title="${t("setup.close")}">✕</button>
      </header>

      <div class="modal__body" data-keep-scroll="body">
        <section class="field">
          <h2>Idioma / Language</h2>
          <div class="segmented segmented--2">
            ${LANGS.map((l) => `<button data-action="set-lang" data-lang="${l}" class="${l === getLang() ? "is-active" : ""}">${LANG_LABEL[l]}</button>`).join("")}
          </div>
        </section>

        <section class="field">
          <h2>${t("opt.resources")}</h2>
          ${renderMaxStepper("hope", view.resources.hopeMax)}
          ${renderMaxStepper("stress", view.resources.stressMax)}
        </section>

        <label class="switch-row">
          <input type="checkbox" data-action="enabled" ${fx.enabled ? "checked" : ""} />
          <span>
            <strong>${t("opt.fxEnabled")}</strong>
            <small class="muted">${t("opt.fxEnabledHint")}</small>
          </span>
        </label>

        <section class="field ${fx.enabled ? "" : "is-disabled"}">
          <h2>${t("opt.animations")}</h2>
          <div class="anim-rows">${animationRows}</div>
        </section>

        <section class="field ${fx.enabled ? "" : "is-disabled"}">
          <h2>${t("opt.size")}</h2>
          <div class="segmented">
            ${FX_SIZES.map(
              (s) => `
                <button data-action="size" data-size="${s}" class="${s === fx.size ? "is-active" : ""}">
                  ${sizeLabel(s)}
                  <small>${t("opt.cells", { n: getLang() === "pt" ? String(FX_SIZE_CELLS[s]).replace(".", ",") : FX_SIZE_CELLS[s] })}</small>
                </button>`,
            ).join("")}
          </div>
        </section>

        <section class="field ${fx.enabled ? "" : "is-disabled"}">
          <h2>${t("opt.color")}</h2>
          <div class="colors">
            <button data-action="color-domain" class="color-domain ${fx.color ? "" : "is-active"}"
                    style="--swatch:${DOMAINS[view.domain].color}" title="${t("opt.originalColorsTitle")}">
              ${t("opt.originalColors")}
            </button>
            ${FX_COLOR_PRESETS.map(
              (c) => `<button data-action="color" data-color="${c}" class="swatch ${fx.color === c ? "is-active" : ""}"
                              style="--swatch:${c}" title="${c}"></button>`,
            ).join("")}
            <label class="swatch swatch--custom ${fx.color && !FX_COLOR_PRESETS.includes(fx.color) ? "is-active" : ""}"
                   style="--swatch:${fx.color ?? "#ffffff"}" title="${t("opt.customColor")}">
              <input type="color" data-action="color-custom" value="${fx.color ?? "#ffffff"}" />
              +
            </label>
          </div>
        </section>

        <section class="field">
          <h2>${t("opt.preview")}</h2>
          <div class="preview-tabs">
            ${domains
              .map(
                (d) => `<button data-action="domain" data-domain="${d}" class="${d === view.domain ? "is-active" : ""}"
                                style="--domain:${DOMAINS[d].color}">${escapeHtml(domainName(d))}</button>`,
              )
              .join("")}
          </div>
          <div class="preview-box ${fx.enabled ? "" : "is-off"}">
            <canvas id="preview" width="480" height="230"></canvas>
            ${fx.enabled ? "" : `<span class="preview-off">${t("opt.fxOff")}</span>`}
          </div>
        </section>
      </div>

      <footer class="modal__footer">
        <button data-action="reset">${t("opt.reset")}</button>
        <div class="footer-actions">
          <button data-action="close">${t("opt.cancel")}</button>
          <button class="primary" data-action="save" ${view.saving ? "disabled" : ""}>${view.saving ? t("opt.saving") : t("opt.save")}</button>
        </div>
      </footer>
    </div>`,
  );
  restartPreview();
}

// ---------------------------------------------------------------------------
// Prévia ao vivo (repete o efeito em loop)
// ---------------------------------------------------------------------------

let previewFx: Effect | null = null;
let previewStart = 0;
let previewFrame = 0;

function restartPreview() {
  previewFx = createCardEffect(view.domain, view.fx);
  previewStart = performance.now();
  if (!previewFrame) previewFrame = requestAnimationFrame(drawPreview);
}

function drawPreview() {
  previewFrame = requestAnimationFrame(drawPreview);
  const canvas = document.getElementById("preview") as HTMLCanvasElement | null;
  if (!canvas || !previewFx) return;
  const ctx = canvas.getContext("2d")!;
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  // Grade de fundo para dar noção do tamanho em quadrados
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let x = (w / 2) % PREVIEW_CELL_PX; x < w; x += PREVIEW_CELL_PX) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = (h / 2) % PREVIEW_CELL_PX; y < h; y += PREVIEW_CELL_PX) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  if (!view.fx.enabled) return;
  let t = (performance.now() - previewStart) / 1000;
  if (t > previewFx.duration + 0.4) {
    previewFx = createCardEffect(view.domain, view.fx);
    previewStart = performance.now();
    t = 0;
  }
  drawEffectAt(ctx, previewFx, t, w / 2, h / 2, FX_SIZE_CELLS[view.fx.size] * PREVIEW_CELL_PX);
}

// ---------------------------------------------------------------------------
// Ações
// ---------------------------------------------------------------------------

function update(patch: Partial<FxSettings>) {
  view.fx = { ...view.fx, ...patch };
  render();
}

function changeMax(kind: "hope" | "stress", delta: number) {
  const key = kind === "hope" ? "hopeMax" : "stressMax";
  const next = Math.max(RESOURCE_MIN_LIMIT, Math.min(RESOURCE_MAX_LIMIT, view.resources[key] + delta));
  view.resources = resourcesOf({ resources: { ...view.resources, [key]: next } });
  render();
}

async function close() {
  if (LIVE) await OBR.modal.close(SETTINGS_MODAL_ID);
}

async function save() {
  if (!view.state) return;
  view.saving = true;
  render();
  const next: PlayerCardState = { ...view.state, fx: view.fx, resources: view.resources };
  if (LIVE) {
    // Mantém cartas que o mestre tenha enviado enquanto as opções estavam abertas.
    await savePlayerStateSince(next, view.state);
    await close();
  } else {
    console.info("[preview] opções salvas", { fx: view.fx, resources: view.resources });
    view.state = next;
    view.saving = false;
    render();
  }
}

app.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-action]");
  if (!target || target instanceof HTMLInputElement || target instanceof HTMLSelectElement) return;
  switch (target.dataset.action) {
    case "set-lang":
      setLang(target.dataset.lang as Lang);
      render();
      break;
    case "res-max":
      changeMax(target.dataset.kind as "hope" | "stress", Number(target.dataset.delta));
      break;
    case "size":
      update({ size: target.dataset.size as FxSettings["size"] });
      break;
    case "color":
      update({ color: target.dataset.color! });
      break;
    case "color-domain":
      update({ color: null });
      break;
    case "domain":
      view.domain = target.dataset.domain as DomainId;
      render();
      break;
    case "reset":
      update(fxOf(undefined));
      break;
    case "save":
      save();
      break;
    case "close":
      close();
      break;
  }
});

app.addEventListener("change", (event) => {
  const input = event.target as HTMLInputElement | HTMLSelectElement;
  if (input.dataset.action === "enabled") update({ enabled: (input as HTMLInputElement).checked });
  if (input.dataset.action === "color-custom") update({ color: input.value });
  if (input.dataset.action === "variant") {
    const domain = input.dataset.domain as DomainId;
    view.domain = domain; // mostra na prévia a animação que acabou de ser escolhida
    update({ variants: { ...(view.fx.variants ?? {}), [domain]: input.value } });
  }
});

function init(state: PlayerCardState | undefined) {
  const domains = domainsOf(state);
  view = {
    state,
    fx: fxOf(state),
    resources: resourcesOf(state),
    domain: domains[0] ?? "esplendor",
    saving: false,
  };
  render();
}

if (LIVE) {
  OBR.onReady(async () => init(await loadPlayerState(await OBR.player.getId())));
} else {
  init(previewStates()[0]);
}

// Trocar o idioma em outra janela da extensão redesenha esta tela.
onLangChange(() => view && render());
