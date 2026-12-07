/* eslint-disable @typescript-eslint/no-explicit-any */
import { band, bolt, fit, flare, hex, ngon, Rng, sparkle, star, WHITE } from "../vendor/pixelfx/core/index.js";
import type { DomainId } from "../shared/types";

/**
 * Catálogo de animações em pixel art VISTAS DE CIMA (top-down) para as cartas.
 *
 * A biblioteca pixelfx só traz efeitos de visão lateral; estes recriam o estilo dela
 * (pixels com dither, camada de luz, paletas em rampa, brilhos `sparkle`, `flare`, anéis
 * `band`, raios `bolt`) desenhados de cima, centrados no ponto onde a carta caiu.
 *
 * Formato de módulo da pixelfx: `meta` + `create(opts)` → `{ draw(p, t) }`.
 * Frame 96×96 px, origem no centro; os efeitos usam um raio de até ~44 px.
 */

const SIZE = 96;
const TAU = Math.PI * 2;

type Painter = any;
type Draw = (p: Painter, t: number) => void;

export interface PixelModule {
  meta: {
    name: string;
    size: [number, number];
    origin: [number, number];
    duration: number;
    loop: false;
    options: { palette: string[]; seed: number };
  };
  create(opts: any): { draw: Draw };
}

export interface PixelEffectInfo {
  id: string;
  name: string;
  module: PixelModule;
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const easeIn = (v: number) => Math.pow(clamp01(v), 2);
const easeOutBack = (v: number) => {
  const p = clamp01(v) - 1;
  return 1 + 2.7 * p * p * p + 1.7 * p * p;
};
/** 0..1..0 entre t0 e t1. */
const bump = (t: number, t0: number, t1: number) => (t <= t0 || t >= t1 ? 0 : Math.sin(Math.PI * ((t - t0) / (t1 - t0))));
/** Entra em `fi` s e some nos últimos `fo` s. */
const env = (t: number, d: number, fi = 0.15, fo = 0.6) => Math.min(clamp01(t / fi), clamp01((d - t) / fo));
const polar = (a: number, r: number): [number, number] => [Math.cos(a) * r, Math.sin(a) * r];

/** Rampas (escuro → claro, 8 tons). */
export const RAMPS = {
  gold: ["#2a1a08", "#5a3a10", "#9a6a18", "#d4a62a", "#ffd86b", "#ffe9a6", "#fff6d8", "#ffffff"],
  green: ["#0c1a10", "#173a1a", "#24582a", "#357a34", "#52a03e", "#86c84e", "#c4ec7a", "#f4ffd0"],
  arcane: ["#140a24", "#2a1450", "#4a2484", "#7040c0", "#9b5cf0", "#c39bff", "#e6d6ff", "#ffffff"],
  blue: ["#08142c", "#102a56", "#1c4a8c", "#2c6cc8", "#4f8ef7", "#8cb8ff", "#cfe0ff", "#ffffff"],
  pink: ["#2a0818", "#5a1236", "#8e1f56", "#c2387f", "#ff5fa8", "#ff94c4", "#ffc9e0", "#ffffff"],
  red: ["#2a0510", "#5c0a1c", "#a3142a", "#e0303a", "#ff6a5a", "#ffa898", "#ffd8d0", "#ffffff"],
  void: ["#07050c", "#120c20", "#241640", "#3e2470", "#6a3fb0", "#9d6bff", "#d0b8ff", "#ffffff"],
  grey: ["#16181d", "#2c3038", "#4a505c", "#707682", "#9ea4b0", "#c4c8d0", "#e6e8ee", "#ffffff"],
  orange: ["#2a1206", "#5a260c", "#9a4414", "#d86f1d", "#ff8a2a", "#ffb468", "#ffdcae", "#ffffff"],
  fire: ["#4a1712", "#8a1f17", "#c9281f", "#f2561d", "#ff8a2a", "#ffc23d", "#fff3a6", "#ffffff"],
  ice: ["#0c1430", "#162c5c", "#1f4f94", "#2f7fcc", "#58b4ec", "#9bdcff", "#d8f4ff", "#ffffff"],
  water: ["#081830", "#0e2e5a", "#14508c", "#1c76bc", "#36a2e0", "#78ccf4", "#c4ecff", "#ffffff"],
  electric: ["#0a0f2e", "#172a78", "#2550d0", "#3f8cff", "#7cc8ff", "#c8f0ff", "#f0fbff", "#ffffff"],
  dread: ["#0d050c", "#24081e", "#4a0f36", "#7a1a52", "#b02a6e", "#e0569a", "#f5a6cc", "#ffffff"],
  poison: ["#0e1408", "#1e2c0c", "#355010", "#4f7a14", "#76a81c", "#a6d63a", "#d8f484", "#f8ffe0"],
};

function effect(name: string, duration: number, palette: string[], build: (C: number[], r: any, D: number) => Draw): PixelModule {
  return {
    meta: { name, size: [SIZE, SIZE], origin: [SIZE / 2, SIZE / 2], duration, loop: false, options: { palette, seed: 1 } },
    create(opts) {
      const C: number[] = fit(opts.palette, 8);
      const draw = build(C, new Rng((opts.seed ?? 1) * 7919 + 1), duration);
      return { draw };
    },
  };
}

/** Glifo de runa: 2–3 traços sorteados numa caixa 5×7. */
function makeGlyph(r: any) {
  return Array.from({ length: 2 + r.int(0, 1) }, () => [r.int(-2, 2), r.int(-3, 3), r.int(-2, 2), r.int(-3, 3)]);
}
function drawGlyph(p: Painter, g: number[][], x: number, y: number, c: number, a: number) {
  p.line(x, y - 3, x, y + 3, c, a);
  for (const [x0, y0, x1, y1] of g) p.line(x + x0, y + y0, x + x1, y + y1, c, a);
}

/** Sinal de "+" (cura). */
function plus(p: Painter, x: number, y: number, s: number, c: number, a: number) {
  p.line(x - s, y, x + s, y, c, a);
  p.line(x, y - s, x, y + s, c, a);
}

// ===========================================================================
// LUZ
// ===========================================================================

/** Pilar sagrado: um selo se desenha no chão e feixes de luz convergem para o centro, pulsando. */
const holyPillar = effect("Pilar sagrado", 2.8, RAMPS.gold, (C, r, D) => {
  const shafts = Array.from({ length: 7 }, (_, i) => ({ a: (i / 7) * TAU + r.range(-0.15, 0.15), w: r.range(2, 3.5) }));
  const glyphs = Array.from({ length: 8 }, () => makeGlyph(r));
  const motes = Array.from({ length: 18 }, () => ({ a: r.range(0, TAU), r0: r.range(30, 46), sp: r.range(0.6, 1.2), d: r.range(0, 1.2) }));
  return (p, t) => {
    const a = env(t, D, 0.1, 0.6);
    // selo no chão
    const draw = easeOut(t / 0.5);
    p.arc(0, 0, 30, 2, -Math.PI / 2, -Math.PI / 2 + TAU * draw, C[4], a);
    p.ring(0, 0, 22, 1, C[3], a * draw);
    glyphs.forEach((g, i) => {
      const lit = clamp01((t - 0.3 - i * 0.06) / 0.2);
      if (lit <= 0) return;
      const [x, y] = polar((i / 8) * TAU + t * 0.3, 26);
      drawGlyph(p, g, x, y, lit > 0.9 ? C[6] : C[4], a * lit);
    });
    // feixes convergindo, abrindo e depois fechando
    const open = clamp01((t - 0.35) / 0.4) * clamp01((D - 0.4 - t) / 0.5);
    shafts.forEach((s, i) => {
      const pulse = 0.6 + 0.4 * Math.sin(t * 8 + i);
      const len = 44 * open;
      const [x0, y0] = polar(s.a + t * 0.15, len);
      p.beam(x0, y0, 0, 0, s.w * open, C[5], a * pulse * open);
      p.glowLine(x0, y0, 0, 0, 4, C[4], 0.3 * a * open);
    });
    // núcleo
    flare(p, 0, 0, 6 + 10 * open + 3 * Math.sin(t * 10), 0.8 * a, C);
    p.glow(0, 0, 26, C[4], 0.5 * a * (0.4 + open));
    for (const m of motes) {
      const lt = t - m.d;
      if (lt < 0) continue;
      const rr = m.r0 * (1 - easeIn(lt * m.sp * 0.6));
      if (rr <= 2) continue;
      const [x, y] = polar(m.a, rr);
      p.dot(x, y, C[6], a);
    }
  };
});

/** Sol radiante: disco brilhante com raios girando e brilhos nas pontas. */
const sunburst = effect("Sol radiante", 2.6, RAMPS.gold, (C, r, D) => {
  const glints = Array.from({ length: 8 }, (_, i) => ({ i, ph: r.range(0, TAU) }));
  return (p, t) => {
    const a = env(t, D, 0.25, 0.7);
    const g = easeOutBack(t / 0.6);
    p.glow(0, 0, 40 * g, C[4], 0.45 * a);
    for (let i = 0; i < 16; i++) {
      const ang = t * 0.5 + (i / 16) * TAU;
      const len = (i % 2 ? 26 : 40) * g * (0.85 + 0.15 * Math.sin(t * 5 + i));
      const [x, y] = polar(ang, len);
      p.beam(0, 0, x, y, i % 2 ? 2 : 3, (u: number) => (u < 0.5 ? C[6] : C[4]), (u: number) => a * (1 - u * 0.7));
    }
    band(p, 0, 0, 13 * g, 1, 4, a, C, () => true, true);
    p.circle(0, 0, 9 * g, (d: number) => (d < 0.5 ? WHITE : C[6]), a);
    for (const s of glints) {
      const tw = Math.sin(t * 7 + s.ph);
      if (tw < 0.3) continue;
      const [x, y] = polar(t * 0.5 + (s.i / 8) * TAU, 40 * g);
      sparkle(p, x, y, 1 + tw * 2, C[5], C[4], 0.4 * a);
    }
  };
});

/** Luz divina: núcleo radiante, raios em cruz girando, anéis e brilhos piscando. */
const divineLight = effect("Luz divina", 2.4, RAMPS.gold, (C, r, D) => {
  const sparks = Array.from({ length: 22 }, () => ({ a: r.range(0, TAU), r: r.range(12, 42), ph: r.range(0, TAU) }));
  return (p, t) => {
    const a = env(t, D, 0.2, 0.8);
    const g = easeOut(t / 0.5);
    p.glow(0, 0, 40 * g, C[4], 0.55 * a);
    for (let i = 0; i < 8; i++) {
      const ang = t * 0.6 + (i / 8) * TAU;
      const [x, y] = polar(ang, (i % 2 ? 26 : 40) * g);
      p.beam(0, 0, x, y, i % 2 ? 2 : 3, C[5], 0.7 * a);
      p.glowLine(0, 0, x, y, 3, C[4], 0.25 * a);
    }
    for (let k = 0; k < 2; k++) {
      const lt = t - k * 0.45;
      if (lt < 0) continue;
      p.ring(0, 0, 8 + 34 * easeOut(lt / 1.1), 2, C[6], a * clamp01(1 - lt / 1.4));
    }
    p.circle(0, 0, 7 * g, (d: number) => (d < 0.5 ? C[7] : C[5]), a);
    for (const s of sparks) {
      const tw = 0.5 + 0.5 * Math.sin(t * 9 + s.ph);
      if (tw < 0.45) continue;
      const [x, y] = polar(s.a, s.r * g);
      if (tw > 0.85) sparkle(p, x, y, 2, C[5], C[4], 0.3 * a);
      else p.dot(x, y, C[7], a);
    }
  };
});

/** Anel de cura: uma semente de luz afunda no chão, um anel se espalha e sinais de "+" brotam. */
const healRing = effect("Anel de cura", 2.8, RAMPS.green, (C, r, D) => {
  const pluses = Array.from({ length: 12 }, () => ({ a: r.range(0, TAU), d: r.range(8, 38), t0: r.range(0.5, 1.4), s: r.int(1, 2) }));
  return (p, t) => {
    const a = env(t, D, 0.05, 0.6);
    // semente descendo (encolhe até o centro)
    if (t < 0.45) {
      const k = 1 - t / 0.45;
      p.circle(0, 0, 2 + 5 * k, C[6], a);
      p.glow(0, 0, 10 + 10 * k, C[5], 0.6 * a);
    }
    const rr = 44 * easeOut((t - 0.4) / 1.3);
    if (t > 0.4) {
      // chão iluminado por onde o anel passou
      p.circle(0, 0, rr, C[3], (d: number) => a * 0.22 * (1 - d) * clamp01((D - t) / 1));
      band(p, 0, 0, rr, 1, 3, a * clamp01(1 - (t - 0.4) / 1.8), C, () => true, true);
      p.glowRing(0, 0, rr, 4, C[5], 0.35 * a);
    }
    for (const s of pluses) {
      const lt = t - s.t0;
      if (lt < 0 || lt > 1.2) continue;
      const [x, y] = polar(s.a, s.d);
      const blink = lt < 0.15 || lt > 0.95 ? C[4] : C[6];
      plus(p, x, y - lt * 6, s.s, blink, a * clamp01(1 - lt / 1.2) * 1.4);
    }
  };
});

// ===========================================================================
// NATUREZA
// ===========================================================================

/** Florescer: folhas se abrem, uma flor desabrocha em camadas e solta pólen. */
const bloom = effect("Florescer", 3.0, RAMPS.green, (C, r, D) => {
  const leafCount = 6;
  const pollen = Array.from({ length: 16 }, () => ({ a: r.range(0, TAU), sp: r.range(12, 30), d: r.range(1.0, 1.8) }));
  const LEAF: number[] = ["#2a6a2e", "#3e9a40", "#6ac25a"].map(hex);
  return (p, t) => {
    const a = env(t, D, 0.1, 0.7);
    // folhas verdes por baixo
    const lg = easeOutBack(t / 0.6);
    for (let i = 0; i < leafCount; i++) {
      const ang = (i / leafCount) * TAU + 0.3;
      const [x, y] = polar(ang, 16 * lg);
      p.ellipse(x, y, 12 * lg, 5 * lg, LEAF[1], a);
      p.line(x * 0.2, y * 0.2, x * 1.6, y * 1.6, LEAF[0], a * 0.8);
    }
    // pétalas em duas camadas
    for (const [layer, count, R0, t0] of [[0, 8, 14, 0.35], [1, 6, 9, 0.6]] as const) {
      const g = easeOutBack((t - t0) / 0.6);
      if (g <= 0) continue;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * TAU + layer * 0.4 + t * 0.15;
        const [x, y] = polar(ang, R0 * g);
        p.ellipse(x, y, 7 * g, 4 * g, (d: number) => (d < 0.5 ? C[layer ? 6 : 5] : C[layer ? 5 : 4]), a);
      }
    }
    // miolo
    const cg = easeOut((t - 0.8) / 0.4);
    p.circle(0, 0, 5 * cg, (d: number) => (d < 0.5 ? C[7] : C[6]), a);
    p.glow(0, 0, 20, C[5], 0.35 * a * cg);
    for (const s of pollen) {
      const lt = t - s.d;
      if (lt < 0) continue;
      const [x, y] = polar(s.a, 6 + s.sp * lt);
      p.dot(x, y, C[7], a * clamp01(1 - lt / 1.2));
    }
  };
});

