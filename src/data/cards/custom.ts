import type { Metadata } from "@owlbear-rodeo/sdk";
import { CUSTOM_CARDS_KEY, CUSTOM_ID_PREFIX } from "../../shared/constants";
import type { CardDef, CustomCardData, DomainId } from "../../shared/types";

/**
 * Cartas criadas pelo mestre (carta de domínio, pergaminho, item).
 *
 * As definições ficam numa única chave da metadata da sala (`com.daggercards/custom`) e cada
 * página mantém uma cópia em memória, atualizada sempre que lê a metadata (ver storage.ts).
 * Os jogadores guardam só os ids (prefixo `x-`) na mão, na reserva ou nos itens.
 */

let list: CustomCardData[] = [];
let defs = new Map<string, CardDef>();
/** false até a primeira leitura da sala: antes disso, ids desconhecidos não podem ser descartados. */
let loaded = false;

export function isCustomId(id: string): boolean {
  return id.startsWith(CUSTOM_ID_PREFIX);
}

export function newCustomId(): string {
  return `${CUSTOM_ID_PREFIX}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

function isCustomData(value: unknown): value is CustomCardData {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<CustomCardData>;
  return (
    typeof v.id === "string" &&
    isCustomId(v.id) &&
    typeof v.name === "string" &&
    typeof v.text === "string" &&
    (v.kind === "domain" || v.kind === "scroll" || v.kind === "item")
  );
}

/** Converte a carta salva no formato usado pelo resto da extensão. */
export function toCardDef(data: CustomCardData): CardDef {
  const isItem = data.kind === "item";
  const singleUse = data.kind === "scroll" && Boolean(data.singleUse);
  const controls = isItem ? [] : [...(data.controls ?? [])];
  if (singleUse) controls.push({ kind: "consume" });
  return {
    id: data.id,
    name: data.name,
    // Pergaminho: domínio só define o efeito visual. Item: não usa domínio.
    domain: data.domain ?? "arcano",
    level: isItem ? 0 : (data.level ?? 1),
    type: data.cardType ?? "Feitiço",
    recallCost: isItem ? 0 : (data.cost ?? 0),
    text: data.text,
    controls,
    kind: data.kind === "domain" ? undefined : data.kind,
    custom: true,
    singleUse,
  };
}

export function setCustomCards(cards: CustomCardData[]) {
  list = cards;
  defs = new Map(cards.map((c) => [c.id, toCardDef(c)]));
  loaded = true;
}

/** Atualiza a cópia em memória a partir da metadata da sala. */
export function syncCustomCards(metadata: Metadata) {
  const value = metadata[CUSTOM_CARDS_KEY] as { cards?: unknown[] } | undefined;
  setCustomCards(Array.isArray(value?.cards) ? value.cards.filter(isCustomData) : []);
}

export function customCardsLoaded(): boolean {
  return loaded;
}

export function customCardList(): CustomCardData[] {
  return list;
}

export function getCustomCard(id: string): CardDef | undefined {
  return defs.get(id);
}

export function getCustomData(id: string): CustomCardData | undefined {
  return list.find((c) => c.id === id);
}

/** Valor a gravar na metadata da sala para salvar a biblioteca. */
export function customCardsMetadata(cards: CustomCardData[]): Metadata {
  return { [CUSTOM_CARDS_KEY]: { cards } };
}

/** A carta de domínio criada aparece no catálogo (escolha de cartas) deste jogador? */
export function inCatalogFor(data: CustomCardData | undefined, playerId: string | undefined): boolean {
  if (!data || data.kind !== "domain" || !data.catalog) return false;
  return data.catalog === "all" || data.catalog === playerId;
}

/** Cartas criadas no catálogo de um domínio, até um nível, para um jogador. */
export function customCatalogCards(domain: DomainId, maxLevel: number, playerId?: string): CardDef[] {
  return list
    .filter((c) => c.domain === domain && (c.level ?? 1) <= maxLevel && inCatalogFor(c, playerId))
    .map((c) => defs.get(c.id)!)
    .filter(Boolean);
}
