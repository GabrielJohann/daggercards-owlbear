import OBR from "@owlbear-rodeo/sdk";
import "../styles/base.css";
import "../styles/card.css";
import "../styles/modal.css";
import "../styles/trackers.css";
import "./setup.css";
import { countTowardLimit, countsTowardLimit, getCard, getCardsFor } from "../data/cards";
import { getCustomData, inCatalogFor, isCustomId } from "../data/cards/custom";
import { CLASSES, CUSTOM_CLASS_ID, domainsOf, getClass, MAX_CUSTOM_DOMAINS } from "../data/classes";
import { DOMAIN_ORDER, DOMAINS } from "../data/domains";
import { escapeHtml, renderCard } from "../shared/cardView";
import { renderKeepingScroll } from "../shared/dom";
import { MAX_HAND, MAX_LEVEL, MIN_LEVEL, SETUP_MODAL_ID } from "../shared/constants";
import { PREVIEW_PLAYER_ID, previewStates } from "../shared/preview";
import { RESOURCE_MAX_LIMIT, RESOURCE_MIN_LIMIT, resourcesOf } from "../shared/resources";
import { renderMaxStepper } from "../shared/resourceUi";
import { loadPlayerState, normalizeState, savePlayerStateSince } from "../shared/storage";
import type { DomainId, PlayerCardState, Resources } from "../shared/types";
import { onLangChange, renderLangToggle, t, toggleLang } from "../i18n";
import { className, domainName } from "../i18n/content";

const LIVE = OBR.isAvailable;
const app = document.getElementById("app")!;

interface SetupView {
  playerId: string;
  playerName: string;
  existing?: PlayerCardState;
  classId?: string;
  /** Domínios escolhidos na classe Custom (até MAX_CUSTOM_DOMAINS). */
  customDomains: DomainId[];
  /** Máximos de Esperança e Estresse. */
  resources: Resources;
  level: number;
  /** Ordem de seleção: as primeiras MAX_HAND vão para a mão, o resto para a reserva. */
  selected: string[];
  saving: boolean;
}

let view: SetupView;

const isCustom = () => view.classId === CUSTOM_CLASS_ID;

/** Domínios disponíveis agora: os da classe, ou os escolhidos na classe Custom. */
function currentDomains(): DomainId[] {
  return domainsOf({ classId: view.classId ?? "", customDomains: view.customDomains });
}

/**
 * Carta enviada direto pelo mestre (pergaminho ou carta de domínio fora do catálogo deste jogador).
 * Não aparece nas listas de domínio desta tela e fica sempre com o jogador.
 */
function isGift(id: string) {
  return isCustomId(id) && !inCatalogFor(getCustomData(id), view.playerId);
}

/** Remove da seleção cartas que não pertencem mais aos domínios/nível escolhidos. */
function pruneSelection() {
  const domains = currentDomains();
  view.selected = view.selected.filter((id) => {
    if (isGift(id)) return true;
    const card = getCard(id);
    return card && domains.includes(card.domain) && card.level <= view.level;
  });
}

/**
 * Monta mão e reserva a partir da seleção. Cartas que já estavam na mão continuam lá
 * (na mesma ordem); as novas completam a mão até MAX_HAND e o excedente vai para a reserva.
 */
function buildState(): PlayerCardState {
  const selectedSet = new Set(view.selected);
  const keptHand = (view.existing?.hand ?? []).filter((id) => selectedSet.has(id));
  const keptVault = (view.existing?.vault ?? []).filter((id) => selectedSet.has(id));
  const known = new Set([...keptHand, ...keptVault]);
  const fresh = view.selected.filter((id) => !known.has(id));

  const hand = [...keptHand];
  const vault: string[] = [];
  // Cartas `noLimit` (ex.: Notoriedade) sempre vão para a mão e não ocupam vaga.
  const place = (id: string) => {
    if (!countsTowardLimit(id) || countTowardLimit(hand) < MAX_HAND) hand.push(id);
    else vault.push(id);
  };
  fresh.forEach(place);
  // Se a mão ainda tiver espaço, puxa cartas que já estavam na reserva.
  keptVault.forEach(place);

  return normalizeState({
    // Mantém o que não é escolhido aqui (preferências de efeitos, marcadores atuais...).
    ...(view.existing ?? {}),
    playerId: view.playerId,
    playerName: view.playerName,
    classId: view.classId!,
    customDomains: isCustom() ? view.customDomains : undefined,
    level: view.level,
    hand,
    vault,
    used: view.existing?.used ?? {},
    resources: resourcesOf({ resources: { ...(view.existing?.resources ?? {}), ...view.resources } }),
    updatedAt: Date.now(),
  });
}

