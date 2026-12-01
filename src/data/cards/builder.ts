import type { CardControl, CardDef, CardType, DomainId } from "../../shared/types";

export interface RawCard {
  level: number;
  type: CardType;
  cost: number;
  name: string;
  text: string;
  /** Substitui os controles detectados automaticamente pelo texto. */
  controls?: CardControl[];
  noLimit?: boolean;
}

/** Atalho para declarar uma carta: c(nível, tipo, custo de troca, nome, texto, extras). */
export function c(
  level: number,
  type: CardType,
  cost: number,
  name: string,
  text: string,
  extra: Pick<RawCard, "controls" | "noLimit"> = {},
): RawCard {
  return { level, type, cost, name, text: text.trim(), ...extra };
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const USED: CardControl = { kind: "checkbox", label: "Usada" };
export const hope = (amount: number | "var"): CardControl => ({ kind: "spend", resource: "hope", amount });
export const stress = (amount: number | "var"): CardControl => ({ kind: "spend", resource: "stress", amount });

const LIMITED_USE = /uma vez por (descanso|sessão)/i;
const HOPE_FIXED = /gast\w*\s+(?:mais\s+)?(\d+)\s+pontos?\s+de\s+esperança/gi;
const HOPE_VAR =
  /(?:qualquer quantidade|quantidade qualquer|uma quantidade|até \d+)\s+(?:de\s+)?(?:pontos\s+de\s+)?esperança/i;
// Ignora casos em que quem marca é o alvo ("o alvo deve marcar", "forçá-lo a marcar"...).
const STRESS_FIXED =
  /(?<!\b(?:deve|devem|a|o|os|as)\s)\b(?:marcar|marque)\s+(\d+)\s+(?:pontos?\s+de\s+fadiga|PF)\b/gi;
const STRESS_VAR =
  /(?<!\b(?:deve|devem|a|o|os|as)\s)\b(?:marcar|marque)\s+(?:um número qualquer|uma quantidade qualquer|qualquer quantidade|\d+\s+ou\s+mais)\s+(?:de\s+)?(?:pontos\s+de\s+fadiga|PF)/i;

/**
 * Detecta os controles a partir do texto da carta:
 * - "uma vez por descanso/sessão" → caixa "Usada"
 * - "gaste N Pontos de Esperança" → botão de Esperança
 * - "marque N Pontos de Fadiga" → botão de Fadiga
 * Se nada for detectado, a carta recebe a caixa "Usada" como padrão.
 */
export function deriveControls(text: string): CardControl[] {
  const controls: CardControl[] = [];
  if (LIMITED_USE.test(text)) controls.push(USED);

  const hopeAmounts = new Set<number>();
  for (const m of text.matchAll(HOPE_FIXED)) hopeAmounts.add(Number(m[1]));
  if (HOPE_VAR.test(text)) controls.push(hope("var"));
  else [...hopeAmounts].sort((a, b) => a - b).forEach((n) => controls.push(hope(n)));

  const stressAmounts = new Set<number>();
  for (const m of text.matchAll(STRESS_FIXED)) stressAmounts.add(Number(m[1]));
  if (STRESS_VAR.test(text)) controls.push(stress("var"));
  else [...stressAmounts].sort((a, b) => a - b).forEach((n) => controls.push(stress(n)));

  if (controls.length === 0) controls.push(USED);
  return controls;
}

export function defineDomain(domain: DomainId, raws: RawCard[]): CardDef[] {
  return raws.map((raw) => ({
    id: `${domain}-${slugify(raw.name)}`,
    name: raw.name,
    domain,
    level: raw.level,
    type: raw.type,
    recallCost: raw.cost,
    text: raw.text,
    controls: raw.controls ?? deriveControls(raw.text),
    noLimit: raw.noLimit,
  }));
}