/** Vinhas crescendo do ponto para fora, com folhas. */
const vines = effect("Vinhas", 2.6, RAMPS.green, (C, r, D) => {
  const list = Array.from({ length: 7 }, (_, i) => {
    const ang = (i / 7) * TAU + r.range(-0.25, 0.25);
    const len = r.range(26, 42), wig = r.range(3, 7), freq = r.range(2, 3.5);
    const pts = Array.from({ length: 21 }, (_, k) => {
      const u = k / 20, d = u * len, off = Math.sin(u * freq * Math.PI) * wig * u;
      return [Math.cos(ang) * d - Math.sin(ang) * off, Math.sin(ang) * d + Math.cos(ang) * off];
    });
    return { pts, ang, delay: r.range(0, 0.25), leaves: [0.35, 0.6, 0.85].map((at) => ({ at, side: r.sign() })) };
  });
  return (p, t) => {
    const a = env(t, D, 0.1, 0.7);
    p.glow(0, 0, 22, C[4], 0.3 * a);
    p.circle(0, 0, 4, C[2], a);
    for (const v of list) {
      const g = easeOut((t - v.delay) / 1.1);
      const n = Math.floor(g * (v.pts.length - 1));
      for (let k = 1; k <= n; k++) {
        const [x0, y0] = v.pts[k - 1], [x1, y1] = v.pts[k];
        p.beam(x0, y0, x1, y1, k < 8 ? 2.5 : 1.5, k % 3 ? C[3] : C[2], a);
      }
      for (const lf of v.leaves) {
        if (g < lf.at) continue;
        const [x, y] = v.pts[Math.floor(lf.at * (v.pts.length - 1))];
        const grow = easeOut((g - lf.at) * 4), la = v.ang + lf.side * 1.1;
        p.ellipse(x + Math.cos(la) * 3 * grow, y + Math.sin(la) * 3 * grow, 3 * grow, 1.6 * grow, C[5], a);
        p.dot(x + Math.cos(la) * 3 * grow, y + Math.sin(la) * 3 * grow, C[6], a);
      }
    }
  };
});

