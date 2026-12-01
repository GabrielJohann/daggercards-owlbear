import type { DomainId, FxSettings } from "../shared/types";
import { createEffect, type Effect } from "./effects";
import { createPixelEffect } from "./pixel";
import { t } from "../i18n";
import type { StringKey } from "../i18n/strings";
import { DOMAIN_VARIANTS } from "./pixelTopDown";

/** Animação "Clássica" (efeito suave em Canvas, fora da pixel art). */
export const CLASSIC_VARIANT = "classic";

/**
 * Animação escolhida para o domínio:
 * 1. a escolhida pelo jogador nas opções (por domínio);
 * 2. senão, configurações antigas com estilo "classic" continuam no efeito suave;
 * 3. senão, a primeira variação em pixel art do domínio.
 */
export function variantIdFor(domain: DomainId, fx: Pick<FxSettings, "variants" | "style">): string {
  const chosen = fx.variants?.[domain];
  if (chosen === CLASSIC_VARIANT) return chosen;
  if (chosen && DOMAIN_VARIANTS[domain].some((v) => v.effect === chosen)) return chosen;
  if (fx.style === "classic") return CLASSIC_VARIANT;
  return DOMAIN_VARIANTS[domain][0].effect;
}

/** Opções de animação de um domínio para a tela de opções: [id, nome]. */
export function variantOptions(domain: DomainId): [string, string][] {
  return [
    ...DOMAIN_VARIANTS[domain].map((v): [string, string] => [v.effect, t(`fx.${v.effect}` as StringKey)]),
    [CLASSIC_VARIANT, t("fx.classic")],
  ];
}

/** Cria o efeito da carta conforme as preferências do jogador. */
export function createCardEffect(domain: DomainId, fx: Pick<FxSettings, "variants" | "style" | "color">): Effect {
  const id = variantIdFor(domain, fx);
  return id === CLASSIC_VARIANT ? createEffect(domain, fx.color) : createPixelEffect(domain, fx.color, id);
}
