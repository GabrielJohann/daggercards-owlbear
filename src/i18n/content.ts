import type { CardTranslation } from "../data/cards/en/builder";
import type { CardDef, CardType, CharacterClass, DomainId } from "../shared/types";
import { getLang, t } from "./index";
import type { StringKey } from "./strings";

/**
 * Nomes e textos do jogo no idioma atual. O conteúdo original (português) fica nos arquivos
 * de dados; as traduções para o inglês ficam em src/data/cards/en/*.ts.
 */

// Todos os arquivos de tradução (src/data/cards/en/<domínio>.ts) exportam um objeto EN_*.
const modules = import.meta.glob<Record<string, Record<string, CardTranslation>>>("../data/cards/en/*.ts", {
  eager: true,
});
const EN_CARDS: Record<string, CardTranslation> = {};
for (const [path, mod] of Object.entries(modules)) {
  if (path.endsWith("/builder.ts")) continue;
  for (const value of Object.values(mod)) {
    if (value && typeof value === "object") Object.assign(EN_CARDS, value);
  }
}

/** Nome da carta no idioma atual (cai no português se faltar tradução). */
export function cardName(card: CardDef): string {
  return getLang() === "en" ? (EN_CARDS[card.id]?.name ?? card.name) : card.name;
}

/** Texto da carta no idioma atual (cai no português se faltar tradução). */
export function cardText(card: CardDef): string {
  return getLang() === "en" ? (EN_CARDS[card.id]?.text ?? card.text) : card.text;
}

export function cardTypeLabel(type: CardType): string {
  return t(`type.${type}` as StringKey);
}

export function domainName(id: DomainId): string {
  return t(`domain.${id}` as StringKey);
}

export function className(cls: CharacterClass | undefined): string {
  return cls ? t(`class.${cls.id}` as StringKey) : "";
}

/** Quantas cartas têm tradução (para conferência). */
export function translatedCount(): number {
  return Object.keys(EN_CARDS).length;
}