/** Nuvem tóxica: baforadas verdes borbulhando, bolhas estourando e respingos. */
const poison = effect("Nuvem tóxica", 2.8, RAMPS.poison, (C, r, D) => {
  const puffs = Array.from({ length: 11 }, () => ({ a: r.range(0, TAU), d: r.range(0, 24), rad: r.range(8, 14), ph: r.range(0, TAU) }));
  const bubbles = Array.from({ length: 14 }, () => ({ a: r.range(0, TAU), d: r.range(4, 34), t0: r.range(0.3, 2), s: r.range(1.5, 3.5) }));
  return (p, t) => {
    const a = env(t, D, 0.3, 0.8);
    const g = easeOut(t / 0.9);
    for (const s of puffs) {
      const [x, y] = polar(s.a + t * 0.2, s.d * g);
      const rr = s.rad * g * (0.9 + 0.1 * Math.sin(t * 4 + s.ph));
      p.circle(x, y, rr, (d: number) => (d < 0.4 ? C[4] : d < 0.75 ? C[3] : C[2]), (d: number) => a * 0.7 * (1 - d * d));
    }
    for (const b of bubbles) {
      const lt = t - b.t0;
      if (lt < 0 || lt > 0.5) continue;
      const [x, y] = polar(b.a, b.d);
      if (lt < 0.4) p.ring(x, y, b.s * (0.5 + lt), 1, C[6], a);
      else {
        for (let k = 0; k < 4; k++) p.dot(x + Math.cos(k * 1.57) * 4, y + Math.sin(k * 1.57) * 4, C[6], a);
      }
    }
    p.glow(0, 0, 30 * g, C[4], 0.25 * a);
  };
});

