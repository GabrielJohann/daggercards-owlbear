import { DOMAINS } from "../data/domains";
import { t } from "../i18n";
import { cardName, cardText, cardTypeLabel, domainName } from "../i18n/content";
import type { CardControl, CardDef, Resource } from "./types";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Nome do recurso no idioma atual. */
export const resourceLabel = (r: Resource) => t(r === "hope" ? "res.hope" : "res.stress");
export const RESOURCE_ICON: Record<Resource, string> = { hope: "✦", stress: "◆" };

export function spendLabel(resource: Resource, amount: number) {
  return t(resource === "hope" ? "notice.spentHope" : "notice.spentStress", { n: amount });
}

/** Chave usada para guardar a quantidade escolhida nos controles de valor variável. */
export function qtyKey(cardId: string, resource: Resource) {
  return `${cardId}|${resource}`;
}

/**
 * Converte o texto da carta em HTML:
 * linhas → parágrafos, "- " → lista, *Nome:* → destaque.
 */
export function formatCardText(text: string): string {
  const inline = (line: string) => escapeHtml(line).replace(/\*([^*]+)\*/g, "<strong>$1</strong>");
  const out: string[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(`<ul>${list.map((li) => `<li>${li}</li>`).join("")}</ul>`);
    list = [];
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("- ")) {
      list.push(inline(line.slice(2)));
    } else {
      flush();
      out.push(`<p>${inline(line)}</p>`);
    }
  }
  flush();
  return out.join("");
}

export interface CardRenderOptions {
  used?: boolean;
  /** Exibe os controles (checkbox / botões de gasto) abaixo da carta. */
  showControls?: boolean;
  /** Controles desabilitados (ex.: mestre visualizando a mão de outro jogador). */
  readOnly?: boolean;
  selected?: boolean;
  className?: string;
  /** Quantidade atual dos controles de valor variável. */
  qty?: (key: string) => number;
}

function renderControl(card: CardDef, control: CardControl, opts: CardRenderOptions): string {
  const disabled = opts.readOnly ? "disabled" : "";
  const id = escapeHtml(card.id);

  if (control.kind === "checkbox") {
    return `
      <label class="dc-chip dc-chip--check ${opts.used ? "is-checked" : ""}">
        <input type="checkbox" data-action="toggle-used" data-card-id="${id}" ${opts.used ? "checked" : ""} ${disabled} />
        <span>${escapeHtml(t("card.used"))}</span>
      </label>`;
  }

  if (control.kind === "consume") {
    return `
      <button class="dc-chip dc-chip--consume" data-action="consume" data-card-id="${id}"
              title="${escapeHtml(t(card.kind === "item" ? "card.consumeItemTitle" : "card.consumeTitle"))}" ${disabled}>✓ ${escapeHtml(t("card.consume"))}</button>`;
  }

  const { resource } = control;
  const icon = RESOURCE_ICON[resource];
  const label = resourceLabel(resource);
  const verb = t(resource === "hope" ? "card.spend" : "card.mark");

  if (control.amount === "var") {
    const key = qtyKey(card.id, resource);
    const qty = opts.qty?.(key) ?? 1;
    return `
      <span class="dc-chip dc-chip--${resource} dc-stepper">
        <button data-action="qty-dec" data-key="${escapeHtml(key)}" ${disabled} title="${t("card.less")}">−</button>
        <b>${qty}</b>
        <button data-action="qty-inc" data-key="${escapeHtml(key)}" ${disabled} title="${t("card.more")}">+</button>
        <button class="dc-stepper__go" data-action="spend" data-card-id="${id}" data-resource="${resource}" data-amount="${qty}"
                title="${verb} ${qty} ${label}" ${disabled}>${icon} ${label}</button>
      </span>`;
  }

  return `
    <button class="dc-chip dc-chip--${resource}" data-action="spend" data-card-id="${id}" data-resource="${resource}"
            data-amount="${control.amount}" title="${verb} ${control.amount} ${label}" ${disabled}>
      ${icon} ${control.amount} ${label}
    </button>`;
}

/** Cores da faixa do topo: a do domínio, ou as próprias de pergaminho/item. */
const KIND_COLORS = {
  scroll: { color: "#8a6a3a", onColor: "#ffffff" },
  item: { color: "#3d6e72", onColor: "#ffffff" },
};

export function cardColors(card: CardDef): { color: string; onColor: string } {
  return card.kind ? KIND_COLORS[card.kind] : DOMAINS[card.domain];
}

/** Texto da faixa do topo: o domínio, "Pergaminho" ou "Item". */
export function cardHeadLabel(card: CardDef): string {
  if (card.kind === "scroll") return t("kind.scroll");
  if (card.kind === "item") return t("kind.item");
  return domainName(card.domain);
}

/** Linha abaixo do nome: tipo da carta e marcações (fora do limite, uso único, do mestre). */
export function cardTypeLine(card: CardDef): string {
  const parts: string[] = [];
  if (card.kind === "scroll") {
    parts.push(t("kind.scroll"));
    if (card.singleUse) parts.push(t("kind.singleUse"));
  } else if (card.kind === "item") {
    parts.push(t("kind.item"));
    if (card.singleUse) parts.push(t("kind.singleUse"));
  } else {
    parts.push(cardTypeLabel(card.type));
    if (card.noLimit) parts.push(t("card.noLimit"));
    if (card.custom) parts.push(t("card.custom"));
  }
  return parts.join(" · ");
}

export function renderCard(card: CardDef, opts: CardRenderOptions = {}): string {
  const colors = cardColors(card);
  const isItem = card.kind === "item";
  const classes = [
    "dc-card",
    card.kind ? `dc-card--${card.kind}` : "",
    opts.used ? "is-used" : "",
    opts.selected ? "is-selected" : "",
    opts.className ?? "",
  ].join(" ");

  return `
    <div class="${classes}" style="--domain:${colors.color};--on-domain:${colors.onColor}" data-card-id="${escapeHtml(card.id)}">
      <article class="dc-card__frame">
        <header class="dc-card__head">
          ${isItem ? "" : `<span class="dc-card__level" title="${t("card.levelTitle", { n: card.level })}">${card.level}</span>`}
          <span class="dc-card__domain">${escapeHtml(cardHeadLabel(card))}</span>
          ${
            isItem
              ? ""
              : `<span class="dc-card__cost" title="${t("card.costTitle", { n: card.swapCost })}">
                   ${RESOURCE_ICON.stress} ${card.swapCost}
                 </span>`
          }
        </header>
        <div class="dc-card__title">
          <h3>${escapeHtml(cardName(card))}</h3>
          <span class="dc-card__type">${escapeHtml(cardTypeLine(card))}</span>
        </div>
        <div class="dc-card__text" data-keep-scroll="text-${escapeHtml(card.id)}">${formatCardText(cardText(card))}</div>
        ${opts.used ? `<div class="dc-card__used">${t("card.used")}</div>` : ""}
      </article>
      ${
        opts.showControls && card.controls.length
          ? `<div class="dc-card__controls">${card.controls.map((ctl) => renderControl(card, ctl, opts)).join("")}</div>`
          : ""
      }
    </div>`;
}