function render() {
  const cls = getClass(view.classId);
  const domains = currentDomains();
  const ready = Boolean(cls) && domains.length > 0;
  const preview = ready ? buildState() : undefined;
  const handSet = new Set(preview?.hand ?? []);

  const classButtons = CLASSES.map((c) => {
    const chips =
      c.id === CUSTOM_CLASS_ID
        ? `<span class="muted class-btn__hint">${t("setup.customHint", { n: MAX_CUSTOM_DOMAINS })}</span>`
        : c.domains
            .map((d) => `<span class="chip" style="--domain:${DOMAINS[d].color}">${escapeHtml(domainName(d))}</span>`)
            .join("");
    return `
      <button class="class-btn ${c.id === view.classId ? "is-active" : ""}" data-action="class" data-class-id="${c.id}">
        <strong>${escapeHtml(className(c))}</strong>
        <span class="class-btn__domains">${chips}</span>
      </button>`;
  }).join("");

  const customPicker = isCustom()
    ? `
      <div class="custom-domains">
        <span class="muted">${t("setup.customPicker", { n: view.customDomains.length, max: MAX_CUSTOM_DOMAINS })}</span>
        <div class="custom-domains__list">
          ${DOMAIN_ORDER.map((d) => {
            const on = view.customDomains.includes(d);
            const full = !on && view.customDomains.length >= MAX_CUSTOM_DOMAINS;
            return `<button class="domain-chip ${on ? "is-active" : ""}" data-action="custom-domain" data-domain="${d}"
                            style="--domain:${DOMAINS[d].color}" ${full ? "disabled" : ""}>${escapeHtml(domainName(d))}</button>`;
          }).join("")}
        </div>
      </div>`
    : "";

  const levelOptions = Array.from({ length: MAX_LEVEL - MIN_LEVEL + 1 }, (_, i) => MIN_LEVEL + i)
    .map((lvl) => `<option value="${lvl}" ${lvl === view.level ? "selected" : ""}>${t("setup.levelOption", { n: lvl })}</option>`)
    .join("");

  const domainSections = ready
    ? domains
        .map((domainId) => {
          const domain = DOMAINS[domainId];
          const cards = getCardsFor(domainId, view.level, view.playerId);
          return `
            <section class="domain">
              <h3 class="domain__title" style="--domain:${domain.color}">
                ${escapeHtml(domainName(domainId))} <span class="muted">· ${t("setup.domainCount", { n: cards.length, level: view.level })}</span>
              </h3>
              <div class="card-grid">
                ${
                  cards.length
                    ? cards
                        .map((card) => {
                          const isSelected = view.selected.includes(card.id);
                          const badge = isSelected
                            ? `<span class="pick-badge ${handSet.has(card.id) ? "is-hand" : "is-vault"}">
                                 ${handSet.has(card.id) ? t("setup.badgeHand") : t("setup.badgeVault")}
                               </span>`
                            : "";
                          return `
                            <button class="pick" data-action="toggle-card" data-card-id="${escapeHtml(card.id)}">
                              ${renderCard(card, { selected: isSelected })}
                              ${badge}
                            </button>`;
                        })
                        .join("")
                    : `<p class="muted">${t("setup.noCards")}</p>`
                }
              </div>
            </section>`;
        })
        .join("")
    : `<p class="empty-hint muted">${
        isCustom()
          ? t("setup.pickCustom")
          : t("setup.pickClass")
      }</p>`;

  const handCount = preview ? countTowardLimit(preview.hand) : 0;
  const vaultCount = preview?.vault.length ?? 0;

  renderKeepingScroll(app, `
    <div class="modal">
      <header class="modal__header">
        <div>
          <h1>${t("setup.title")}</h1>
          <p class="muted">${t("setup.subtitle", { max: MAX_HAND })}</p>
        </div>
        <div class="header-actions">${renderLangToggle()}<button class="icon-btn" data-action="close" title="${t("setup.close")}">✕</button></div>
      </header>

      <div class="modal__body" data-keep-scroll="body">
        <section class="step">
          <h2>${t("setup.step.class")}</h2>
          <div class="class-grid">${classButtons}</div>
          ${customPicker}
        </section>

        <section class="step step--inline">
          <h2>${t("setup.step.level")}</h2>
          <select data-action="level">${levelOptions}</select>
          ${
            domains.length
              ? `<span class="muted">${t("setup.domains", { list: domains.map((d) => escapeHtml(domainName(d))).join(", ") })}</span>`
              : ""
          }
        </section>

        <section class="step">
          <h2>${t("setup.step.resources")}</h2>
          <p class="muted step__hint">${t("setup.resourcesHint")}</p>
          ${renderMaxStepper("hope", view.resources.hopeMax)}
          ${renderMaxStepper("stress", view.resources.stressMax)}
        </section>

        <section class="step">
          <h2>${t("setup.step.cards")}</h2>
          ${domainSections}
        </section>
      </div>

      <footer class="modal__footer">
        <div class="summary">
          <span class="summary__item">${t("setup.summaryHand")} <strong>${handCount}/${MAX_HAND}</strong></span>
          <span class="summary__item">${t("setup.summaryVault")} <strong>${vaultCount}</strong></span>
        </div>
        <div class="footer-actions">
          <button data-action="close">${t("setup.cancel")}</button>
          <button class="primary" data-action="confirm" ${!ready || view.selected.length === 0 || view.saving ? "disabled" : ""}>
            ${view.saving ? t("setup.saving") : t("setup.confirm")}
          </button>
        </div>
      </footer>
    </div>`);
}