/** Redemoinho d'água: respingo com gotas, ondulações e um giro no centro. */
const water = effect("Água", 2.4, RAMPS.water, (C, r, D) => {
  const drops = Array.from({ length: 22 }, () => ({ a: r.range(0, TAU), sp: r.range(20, 44), s: r.range(1, 2.5) }));
  return (p, t) => {
    const a = env(t, D, 0.05, 0.7);
    for (let k = 0; k < 4; k++) {
      const lt = t - k * 0.28;
      if (lt < 0) continue;
      const rr = 4 + 40 * easeOut(lt / 1.4);
      band(p, 0, 0, rr, 1, 2, a * clamp01(1 - lt / 1.6), C);
    }
    // giro central
    for (let i = 0; i < 3; i++) {
      const a0 = t * 4 + (i / 3) * TAU;
      p.arc(0, 0, 8 + i * 3, 2, a0, a0 + 1.6, C[5 - i], a * clamp01(1 - t / 1.6));
    }
    for (const d of drops) {
      const k = 1 - Math.exp(-t * 3);
      const [x, y] = polar(d.a, 6 + d.sp * k);
      if (t < 1.6) p.circle(x, y, d.s * (1 - t / 1.6) + 0.5, (dd: number) => (dd < 0.5 ? C[7] : C[5]), a);
    }
  };
});

// ===========================================================================
// ARCANO
// ===========================================================================

/** Círculo mágico: o círculo se desenha, runas acendem uma a uma, clarão e uma rajada de brilhos. */
const magicCircle = effect("Círculo mágico", 2.6, RAMPS.arcane, (C, r, D) => {
  const glyphs = Array.from({ length: 8 }, () => makeGlyph(r));
  const glints = Array.from({ length: 20 }, () => ({ a: r.range(0, TAU), sp: r.range(20, 46) }));
  return (p, t) => {
    const a = env(t, D, 0.05, 0.6);
    const draw = easeOut(t / 0.55);
    const flash = bump(t, 1.15, 1.45);
    const ringC = flash > 0.3 ? WHITE : C[5];
    p.arc(0, 0, 36, 2, -Math.PI / 2, -Math.PI / 2 + TAU * draw, ringC, a);
    p.arc(0, 0, 26, 1, Math.PI / 2 - TAU * draw, Math.PI / 2, C[4], a);
    // quadrado e triângulos internos
    if (t > 0.35) {
      const q = ngon(0, 0, 25, 4, t * 0.6);
      p.polyline([...q, q[0]], C[4], a * clamp01((t - 0.35) / 0.3));
    }
    glyphs.forEach((g, i) => {
      const lit = clamp01((t - 0.45 - i * 0.08) / 0.15);
      if (lit <= 0) return;
      const [x, y] = polar((i / 8) * TAU - Math.PI / 2, 31);
      drawGlyph(p, g, x, y, flash > 0.3 ? WHITE : C[6], a * lit);
      p.light(x, y, C[5], 0.6 * a * lit);
    });
    p.glow(0, 0, 40, C[4], (0.25 + flash) * a);
    if (flash > 0) flare(p, 0, 0, 22 * flash, a, C);
    for (const s of glints) {
      const lt = t - 1.3;
      if (lt < 0) continue;
      const [x, y] = polar(s.a, s.sp * easeOut(lt / 0.8));
      if (lt < 0.25) sparkle(p, x, y, 2, C[6], C[5], 0.3 * a);
      else p.dot(x, y, C[6], a * clamp01(1 - lt / 1.1));
    }
  };
});

/** Carrossel de runas: runas girando num círculo com uma luz correndo, quadrado girando e brilhos. */
const runeCircle = effect("Carrossel de runas", 2.6, RAMPS.arcane, (C, r, D) => {
  const N = 12;
  const glyphs = Array.from({ length: N }, () => makeGlyph(r));
  const motes = Array.from({ length: 14 }, () => ({ a: r.range(0, TAU), t0: r.range(0, 2), sp: r.range(10, 22) }));
  return (p, t) => {
    const a = env(t, D, 0.3, 0.6);
    const g = easeOut(t / 0.6);
    p.ring(0, 0, 40 * g, 1, C[4], a);
    p.ring(0, 0, 24 * g, 1, C[3], a);
    for (let i = 0; i < 36; i++) {
      const [x0, y0] = polar((i / 36) * TAU - t * 0.3, 40 * g);
      const [x1, y1] = polar((i / 36) * TAU - t * 0.3, (i % 3 ? 38 : 36) * g);
      p.line(x0, y0, x1, y1, C[4], a);
    }
    const sq = ngon(0, 0, 20 * g, 4, -t * 0.8);
    p.polyline([...sq, sq[0]], C[5], a);
    const chase = (t * 1.6) % 1;
    glyphs.forEach((gl, i) => {
      const u = i / N;
      const d = Math.min(Math.abs(u - chase), 1 - Math.abs(u - chase));
      const lit = d < 0.1 ? 1 : d < 0.2 ? 0.6 : 0.3;
      const [x, y] = polar(u * TAU + t * 0.5, 32 * g);
      drawGlyph(p, gl, x, y, lit > 0.9 ? C[7] : lit > 0.5 ? C[6] : C[4], a);
      if (lit > 0.9) p.light(x, y, C[5], 0.7 * a);
    });
    for (const m of motes) {
      const lt = (t - m.t0 + 2) % 2;
      const [x, y] = polar(m.a, 24 + m.sp * lt);
      p.dot(x, y, C[6], a * clamp01(1 - lt / 1.2));
    }
    p.glow(0, 0, 36, C[4], 0.25 * a);
  };
});

