import type { CardDef, DomainId } from "../../shared/types";
import { ARCANO } from "./arcano";
import { CODICE } from "./codice";
import { ESPLENDOR } from "./esplendor";
import { FALANGE } from "./falange";
import { GRACA } from "./graca";
import { LAMINA } from "./lamina";
import { MEIA_NOITE } from "./meia-noite";
import { PAVOR } from "./pavor";
import { SABEDORIA } from "./sabedoria";
import { VALOR } from "./valor";
import { customCatalogCards, getCustomCard, isCustomId } from "./custom";

/** Todas as cartas de domínio (21 por domínio, níveis 1 a 10). Pavor (Dread) vem por último. */
export const CARDS: CardDef[] = [
  ...ARCANO,
  ...CODICE,
  ...ESPLENDOR,
  ...FALANGE,
  ...GRACA,
  ...LAMINA,
  ...MEIA_NOITE,
  ...SABEDORIA,
  ...VALOR,
  ...PAVOR,
];

const CARDS_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** Carta oficial ou criada pelo mestre (ver custom.ts). */
export function getCard(id: string): CardDef | undefined {
  return CARDS_BY_ID.get(id) ?? getCustomCard(id);
}

/**
 * Cartas de um domínio disponíveis até um determinado nível (inclusive), na ordem do livro,
 * seguidas das cartas que o mestre criou e colocou no catálogo para este jogador.
 */
export function getCardsFor(domain: DomainId, maxLevel: number, playerId?: string): CardDef[] {
  return [
    ...CARDS.filter((card) => card.domain === domain && card.level <= maxLevel),
    ...customCatalogCards(domain, maxLevel, playerId),
  ];
}

/**
 * A carta conta para o limite da mão? Não contam: cartas `noLimit`, pergaminhos e itens.
 * Uma carta do mestre ainda não carregada também não conta (para não empurrar nada para a reserva).
 */
export function countsTowardLimit(id: string): boolean {
  const card = getCard(id);
  if (!card) return !isCustomId(id);
  return !card.noLimit && !card.kind;
}

/** Quantas cartas da lista contam para o limite da mão. */
export function countTowardLimit(ids: string[]): number {
  return ids.filter(countsTowardLimit).length;
}
