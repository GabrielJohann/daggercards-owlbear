import OBR, { type Metadata } from "@owlbear-rodeo/sdk";
import { getCard } from "../data/cards";
import { MAX_HAND, PLAYER_STATE_PREFIX } from "./constants";
import type { PlayerCardState } from "./types";

/**
 * Persistência: cada jogador tem sua própria chave na metadata da SALA
 * (`com.daggercards/player/<playerId>`). Assim:
 * - os dados sobrevivem quando o jogador sai e volta (metadata de player é efêmera);
 * - o mestre consegue ler as mãos de todos;
 * - dois jogadores salvando ao mesmo tempo não sobrescrevem um ao outro,
 *   pois `setMetadata` só substitui as chaves enviadas.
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
  const states: PlayerCardState[] = [];
  for (const [key, value] of Object.entries(metadata)) {
    if (key.startsWith(PLAYER_STATE_PREFIX) && isPlayerState(value)) {
      states.push(value);
    }
  }
  return states.sort((a, b) => a.playerName.localeCompare(b.playerName));
}

export function stateFromMetadata(metadata: Metadata, playerId: string): PlayerCardState | undefined {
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

export async function clearPlayerState(playerId: string): Promise<void> {
  await OBR.room.setMetadata({ [keyFor(playerId)]: undefined });
}

export function onStatesChange(callback: (states: PlayerCardState[], metadata: Metadata) => void) {
  return OBR.room.onMetadataChange((metadata) => callback(statesFromMetadata(metadata), metadata));
}

/**
 * Garante as regras da mão:
 * - remove cartas desconhecidas (ex.: ids antigos) e duplicatas;
 * - no máximo MAX_HAND cartas que contam para o limite (o excedente vai para a reserva);
 * - cartas `noLimit` ficam sempre na mão (não podem ir para a reserva).
 */
export function normalizeState(state: PlayerCardState): PlayerCardState {
  const seen = new Set<string>();
  const clean = (ids: string[]) =>
    ids.filter((id) => {
      if (seen.has(id) || !getCard(id)) return false;
      seen.add(id);
      return true;
    });

  const rawHand = clean(state.hand);
  const rawVault = clean(state.vault);
  const isFree = (id: string) => Boolean(getCard(id)?.noLimit);

  const hand: string[] = [];
  const overflow: string[] = [];
  let counted = 0;
  for (const id of [...rawHand, ...rawVault.filter(isFree)]) {
    if (isFree(id)) hand.push(id);
    else if (counted < MAX_HAND) {
      hand.push(id);
      counted++;
    } else overflow.push(id);
  }
  const vault = [...overflow, ...rawVault.filter((id) => !isFree(id))];

  const owned = new Set([...hand, ...vault]);
  const used: Record<string, boolean> = {};
  for (const [id, value] of Object.entries(state.used ?? {})) {
    if (value && owned.has(id)) used[id] = true;
  }

  return { ...state, hand, vault, used };
}