/** Relâmpago: raios irregulares caem de várias direções no centro, piscando, com faíscas. */
const lightning = effect("Relâmpago", 1.6, RAMPS.electric, (C, r, D) => {
  const strikes = Array.from({ length: 4 }, (_, i) => ({ t0: i * 0.18 + r.range(0, 0.08), a: r.range(0, TAU), seed: r.int(1, 1e6) }));
  const sparks = Array.from({ length: 18 }, () => ({ a: r.range(0, TAU), sp: r.range(20, 50), t0: r.range(0, 0.6) }));
  return (p, t) => {
    const a = env(t, D, 0.01, 0.4);
    for (const s of strikes) {
      const lt = t - s.t0;
      if (lt < 0 || lt > 0.35) continue;
      // novo traçado a cada ~quadro curto, para "tremer"
      const rr = new Rng(s.seed + Math.floor(lt * 30));
      const [x0, y0] = polar(s.a, 46);
      const path = bolt(rr, x0, y0, 0, 0, { jag: 0.25, depth: 4 });
      const k = lt < 0.08 ? 1 : 0.6;
      for (let i = 1; i < path.length; i++) {
        p.beam(path[i - 1][0], path[i - 1][1], path[i][0], path[i][1], 2, C[5], a * k);
        p.line(path[i - 1][0], path[i - 1][1], path[i][0], path[i][1], WHITE, a * k);
      }
      p.glowLine(x0, y0, 0, 0, 5, C[4], 0.3 * a * k);
    }
    const hit = bump(t, 0, 0.9);
    flare(p, 0, 0, 14 * hit, a, C);
    p.glow(0, 0, 24, C[5], 0.6 * hit * a);
    for (const s of sparks) {
      const lt = t - s.t0;
      if (lt < 0 || lt > 0.7) continue;
      const [x, y] = polar(s.a, s.sp * easeOut(lt / 0.5));
      p.dot(x, y, lt < 0.3 ? WHITE : C[5], a * (1 - lt / 0.7));
    }
  };
});

/** Explosão de fogo: bola de fogo se expande do branco ao vermelho, brasas voam e fica fumaça. */
const fire = effect("Explosão de fogo", 2.0, RAMPS.fire, (C, r, D) => {
  const embers = Array.from({ length: 24 }, () => ({ a: r.range(0, TAU), sp: r.range(24, 50), s: r.range(0.6, 1.6) }));
  const lobes = Array.from({ length: 9 }, () => ({ a: r.range(0, TAU), d: r.range(6, 14), rad: r.range(8, 13) }));
  const SMOKE: number[] = ["#2b2630", "#433d48", "#5d5660"].map(hex);
  return (p, t) => {
    const a = env(t, D, 0.02, 0.6);
    const g = easeOut(t / 0.45);
    const cool = clamp01((t - 0.15) / 1.1); // 0 = branco-quente, 1 = esfriou
    // fumaça depois da explosão
    if (t > 0.5) {
      for (const l of lobes) {
        const [x, y] = polar(l.a, (l.d + 10) * easeOut((t - 0.5) / 1.2));
        p.circle(x, y, l.rad * 1.2, SMOKE[1], (d: number) => a * 0.45 * (1 - d) * clamp01((t - 0.5) / 0.3));
      }
    }
    for (const l of lobes) {
      const [x, y] = polar(l.a, l.d * g);
      const rr = l.rad * g * (1 - cool * 0.6);
      if (rr < 1) continue;
      p.circle(x, y, rr, (d: number) => {
        const heat = (1 - d) * (1 - cool);
        return C[Math.max(0, Math.min(7, Math.round(2 + heat * 6)))];
      }, a);
    }
    p.circle(0, 0, 14 * g * (1 - cool * 0.7), (d: number) => (d < 0.4 ? WHITE : C[6]), a * (1 - cool));
    p.glow(0, 0, 40 * g, C[5], 0.6 * a * (1 - cool * 0.7));
    for (const e of embers) {
      const k = 1 - Math.exp(-t * 2.5);
      const [x, y] = polar(e.a, 8 + e.sp * k);
      const life = clamp01(1 - t / 1.6);
      if (life <= 0) continue;
      p.dot(x, y, life > 0.6 ? C[7] : life > 0.3 ? C[5] : C[3], a);
      if (e.s > 1.2) p.light(x, y, C[4], 0.5 * a * life);
    }
  };
});

/** Nova de gelo: estacas de gelo brotam em anel, geada se espalha e flocos cintilam. */
const frost = effect("Nova de gelo", 2.4, RAMPS.ice, (C, r, D) => {
  const spikes = Array.from({ length: 12 }, (_, i) => ({ a: (i / 12) * TAU + r.range(-0.12, 0.12), len: r.range(10, 18), w: r.range(3, 5), t0: r.range(0.1, 0.35) }));
  const flakes = Array.from({ length: 14 }, () => ({ a: r.range(0, TAU), d: r.range(10, 42), ph: r.range(0, TAU) }));
  return (p, t) => {
    const a = env(t, D, 0.05, 0.7);
    const ring = 4 + 30 * easeOut(t / 0.5);
    p.circle(0, 0, ring, C[5], (d: number) => a * 0.25 * d);
    band(p, 0, 0, ring, 1, 3, a * clamp01(1 - t / 1.5), C, () => true, true);
    for (const s of spikes) {
      const g = easeOutBack((t - s.t0) / 0.35);
      if (g <= 0) continue;
      const base = 18, tip = base + s.len * g;
      const [bx, by] = polar(s.a, base);
      const [tx, ty] = polar(s.a, tip);
      const [lx, ly] = polar(s.a - Math.PI / 2, s.w / 2);
      p.poly([[bx + lx, by + ly], [tx, ty], [bx - lx, by - ly]], C[4], a);
      p.line(bx, by, tx, ty, C[6], a);
      p.dot(tx, ty, WHITE, a);
    }
    if (t < 0.4) flare(p, 0, 0, 16 * bump(t, 0, 0.4), a, C);
    for (const f of flakes) {
      const tw = Math.sin(t * 6 + f.ph);
      if (tw < 0.2) continue;
      const [x, y] = polar(f.a + t * 0.2, f.d);
      sparkle(p, x, y, 1 + Math.round(tw), C[6], C[5], 0.2 * a);
    }
  };
});

// ===========================================================================
// SOMBRA
// ===========================================================================

