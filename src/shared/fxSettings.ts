import { t } from "../i18n";
import type { FxSettings, FxSize, PlayerCardState } from "./types";

/**
 * Padrão: animações em pixel art (a primeira variação de cada domínio).
 * Quem salvou antes com estilo "classic" continua no efeito suave até escolher outra animação.
 */
export const DEFAULT_FX: FxSettings = { enabled: true, style: "pixel", variants: {}, size: "medium", color: null };

export const FX_SIZES: FxSize[] = ["small", "medium", "large"];

/** Nome do tamanho no idioma atual. */
export const sizeLabel = (size: FxSize) => t(`size.${size}`);

/** Raio do efeito em quadrados do grid (o efeito acompanha o zoom do mapa). */
export const FX_SIZE_CELLS: Record<FxSize, number> = {
  small: 1,
  medium: 2,
  large: 3.5,
};

/** Cores rápidas oferecidas na configuração (além das cores originais e do seletor livre). */
export const FX_COLOR_PRESETS = [
  "#ffd86b",
  "#ff8a2a",
  "#e0303a",
  "#ff5fa8",
  "#9d6bff",
  "#4f8ef7",
  "#35c7c7",
  "#4cc35a",
  "#f2f3f7",
];

export function fxOf(state: PlayerCardState | undefined): FxSettings {
  return { ...DEFAULT_FX, ...(state?.fx ?? {}) };
}
