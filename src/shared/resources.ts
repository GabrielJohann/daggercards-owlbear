import type { PlayerCardState, Resources } from "./types";

/** Limites dos marcadores (Esperança e Estresse). */
export const RESOURCE_MAX_LIMIT = 12;
export const RESOURCE_MIN_LIMIT = 1;

/** Valores iniciais: 6 espaços de cada; começa com 2 de Esperança e nenhum Estresse marcado. */
export const DEFAULT_RESOURCES: Resources = { hope: 2, hopeMax: 6, stress: 0, stressMax: 6 };

const clampInt = (v: number, min: number, max: number) => Math.max(min, Math.min(max, Math.round(v)));

/** Marcadores do jogador com valores sempre válidos (atual entre 0 e o máximo). */
export function resourcesOf(state: Pick<PlayerCardState, "resources"> | undefined): Resources {
  const r = { ...DEFAULT_RESOURCES, ...(state?.resources ?? {}) };
  const hopeMax = clampInt(r.hopeMax, RESOURCE_MIN_LIMIT, RESOURCE_MAX_LIMIT);
  const stressMax = clampInt(r.stressMax, RESOURCE_MIN_LIMIT, RESOURCE_MAX_LIMIT);
  return {
    hopeMax,
    stressMax,
    hope: clampInt(r.hope, 0, hopeMax),
    stress: clampInt(r.stress, 0, stressMax),
  };
}