/** Tentáculos sombrios: uma poça escura se abre e tentáculos de borda acesa saem chicoteando. */
const shadowTendrils = effect("Tentáculos sombrios", 3.0, RAMPS.void, (C, r, D) => {
  const tendrils = Array.from({ length: 6 }, (_, i) => ({ a: (i / 6) * TAU + r.range(-0.3, 0.3), len: r.range(28, 40), ph: r.range(0, TAU), t0: 0.3 + r.range(0, 0.25), hook: r.sign() }));
  return (p, t) => {
    const a = env(t, D, 0.1, 0.5);
    const open = easeOut(t / 0.4) * clamp01((D - 0.15 - t) / 0.5);
    p.circle(0, 0, 18 * open, (d: number) => (d < 0.7 ? C[0] : C[1]), a);
    p.ring(0, 0, 18 * open, 1, C[4], a * open);
    for (const s of tendrils) {
      const out = easeOutBack((t - s.t0) / 0.35) * clamp01((D - 0.4 - t) / 0.6);
      if (out <= 0) continue;
      const pts: number[][] = [];
      for (let k = 0; k <= 14; k++) {
        const u = k / 14;
        const sway = Math.sin(t * 5 + s.ph + u * 4) * 5 * u + (u > 0.75 ? s.hook * (u - 0.75) * 24 : 0);
        const d = 10 + s.len * out * u;
        pts.push([Math.cos(s.a) * d - Math.sin(s.a) * sway, Math.sin(s.a) * d + Math.cos(s.a) * sway]);
      }
      for (let k = 1; k < pts.length; k++) {
        const w = 5 * (1 - k / pts.length) + 1;
        p.beam(pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], w + 1.5, C[4], a); // borda acesa
        p.beam(pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], w, C[1], a);
      }
      const tip = pts[pts.length - 1];
      p.dot(tip[0], tip[1], C[6], a);
    }
    p.glow(0, 0, 28, C[5], 0.25 * a * open);
  };
});

/** Buraco negro: partículas espiralam para um núcleo escuro de borda violeta, que pulsa. */
const voidHole = effect("Buraco negro", 2.8, RAMPS.void, (C, r, D) => {
  const parts = Array.from({ length: 40 }, () => ({ a: r.range(0, TAU), r0: r.range(26, 46), sp: r.range(0.8, 1.6), t0: r.range(0, 1.2) }));
  return (p, t) => {
    const a = env(t, D, 0.2, 0.6);
    const g = easeOut(t / 0.6);
    for (const s of parts) {
      const lt = ((t - s.t0) % 1.6 + 1.6) % 1.6;
      const u = lt / 1.6;
      const rr = s.r0 * (1 - u) * g;
      if (rr < 7) continue;
      const ang = s.a + u * 5 * s.sp;
      const [x, y] = polar(ang, rr);
      p.dot(x, y, u > 0.7 ? C[6] : C[5], a);
      const [x2, y2] = polar(ang - 0.15, rr + 2);
      p.dot(x2, y2, C[3], a * 0.7);
    }
    const pulse = 1 + 0.12 * Math.sin(t * 8);
    band(p, 0, 0, 11 * g * pulse, 1, 3, a, C, () => true, true);
    p.circle(0, 0, 8 * g * pulse, C[0], a);
    p.glowRing(0, 0, 12 * g, 4, C[5], 0.4 * a);
  };
});

/** Sombras: fumaça escura se espalhando e brilhos convergindo para o centro. */
const shadows = effect("Sombras", 2.6, RAMPS.void, (C, r, D) => {
  const puffs = Array.from({ length: 12 }, () => ({ a: r.range(0, TAU), d: r.range(6, 28), rad: r.range(9, 18), spin: r.range(-0.6, 0.6) }));
  const motes = Array.from({ length: 22 }, () => ({ a: r.range(0, TAU), r0: r.range(34, 46), sp: r.range(1.5, 3), d: r.range(0, 0.6) }));
  return (p, t) => {
    const a = env(t, D, 0.3, 0.9);
    const grow = easeOut(t / 1.2);
    for (const s of puffs) {
      const [x, y] = polar(s.a + t * s.spin, s.d * grow);
      p.circle(x, y, s.rad * (0.6 + grow * 0.5), (d: number) => (d < 0.6 ? C[1] : C[2]), (d: number) => a * 0.75 * (1 - d * d));
    }
    for (const m of motes) {
      const lt = t - m.d;
      if (lt < 0) continue;
      const [x, y] = polar(m.a + lt * m.sp, m.r0 * (1 - easeOut(lt / 1.6)));
      p.dot(x, y, C[6], a);
      p.light(x, y, C[5], 0.6 * a);
    }
    const flash = clamp01((t - 1.2) / 0.4) * a;
    if (flash > 0) {
      p.circle(0, 0, 3, C[6], flash);
      p.glow(0, 0, 12, C[5], 0.6 * flash);
    }
  };
});

// ===========================================================================
// COMBATE / IMPACTO
// ===========================================================================

/** Golpe crítico: estrela serrilhada explode, anel se quebra em arcos voando, faíscas e lascas. */
const critHit = effect("Golpe crítico", 1.3, RAMPS.red, (C, r, D) => {
  const arcs = Array.from({ length: 6 }, (_, i) => ({ a0: (i / 6) * TAU + r.range(0, 0.3), len: r.range(0.5, 0.8) }));
  const sparks = Array.from({ length: 20 }, () => ({ a: r.range(0, TAU), sp: r.range(30, 56), len: r.range(3, 7) }));
  const shards = Array.from({ length: 8 }, () => ({ a: r.range(0, TAU), sp: r.range(16, 30), rot: r.range(-8, 8) }));
  return (p, t) => {
    const a = env(t, D, 0.01, 0.4);
    const pop = easeOutBack(t / 0.18) * (1 - easeIn((t - 0.25) / 0.4));
    if (pop > 0.02) {
      const pts = star(0, 0, 7 * pop, 20 * pop, 8, t * 2);
      p.poly(pts, t < 0.1 ? WHITE : C[5], a);
      p.polyline([...pts, pts[0]], C[7], a);
      p.glow(0, 0, 30 * pop, C[4], 0.7 * a);
    }
    // anel quebrado em arcos que voam
    const rr = 10 + 32 * easeOut((t - 0.05) / 0.6);
    for (const s of arcs) {
      if (t < 0.05) continue;
      p.arc(0, 0, rr, t < 0.4 ? 2 : 1, s.a0, s.a0 + s.len, C[6], a * clamp01(1 - t / 0.9));
    }
    for (const s of sparks) {
      if (t > 0.7) continue;
      const d = s.sp * easeOut(t / 0.5);
      const [x0, y0] = polar(s.a, d), [x1, y1] = polar(s.a, d + s.len * (1 - t / 0.7));
      p.line(x0, y0, x1, y1, t < 0.2 ? WHITE : C[5], a);
    }
    for (const s of shards) {
      const [x, y] = polar(s.a, s.sp * easeOut(t / 0.6));
      p.tri(x, y - 2, x + 2, y + 1, x - 2, y + 1, C[3], a);
    }
  };
});

