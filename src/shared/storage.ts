import OBR, { type Metadata } from "@owlbear-rodeo/sdk";
import { countsTowardLimit, getCard } from "../data/cards";
import { customCardsLoaded, isCustomId, syncCustomCards } from "../data/cards/custom";
import { MAX_HAND, PLAYER_STATE_PREFIX } from "./constants";
import type { PlayerCardState } from "./types";

/**
 * Persistência: cada jogador tem sua própria chave na metadata da SALA
 * (`com.daggercards/player/<playerId>`). Assim:
 * - os dados sobrevivem quando o jogador sai e volta (metadata de player é efêmera);
 * - o mestre consegue ler as mãos de todos;
 * - dois jogadores salvando ao mesmo tempo não sobrescrevem um ao outro,
 *   pois `setMetadata` só substitui as chaves enviadas.
 *
 * Toda leitura da metadata também atualiza as cartas criadas pelo mestre (custom.ts),
 * para que `getCard` as encontre antes de qualquer gravação.
 */

function keyFor(playerId: string) {
  return `${PLAYER_STATE_PREFIX}${playerId}`;
}

function isPlayerState(value: unknown): value is PlayerCardState {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<PlayerCardState>;
  return typeof v.playerId === "string" && Array.isArray(v.hand) && Array.isArray(v.vault);
}

export function statesFromMetadata(metadata: Metadata): PlayerCardState[] {
  syncCustomCards(metadata);
  const states: PlayerCardState[] = [];
  for (const [key, value] of Object.entries(metadata)) {
    if (key.startsWith(PLAYER_STATE_PREFIX) && isPlayerState(value)) {
      states.push(value);
    }
  }
  return states.sort((a, b) => a.playerName.localeCompare(b.playerName));
}

export function stateFromMetadata(metadata: Metadata, playerId: string): PlayerCardState | undefined {
  syncCustomCards(metadata);
  const value = metadata[keyFor(playerId)];
  return isPlayerState(value) ? value : undefined;
}

export async function loadPlayerState(playerId: string): Promise<PlayerCardState | undefined> {
  return stateFromMetadata(await OBR.room.getMetadata(), playerId);
}

export async function savePlayerState(state: PlayerCardState): Promise<void> {
  const normalized = normalizeState({ ...state, updatedAt: Date.now() });
  await OBR.room.setMetadata({ [keyFor(state.playerId)]: normalized });
}

/** Valores a gravar na metadata da sala para vários estados (já normalizados). */
export function statesMetadata(states: PlayerCardState[]): Metadata {
  const now = Date.now();
  return Object.fromEntries(states.map((s) => [keyFor(s.playerId), normalizeState({ ...s, updatedAt: now })]));
}

/** Tamanho aproximado (bytes) da metadata da sala, para respeitar o limite do Owlbear. */
export function metadataBytes(metadata: Metadata): number {
  return new TextEncoder().encode(JSON.stringify(metadata)).length;
}

/**
 * Cartas que o mestre enviou enquanto esta tela estava aberta: estão no estado atual da sala
 * (`fresh`), não estavam no estado lido ao abrir (`base`) e não estão em `next`.
 * Elas são acrescentadas a `next`, para a gravação não apagá-las.
 */
export function withNewGifts(next: PlayerCardState, fresh: PlayerCardState, base: PlayerCardState): PlayerCardState {
  const had = new Set([...base.hand, ...base.vault, ...(base.items ?? [])]);
  const has = new Set([...next.hand, ...next.vault, ...(next.items ?? [])]);
  const added = (ids: string[] = []) => ids.filter((id) => isCustomId(id) && !had.has(id) && !has.has(id));
  return {
    ...next,
    hand: [...next.hand, ...added(fresh.hand)],
    vault: [...next.vault, ...added(fresh.vault)],
    items: [...(next.items ?? []), ...added(fresh.items)],
  };
}

/** Salva `next` sem perder cartas que o mestre enviou depois que `base` foi lido. */
export async function savePlayerStateSince(next: PlayerCardState, base: PlayerCardState | undefined): Promise<void> {
  const fresh = base ? await loadPlayerState(next.playerId) : undefined;
  await savePlayerState(fresh && base ? withNewGifts(next, fresh, base) : next);
}

export async function clearPlayerState(playerId: string): Promise<void> {
  await OBR.room.setMetadata({ [keyFor(playerId)]: undefined });
}

export function onStatesChange(callback: (states: PlayerCardState[], metadata: Metadata) => void) {
  return OBR.room.onMetadataChange((metadata) => callback(statesFromMetadata(metadata), metadata));
}

/**
 * Garante as regras da mão:
 * - remove cartas desconhecidas (ex.: ids antigos ou cartas que o mestre excluiu) e duplicatas;
 * - no máximo MAX_HAND cartas que contam para o limite (o excedente vai para a reserva);
 * - cartas `noLimit` ficam sempre na mão (não podem ir para a reserva);
 * - pergaminhos não contam para o limite, mas podem ir para a reserva;
 * - itens ficam só em `items`.
 */
export function normalizeState(state: PlayerCardState): PlayerCardState {
  const seen = new Set<string>();
  // Antes de a sala ser lida, uma carta do mestre desconhecida pode só não ter carregado ainda.
  const known = (id: string) => Boolean(getCard(id)) || (isCustomId(id) && !customCardsLoaded());
  const clean = (ids: string[]) =>
    ids.filter((id) => {
      if (seen.has(id) || !known(id)) return false;
      seen.add(id);
      return true;
    });

  const isItem = (id: string) => getCard(id)?.kind === "item";
  const rawItems = clean(state.items ?? []);
  const rawHand = clean(state.hand);
  const rawVault = clean(state.vault);
  const pinned = (id: string) => Boolean(getCard(id)?.noLimit);

  const hand: string[] = [];
  const overflow: string[] = [];
  let counted = 0;
  for (const id of [...rawHand, ...rawVault.filter(pinned)]) {
    if (isItem(id)) continue;
    if (!countsTowardLimit(id)) hand.push(id);
    else if (counted < MAX_HAND) {
      hand.push(id);
      counted++;
    } else overflow.push(id);
  }
  const vault = [...overflow, ...rawVault.filter((id) => !pinned(id) && !isItem(id))];
  const items = [...rawItems, ...rawHand.filter(isItem), ...rawVault.filter(isItem)];

  const owned = new Set([...hand, ...vault]);
  const used: Record<string, boolean> = {};
  for (const [id, value] of Object.entries(state.used ?? {})) {
    if (value && owned.has(id)) used[id] = true;
  }

  return { ...state, hand, vault, used, items };
}
