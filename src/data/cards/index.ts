import type { CardDef, DomainId } from "../../shared/types";
import { ARCANO } from "./arcano";
import { CODICE } from "./codice";
import { ESPLENDOR } from "./esplendor";
import { FALANGE } from "./falange";
import { GRACA } from "./graca";
import { LAMINA } from "./lamina";
import { MEIA_NOITE } from "./meia-noite";
import { SABEDORIA } from "./sabedoria";
import { VALOR } from "./valor";

/** Todas as cartas de domínio (21 por domínio, níveis 1 a 10). */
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
];

const CARDS_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

export function getCard(id: string): CardDef | undefined {
  return CARDS_BY_ID.get(id);
}

/** Cartas de um domínio disponíveis até um determinado nível (inclusive), na ordem do livro. */
export function getCardsFor(domain: DomainId, maxLevel: number): CardDef[] {
  return CARDS.filter((card) => card.domain === domain && card.level <= maxLevel);
}

/** Quantas cartas da lista contam para o limite da mão (cartas `noLimit` não contam). */
export function countTowardLimit(ids: string[]): number {
  return ids.filter((id) => !getCard(id)?.noLimit).length;
}