/** Cortes: três cortes rápidos cruzando o ponto, com faíscas. */
const slashes = effect("Cortes", 1.5, RAMPS.red, (C, r, D) => {
  const list = [-35, 25, 80].map((deg, i) => ({ ang: (deg * Math.PI) / 180, start: i * 0.11, len: r.range(74, 86), bend: r.range(6, 10) * (i % 2 ? 1 : -1) }));
  const sparks = Array.from({ length: 20 }, () => ({ a: r.range(0, TAU), sp: r.range(30, 80), d: r.range(0, 0.3) }));
  return (p, t) => {
    const a = env(t, D, 0.02, 0.5);
    p.glow(0, 0, 26, C[3], 0.4 * a * clamp01(1 - t * 1.5));
    for (const sl of list) {
      const lt = t - sl.start;
      if (lt < 0) continue;
      const grow = easeOut(lt / 0.12), fade = clamp01(1 - (lt - 0.15) / 0.5);
      const hx = Math.cos(sl.ang) * sl.len * 0.5, hy = Math.sin(sl.ang) * sl.len * 0.5;
      const pts: number[][] = [];
      for (let k = 0; k <= 12; k++) {
        const u = (k / 12) * grow, bend = Math.sin(u * Math.PI) * sl.bend;
        pts.push([-hx + hx * 2 * u - Math.sin(sl.ang) * bend, -hy + hy * 2 * u + Math.cos(sl.ang) * bend]);
      }
      for (let k = 1; k < pts.length; k++) {
        p.beam(pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], 3, C[3], a * fade);
        p.line(pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], C[7], a * fade);
      }
    }
    for (const s of sparks) {
      const lt = t - s.d;
      if (lt < 0) continue;
      const [x, y] = polar(s.a, (s.sp / 3) * (1 - Math.exp(-lt * 3)));
      p.dot(x, y, lt < 0.3 ? C[6] : C[4], a * clamp01(1 - lt / 0.9));
    }
  };
});

/** Impacto no chão: clarão, rachaduras radiais, duas ondas de choque, poeira e pedras voando. */
const groundSlam = effect("Impacto no chão", 2.4, RAMPS.orange, (C, r, D) => {
  const cracks = Array.from({ length: 7 }, (_, i) => {
    const rr = new Rng(r.int(1, 1e6));
    const ang = (i / 7) * TAU + r.range(-0.2, 0.2);
    const [x1, y1] = polar(ang, r.range(26, 40));
    return bolt(rr, 0, 0, x1, y1, { jag: 0.3, depth: 3 });
  });
  const rocks = Array.from({ length: 10 }, () => ({ a: r.range(0, TAU), sp: r.range(18, 38), s: r.range(1.5, 3) }));
  const DUST: number[] = ["#4f3f2c", "#6e5a40", "#927a58"].map(hex);
  return (p, t) => {
    const a = env(t, D, 0.01, 0.6);
    const crackT = easeOut(t / 0.3);
    for (const path of cracks) {
      const n = Math.max(1, Math.floor(crackT * (path.length - 1)));
      for (let k = 1; k <= n; k++) {
        p.line(path[k - 1][0], path[k - 1][1], path[k][0], path[k][1], t < 0.5 ? C[5] : C[1], a);
      }
    }
    // poeira se espalhando
    const dust = 10 + 34 * easeOut((t - 0.1) / 1.4);
    p.ring(0, 0, dust, 6, DUST[1], (v: number) => a * 0.5 * v * clamp01((D - t) / 1));
    // ondas de choque
    for (const [delay, col] of [[0, C[7]], [0.15, C[5]]] as const) {
      const lt = t - delay;
      if (lt < 0 || lt > 0.8) continue;
      band(p, 0, 0, 6 + 40 * easeOut(lt / 0.6), 1, 2, a * (1 - lt / 0.8), C, () => true, col === C[7]);
    }
    if (t < 0.3) {
      p.circle(0, 0, 10, WHITE, a * (1 - t / 0.3));
      p.glow(0, 0, 28, C[5], 0.8 * a * (1 - t / 0.3));
    }
    for (const s of rocks) {
      const k = easeOut(t / 0.8);
      const [x, y] = polar(s.a, 6 + s.sp * k);
      p.circle(x, y, s.s, (d: number) => (d < 0.5 ? DUST[2] : DUST[0]), a);
    }
  };
});

/** Onda de choque: anéis rápidos, rastros de velocidade e lascas. */
const shockwave = effect("Onda de choque", 1.5, RAMPS.grey, (C, r, D) => {
  const streaks = Array.from({ length: 16 }, () => ({ a: r.range(0, TAU), sp: r.range(70, 110), len: r.range(6, 14), d: r.range(0, 0.15) }));
  const shards = Array.from({ length: 10 }, () => ({ a: r.range(0, TAU), sp: r.range(20, 44) }));
  return (p, t) => {
    const a = env(t, D, 0.02, 0.5);
    for (const [delay, c] of [[0, C[7]], [0.12, C[5]]] as const) {
      const lt = t - delay;
      if (lt < 0) continue;
      const rr = 4 + 40 * easeOut(lt / 0.6);
      p.ring(0, 0, rr, lt < 0.3 ? 2 : 1, c, a * clamp01(1 - lt / 0.8));
      p.glowRing(0, 0, rr, 3, C[4], 0.3 * a * clamp01(1 - lt / 0.8));
    }
    for (const s of streaks) {
      const lt = t - s.d;
      if (lt < 0 || lt > 0.6) continue;
      const d = 8 + s.sp * lt;
      const [x0, y0] = polar(s.a, d), [x1, y1] = polar(s.a, d + s.len);
      p.line(x0, y0, x1, y1, C[6], a * clamp01(1 - lt / 0.6));
    }
    for (const s of shards) {
      const [x, y] = polar(s.a, (s.sp / 2.5) * (1 - Math.exp(-t * 2.5)));
      p.dot(x, y, C[5], a);
      p.dot(x + 1, y, C[3], a);
    }
  };
});