async function close() {
  if (LIVE) await OBR.modal.close(SETUP_MODAL_ID);
}

async function confirm() {
  if (!view.classId || currentDomains().length === 0 || view.selected.length === 0) return;
  view.saving = true;
  render();
  const state = buildState();
  if (LIVE) {
    // Mantém cartas que o mestre tenha enviado enquanto esta tela estava aberta.
    await savePlayerStateSince(state, view.existing);
    await close();
  } else {
    console.info("[preview] save", state);
    view.saving = false;
    render();
  }
}

app.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-action]");
  if (!target) return;

  switch (target.dataset.action) {
    case "lang":
      toggleLang();
      break;
    case "class":
      view.classId = target.dataset.classId;
      pruneSelection();
      render();
      break;
    case "custom-domain": {
      const d = target.dataset.domain as DomainId;
      if (view.customDomains.includes(d)) view.customDomains = view.customDomains.filter((x) => x !== d);
      else if (view.customDomains.length < MAX_CUSTOM_DOMAINS) view.customDomains = [...view.customDomains, d];
      pruneSelection();
      render();
      break;
    }
    case "res-max": {
      const key = target.dataset.kind === "hope" ? "hopeMax" : "stressMax";
      const next = view.resources[key] + Number(target.dataset.delta);
      view.resources = resourcesOf({
        resources: { ...view.resources, [key]: Math.max(RESOURCE_MIN_LIMIT, Math.min(RESOURCE_MAX_LIMIT, next)) },
      });
      render();
      break;
    }
    case "toggle-card": {
      const id = target.dataset.cardId!;
      view.selected = view.selected.includes(id)
        ? view.selected.filter((x) => x !== id)
        : [...view.selected, id];
      render();
      break;
    }
    case "close":
      close();
      break;
    case "confirm":
      confirm();
      break;
  }
});

app.addEventListener("change", (event) => {
  const el = event.target as HTMLSelectElement;
  if (el.dataset.action === "level") {
    view.level = Number(el.value);
    pruneSelection();
    render();
  }
});

function initFrom(playerId: string, playerName: string, existing?: PlayerCardState) {
  view = {
    playerId,
    playerName,
    existing,
    classId: existing?.classId,
    customDomains: existing?.customDomains ?? [],
    resources: resourcesOf(existing),
    level: existing?.level ?? MIN_LEVEL,
    selected: existing ? [...existing.hand, ...existing.vault] : [],
    saving: false,
  };
  render();
}

if (LIVE) {
  OBR.onReady(async () => {
    const [playerId, playerName] = await Promise.all([OBR.player.getId(), OBR.player.getName()]);
    initFrom(playerId, playerName, await loadPlayerState(playerId));
  });
} else {
  const params = new URLSearchParams(location.search);
  const states = previewStates();
  initFrom(PREVIEW_PLAYER_ID, "Bruno", params.has("new") ? undefined : states[0]);
}

// Trocar o idioma (aqui ou em outra janela da extensão) redesenha esta tela.
onLangChange(() => view && render());
