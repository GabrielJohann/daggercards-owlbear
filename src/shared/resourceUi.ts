import { t } from "../i18n";
import { RESOURCE_MAX_LIMIT, RESOURCE_MIN_LIMIT } from "./resources";
import type { Resource } from "./types";

/** Rótulos dos marcadores (no livro em PT-BR o Estresse aparece como "Pontos de Fadiga"). */
export const trackerLabel = (kind: Resource) => t(kind === "hope" ? "res.hope" : "res.stress");

/**
 * Seletor do máximo de espaços (− valor +), usado na escolha de cartas e nas opções.
 * Ações: data-action="res-max" data-kind="hope|stress" data-delta="±1".
 */
export function renderMaxStepper(kind: Resource, value: number): string {
  return `
    <div class="max-stepper">
      <span class="max-stepper__label">${t(kind === "hope" ? "res.hopeMax" : "res.stressMax")}</span>
      <div class="max-stepper__ctrl">
        <button data-action="res-max" data-kind="${kind}" data-delta="-1" ${value <= RESOURCE_MIN_LIMIT ? "disabled" : ""} title="${t("res.less")}">−</button>
        <strong>${value}</strong>
        <button data-action="res-max" data-kind="${kind}" data-delta="1" ${value >= RESOURCE_MAX_LIMIT ? "disabled" : ""} title="${t("res.more")}">+</button>
      </div>
      <div class="max-stepper__preview tracker__gems tracker--${kind}">
        ${Array.from({ length: value }, () => `<i class="gem"></i>`).join("")}
      </div>
    </div>`;
}

/**
 * Marcador com losangos (como na ficha): preenchidos = marcados.
 * Ações: data-action="res" data-kind data-delta (botões − / +) e data-action="res-set" data-value (clicar num losango).
 */
export function renderTracker(kind: Resource, current: number, max: number, readOnly = false): string {
  const dis = readOnly ? "disabled" : "";
  const gems = Array.from({ length: max }, (_, i) => {
    const filled = i < current;
    // Clicar no último losango preenchido desmarca ele; nos outros, marca até ali.
    const value = filled && i === current - 1 ? i : i + 1;
    return `<button class="gem ${filled ? "is-filled" : ""}" data-action="res-set" data-kind="${kind}" data-value="${value}"
                    title="${trackerLabel(kind)}: ${value}/${max}" ${dis}></button>`;
  }).join("");
  return `
    <div class="tracker tracker--${kind}">
      <button class="tracker__btn" data-action="res" data-kind="${kind}" data-delta="-1" ${dis || (current <= 0 ? "disabled" : "")} title="${t("res.less")}">−</button>
      <div class="tracker__body">
        <span class="tracker__label">${trackerLabel(kind)} <b>${current}/${max}</b></span>
        <div class="tracker__gems">${gems}</div>
      </div>
      <button class="tracker__btn" data-action="res" data-kind="${kind}" data-delta="1" ${dis || (current >= max ? "disabled" : "")} title="${t("res.more")}">+</button>
    </div>`;
}