/** Escudo: hexágono de energia, ondas e brasas. */
const shield = effect("Escudo", 2.2, RAMPS.orange, (C, r, D) => {
  const embers = Array.from({ length: 18 }, () => ({ x: r.range(-25, 25), y: r.range(-10, 20), sp: r.range(10, 28), ph: r.range(0, TAU), d: r.range(0, 0.8) }));
  return (p, t) => {
    const a = env(t, D, 0.1, 0.7);
    p.glow(0, 0, 32, C[4], 0.4 * a);
    for (let i = 0; i < 3; i++) {
      const lt = t - i * 0.25;
      if (lt < 0) continue;
      p.ring(0, 0, 8 + 36 * easeOut(lt / 1.1), 1, C[4], a * clamp01(1 - lt / 1.2));
    }
    const hex = ngon(0, 0, 22 * easeOutBack(t / 0.45), 6, -Math.PI / 2);
    p.poly(hex, C[3], 0.35 * a);
    p.polyline([...hex, hex[0]], C[6], a);
    for (const e of embers) {
      const lt = t - e.d;
      if (lt < 0) continue;
      p.dot(e.x + Math.sin(lt * 3 + e.ph) * 2, e.y - lt * e.sp, Math.sin(e.ph + lt * 8) > 0 ? C[6] : C[4], a * clamp01(1 - lt / 1.4));
    }
  };
});

// ===========================================================================
// GRAÇA
// ===========================================================================

function heart(p: Painter, x: number, y: number, c: number, cl: number, a: number) {
  const rows = ["01010", "11111", "01110", "00100"];
  rows.forEach((row, j) => [...row].forEach((ch, i) => ch === "1" && p.dot(x + i - 2, y + j - 2, j === 0 || (j === 1 && i === 1) ? cl : c, a)));
}

/** Corações: explosão de corações e pétalas. */
const hearts = effect("Corações", 2.4, RAMPS.pink, (C, r, D) => {
  const parts = Array.from({ length: 22 }, () => {
    const ang = r.range(0, TAU), sp = r.range(14, 40);
    return { vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, sway: r.range(0, TAU), heart: r.chance(0.6), c: r.int(3, 5) };
  });
  return (p, t) => {
    const a = env(t, D, 0.1, 0.8);
    p.glow(0, 0, 30, C[4], 0.4 * a);
    const k = 1 - Math.exp(-t * 2.2);
    for (const s of parts) {
      const x = s.vx * k + Math.sin(t * 3 + s.sway) * 2, y = s.vy * k - t * 6;
      if (s.heart) heart(p, x, y, C[s.c], C[6], a);
      else {
        p.dot(x, y, C[s.c + 1], a);
        p.dot(x + 1, y, C[s.c], a);
      }
    }
  };
});

// ===========================================================================
// Catálogo e variações por domínio
// ===========================================================================

export const PIXEL_EFFECTS: Record<string, PixelEffectInfo> = Object.fromEntries(
  (
    [
      ["holy-pillar", holyPillar],
      ["sunburst", sunburst],
      ["divine-light", divineLight],
      ["heal-ring", healRing],
      ["bloom", bloom],
      ["vines", vines],
      ["poison", poison],
      ["water", water],
      ["magic-circle", magicCircle],
      ["rune-circle", runeCircle],
      ["lightning", lightning],
      ["fire", fire],
      ["frost", frost],
      ["shadow-tendrils", shadowTendrils],
      ["void", voidHole],
      ["shadows", shadows],
      ["crit-hit", critHit],
      ["slashes", slashes],
      ["ground-slam", groundSlam],
      ["shockwave", shockwave],
      ["shield", shield],
      ["hearts", hearts],
    ] as const
  ).map(([id, module]) => [id, { id, name: module.meta.name, module }]),
);

/** Uma opção de animação para um domínio: o efeito e (opcional) a rampa de cores padrão. */
export interface DomainVariant {
  effect: string;
  palette?: string[];
}

/** Variações oferecidas por domínio (a primeira é a padrão). "classic" = efeito suave, fora da pixel art. */
export const DOMAIN_VARIANTS: Record<DomainId, DomainVariant[]> = {
  esplendor: [{ effect: "holy-pillar" }, { effect: "sunburst" }, { effect: "divine-light" }, { effect: "heal-ring", palette: RAMPS.gold }],
  sabedoria: [{ effect: "bloom" }, { effect: "vines" }, { effect: "poison" }, { effect: "water" }],
  arcano: [{ effect: "magic-circle" }, { effect: "lightning", palette: RAMPS.arcane }, { effect: "fire" }, { effect: "frost" }],
  codice: [{ effect: "rune-circle", palette: RAMPS.blue }, { effect: "frost" }, { effect: "lightning" }, { effect: "fire" }],
  graca: [{ effect: "heal-ring", palette: RAMPS.pink }, { effect: "hearts" }, { effect: "bloom", palette: RAMPS.pink }, { effect: "water" }],
  lamina: [{ effect: "crit-hit" }, { effect: "slashes" }, { effect: "fire" }, { effect: "lightning" }],
  "meia-noite": [{ effect: "shadow-tendrils" }, { effect: "void" }, { effect: "shadows" }, { effect: "poison" }],
  falange: [{ effect: "ground-slam", palette: RAMPS.grey }, { effect: "shockwave" }, { effect: "crit-hit", palette: RAMPS.grey }],
  valor: [{ effect: "sunburst", palette: RAMPS.orange }, { effect: "shield" }, { effect: "ground-slam" }, { effect: "fire" }],
  pavor: [
    { effect: "shadow-tendrils", palette: RAMPS.dread },
    { effect: "void", palette: RAMPS.dread },
    { effect: "shadows", palette: RAMPS.dread },
    { effect: "fire", palette: RAMPS.dread },
  ],
};

/** Id de variação salvo nas preferências: "<efeito>" (a cor padrão vem da lista do domínio). */
export function variantFor(domain: DomainId, effectId: string | undefined): DomainVariant {
  const list = DOMAIN_VARIANTS[domain];
  return list.find((v) => v.effect === effectId) ?? list[0];
}
