import { clearFrame, composite, createFrame, createFx } from "../vendor/pixelfx/core/index.js";
import type { DomainId } from "../shared/types";
import { NOMINAL_RADIUS, type Effect } from "./effects";
import { PIXEL_EFFECTS, variantFor } from "./pixelTopDown";

/**
 * Estilo "Pixel art": animações vistas de cima (src/fx/pixelTopDown.ts) desenhadas com o
 * motor da biblioteca pixelfx (MIT, src/vendor/pixelfx).
 *
 * Cada animação desenha num "frame" pequeno de pixels; aqui esse frame vira uma imagem
 * ampliada sem suavização (pixels nítidos), centrada no ponto onde a carta caiu — mesmo
 * esquema dos efeitos padrão (raio nominal, acompanhando o zoom do mapa).
 */

/** Cria uma rampa (escuro → claro) a partir de uma cor, no formato que a pixelfx espera. */
export function rampFrom(hex: string): string[] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const mix = (target: number, t: number) =>
    `#${rgb.map((v) => Math.round(v + (target - v) * t).toString(16).padStart(2, "0")).join("")}`;
  return [mix(0, 0.88), mix(0, 0.72), mix(0, 0.5), mix(0, 0.25), hex, mix(255, 0.4), mix(255, 0.75), "#ffffff"];
}

/**
 * @param effectId animação escolhida para o domínio (ausente = a padrão do domínio)
 * @param color cor personalizada; null = cores originais da animação/domínio
 */
export function createPixelEffect(domain: DomainId, color?: string | null, effectId?: string): Effect {
  const variant = variantFor(domain, effectId);
  const mod = PIXEL_EFFECTS[variant.effect].module;
  const { size, origin, duration } = mod.meta;
  const [w, h] = size;
  const palette = color ? rampFrom(color) : variant.palette;

  const fx = createFx(mod, {
    x: origin[0],
    y: origin[1],
    seed: Math.floor(Math.random() * 100_000),
    ...(palette ? { palette } : {}),
  });
  const frame = createFrame(w, h);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const cctx = canvas.getContext("2d")!;
  const image = cctx.createImageData(w, h);

  // O maior lado do frame ocupa o diâmetro nominal do efeito.
  const scale = (NOMINAL_RADIUS * 2) / Math.max(w, h);
  let lastT = 0;
  let broken = false;

  return {
    duration,
    draw(ctx, t) {
      if (broken) return;
      try {
        const dt = Math.max(0, t - lastT);
        lastT = t;
        if (dt > 0) fx.update(Math.min(dt, 0.1));
        clearFrame(frame);
        fx.draw(frame);
        composite(frame, image.data, null);
      } catch (err) {
        // Um erro numa animação nunca deve derrubar a camada de efeitos inteira.
        broken = true;
        console.error("[DaggerCards] animação em pixel art falhou", domain, variant.effect, err);
        return;
      }
      cctx.putImageData(image, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(canvas, -origin[0] * scale, -origin[1] * scale, w * scale, h * scale);
      ctx.restore();
    },
  };
}
