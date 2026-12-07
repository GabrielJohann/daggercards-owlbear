import type { DomainId } from "../shared/types";

/**
 * Efeitos visuais por domínio, desenhados em Canvas 2D (sem dependências).
 *
 * Cada efeito é desenhado em coordenadas LOCAIS: centro em (0, 0) e raio nominal
 * NOMINAL_RADIUS. Quem desenha (camada de efeitos ou prévia) aplica translate/scale
 * para posicionar o efeito no ponto do mapa e no tamanho certo para o zoom atual.
 *
 * O efeito é função do tempo `t` (segundos): basta chamar draw(ctx, t) a cada quadro.
 */
export const NOMINAL_RADIUS = 130;

export interface Effect {
  duration: number;
  draw(ctx: CanvasRenderingContext2D, t: number): void;
}

/** Cores do efeito: principal, clara (brilhos) e escura (contornos/sombras). */
export interface Palette {
  main: string;
  light: string;
  deep: string;
}

export const DOMAIN_PALETTES: Record<DomainId, Palette> = {
  arcano: { main: "#9b5cf0", light: "#d2b6ff", deep: "#5b2d8a" },
  codice: { main: "#4f8ef7", light: "#cfe0ff", deep: "#2c5aa0" },
  esplendor: { main: "#ffd86b", light: "#fff3c4", deep: "#d4a62a" },
  falange: { main: "#b9bec9", light: "#f2f3f7", deep: "#7d828c" },
  graca: { main: "#ff5fa8", light: "#ffc1de", deep: "#c2387f" },
  lamina: { main: "#e0303a", light: "#ffd0c8", deep: "#8e1a20" },
  "meia-noite": { main: "#9d6bff", light: "#d9c4ff", deep: "#2a1747" },
  sabedoria: { main: "#4cc35a", light: "#a6eda0", deep: "#2f7a3c" },
  valor: { main: "#ff8a2a", light: "#ffd29a", deep: "#c0561a" },
  pavor: { main: "#d0377e", light: "#f5b0d0", deep: "#3a0a2a" },
};

// ---------------------------------------------------------------------------
// Cores
// ---------------------------------------------------------------------------

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(hex: string, target: [number, number, number], amount: number) {
  const [r, g, b] = hexToRgb(hex);
  const m = (a: number, t: number) => Math.round(a + (t - a) * amount);
  return `#${[m(r, target[0]), m(g, target[1]), m(b, target[2])].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** Cor com transparência a partir de #rrggbb. */
export function rgba(hex: string, alpha: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Paleta do domínio, ou derivada da cor escolhida pelo jogador. */
export function paletteFor(domain: DomainId, custom?: string | null): Palette {
  if (!custom) return DOMAIN_PALETTES[domain];
  return { main: custom, light: mix(custom, [255, 255, 255], 0.55), deep: mix(custom, [0, 0, 0], 0.45) };
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

type Recipe = (p: Palette) => Effect;

const TAU = Math.PI * 2;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const easeOutBack = (v: number) => {
  const c = 1.7;
  const p = clamp01(v) - 1;
  return 1 + (c + 1) * p * p * p + c * p * p;
};
/** Entra em `fadeIn` s e some nos últimos `fadeOut` s. */
const envelope = (t: number, dur: number, fadeIn = 0.2, fadeOut = 0.6) =>
  Math.min(clamp01(t / fadeIn), clamp01((dur - t) / fadeOut));

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, alpha: number) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const rr = i % 2 === 0 ? r : r * 0.3;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
}

// ---------------------------------------------------------------------------
// Esplendor — luz divina: feixe vindo de cima, halo, raios girando e brilhos subindo.
// ---------------------------------------------------------------------------
const esplendor: Recipe = (p) => {
  const duration = 2.4;
  const BEAM = 420;
  const sparks = Array.from({ length: 34 }, () => ({
    dx: rand(-70, 70),
    speed: rand(40, 120),
    size: rand(2, 5),
    phase: rand(0, TAU),
    delay: rand(0, 0.9),
  }));
  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.25, 0.8);
      ctx.globalCompositeOperation = "lighter";

      // Feixe de luz descendo até o ponto (some suavemente no alto)
      const w = (45 + 25 * Math.sin(t * 6)) * easeOut(t / 0.3);
      const across = ctx.createLinearGradient(-w, 0, w, 0);
      across.addColorStop(0, rgba(p.main, 0));
      across.addColorStop(0.5, rgba(p.light, 0.9));
      across.addColorStop(1, rgba(p.main, 0));
      ctx.fillStyle = across;
      const SEGMENTS = 10;
      for (let i = 0; i < SEGMENTS; i++) {
        // faixas cada vez mais fortes perto do ponto
        ctx.globalAlpha = a * 0.55 * ((i + 1) / SEGMENTS);
        ctx.fillRect(-w, -BEAM + (BEAM / SEGMENTS) * i, w * 2, BEAM / SEGMENTS + 0.5);
      }

      // Raios girando
      ctx.save();
      ctx.rotate(t * 0.6);
      for (let i = 0; i < 12; i++) {
        const len = (120 + 30 * Math.sin(t * 4 + i)) * easeOut(t / 0.4);
        ctx.rotate(TAU / 12);
        const g = ctx.createLinearGradient(0, 0, len, 0);
        g.addColorStop(0, rgba(p.light, 0.8));
        g.addColorStop(1, rgba(p.light, 0));
        ctx.globalAlpha = a * 0.6;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(len, 0);
        ctx.lineTo(0, 6);
        ctx.fill();
      }
      ctx.restore();

      glow(ctx, 0, 0, 130, rgba(p.main, 0.95), a);
      glow(ctx, 0, 0, 40, rgba(p.light, 1), a);

      // Brilhos subindo
      ctx.fillStyle = p.light;
      for (const s of sparks) {
        const lt = t - s.delay;
        if (lt < 0) continue;
        ctx.globalAlpha = a * (0.5 + 0.5 * Math.sin(lt * 10 + s.phase));
        star(ctx, s.dx + Math.sin(lt * 2 + s.phase) * 8, -lt * s.speed, s.size);
      }
    },
  };
};

// ---------------------------------------------------------------------------
// Sabedoria — vinhas crescendo a partir do ponto, com folhas.
// ---------------------------------------------------------------------------
const sabedoria: Recipe = (p) => {
  const duration = 2.6;
  const vines = Array.from({ length: 9 }, (_, i) => {
    const angle = (i / 9) * TAU + rand(-0.25, 0.25);
    const len = rand(110, 175);
    const wiggle = rand(10, 22);
    const freq = rand(2, 3.5);
    const steps = 40;
    const pts = Array.from({ length: steps + 1 }, (_, k) => {
      const d = (k / steps) * len;
      const off = Math.sin((k / steps) * freq * Math.PI) * wiggle * (k / steps);
      return { x: Math.cos(angle) * d - Math.sin(angle) * off, y: Math.sin(angle) * d + Math.cos(angle) * off };
    });
    const leaves = [0.3, 0.5, 0.7, 0.9].map((at) => ({ at, side: Math.random() < 0.5 ? -1 : 1 }));
    return { pts, leaves, angle, delay: rand(0, 0.25) };
  });

  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.1, 0.7);
      ctx.globalCompositeOperation = "source-over";
      glow(ctx, 0, 0, 90, rgba(p.main, 0.5), a);

      for (const v of vines) {
        const g = easeOut((t - v.delay) / 1.1);
        const n = Math.floor(g * (v.pts.length - 1));
        if (n < 1) continue;
        ctx.globalAlpha = a;
        ctx.lineCap = "round";
        for (let k = 1; k <= n; k++) {
          const p0 = v.pts[k - 1];
          const p1 = v.pts[k];
          ctx.strokeStyle = k % 2 ? p.deep : p.main;
          ctx.lineWidth = Math.max(1, 7 - (k / v.pts.length) * 6);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        for (const leaf of v.leaves) {
          if (g < leaf.at) continue;
          const pt = v.pts[Math.floor(leaf.at * (v.pts.length - 1))];
          const grow = easeOut((g - leaf.at) * 4);
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(v.angle + leaf.side * 0.9);
          ctx.fillStyle = p.light;
          ctx.beginPath();
          ctx.ellipse(8 * grow, 0, 9 * grow, 4 * grow, 0, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
      }
    },
  };
};

// ---------------------------------------------------------------------------
// Arcano — círculo mágico girando com hexagrama e faíscas.
// ---------------------------------------------------------------------------
const arcano: Recipe = (p) => {
  const duration = 2.3;
  const sparks = Array.from({ length: 26 }, () => ({
    r: rand(60, 140),
    a0: rand(0, TAU),
    sp: rand(1, 3) * (Math.random() < 0.5 ? -1 : 1),
    size: rand(1.5, 3.5),
  }));
  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.2, 0.7);
      const r = 110 * easeOutBack(t / 0.5);
      ctx.globalCompositeOperation = "lighter";
      glow(ctx, 0, 0, r * 1.4, rgba(p.main, 0.55), a);

      ctx.save();
      ctx.strokeStyle = p.light;
      ctx.shadowColor = p.main;
      ctx.shadowBlur = 14;
      ctx.globalAlpha = a;

      ctx.save();
      ctx.rotate(t * 0.8);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.stroke();
      for (let i = 0; i < 24; i++) {
        ctx.rotate(TAU / 24);
        ctx.beginPath();
        ctx.moveTo(r * 0.88, 0);
        ctx.lineTo(r * (i % 3 === 0 ? 0.76 : 0.83), 0);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.rotate(-t * 1.2);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.68, 0, TAU);
      ctx.stroke();
      for (const off of [0, Math.PI / 3]) {
        ctx.beginPath();
        for (let i = 0; i <= 3; i++) {
          const ang = off + (i / 3) * TAU - Math.PI / 2;
          ctx.lineTo(Math.cos(ang) * r * 0.66, Math.sin(ang) * r * 0.66);
        }
        ctx.stroke();
      }
      ctx.restore();
      ctx.restore();

      ctx.fillStyle = p.light;
      for (const s of sparks) {
        const ang = s.a0 + t * s.sp;
        const rr = s.r * easeOut(t / 0.6);
        ctx.globalAlpha = a * 0.9;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * rr, Math.sin(ang) * rr, s.size, 0, TAU);
        ctx.fill();
      }
    },
  };
};

// ---------------------------------------------------------------------------
// Códice — runas saindo em espiral, como páginas de um grimório.
// ---------------------------------------------------------------------------
const GLYPHS = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";
const codice: Recipe = (p) => {
  const duration = 2.4;
  const glyphs = Array.from({ length: 22 }, (_, i) => ({
    ch: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
    a0: (i / 22) * TAU,
    ring: i % 2,
    size: rand(16, 26),
  }));
  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.2, 0.8);
      ctx.globalCompositeOperation = "lighter";
      glow(ctx, 0, 0, 120, rgba(p.main, 0.5), a);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = p.main;
      ctx.shadowBlur = 12;
      for (const g of glyphs) {
        const r = (g.ring ? 120 : 70) * easeOut(t / 0.9);
        const ang = g.a0 + t * (g.ring ? 0.7 : -1.1);
        ctx.globalAlpha = a;
        ctx.fillStyle = g.ring ? p.light : "#ffffff";
        ctx.font = `600 ${g.size}px serif`;
        ctx.fillText(g.ch, Math.cos(ang) * r, Math.sin(ang) * r - t * 12);
      }
      ctx.shadowBlur = 0;

      ctx.strokeStyle = p.main;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = a * 0.7;
      ctx.beginPath();
      ctx.arc(0, 0, 95 * easeOut(t / 0.7), 0, TAU);
      ctx.stroke();
    },
  };
};

// ---------------------------------------------------------------------------
// Graça — explosão de corações/pétalas que flutuam.
// ---------------------------------------------------------------------------
function heart(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.35);
  ctx.bezierCurveTo(x - r, y - r * 0.4, x - r * 0.4, y - r, x, y - r * 0.35);
  ctx.bezierCurveTo(x + r * 0.4, y - r, x + r, y - r * 0.4, x, y + r * 0.35);
  ctx.fill();
}
const graca: Recipe = (p) => {
  const duration = 2.4;
  const colors = [p.light, p.main, p.deep, p.main];
  const parts = Array.from({ length: 30 }, () => {
    const ang = rand(0, TAU);
    const sp = rand(60, 170);
    return {
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp,
      size: rand(5, 11),
      sway: rand(0, TAU),
      color: colors[Math.floor(rand(0, colors.length))],
      isHeart: Math.random() < 0.6,
    };
  });
  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.1, 0.8);
      ctx.globalCompositeOperation = "lighter";
      glow(ctx, 0, 0, 110, rgba(p.main, 0.5), a);
      ctx.globalCompositeOperation = "source-over";
      const k = 1 - Math.exp(-t * 2.2);
      for (const s of parts) {
        const px = (s.vx / 2.2) * k + Math.sin(t * 3 + s.sway) * 10;
        const py = (s.vy / 2.2) * k - t * 30;
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        if (s.isHeart) heart(ctx, px, py, s.size);
        else {
          ctx.beginPath();
          ctx.ellipse(px, py, s.size * 0.9, s.size * 0.45, t * 2 + s.sway, 0, TAU);
          ctx.fill();
        }
      }
    },
  };
};

// ---------------------------------------------------------------------------
// Lâmina — três cortes rápidos com faíscas.
// ---------------------------------------------------------------------------
const lamina: Recipe = (p) => {
  const duration = 1.5;
  const slashes = [-35, 25, 75].map((deg, i) => ({
    ang: (deg * Math.PI) / 180,
    start: i * 0.11,
    len: rand(200, 240),
    bend: rand(18, 30) * (i % 2 ? 1 : -1),
  }));
  const sparks = Array.from({ length: 28 }, () => ({
    ang: rand(0, TAU),
    sp: rand(120, 320),
    size: rand(1.5, 3),
    delay: rand(0, 0.3),
    color: Math.random() < 0.5 ? p.light : p.main,
  }));
  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.02, 0.5);
      ctx.globalCompositeOperation = "lighter";
      glow(ctx, 0, 0, 90, rgba(p.main, 0.5), a * clamp01(1 - t * 1.5));

      for (const sl of slashes) {
        const lt = t - sl.start;
        if (lt < 0) continue;
        const grow = easeOut(lt / 0.12);
        const fade = clamp01(1 - (lt - 0.15) / 0.5);
        const hx = Math.cos(sl.ang) * sl.len * 0.5;
        const hy = Math.sin(sl.ang) * sl.len * 0.5;
        const ex = -hx + hx * 2 * grow;
        const ey = -hy + hy * 2 * grow;
        const cx = (-hx + ex) / 2 - Math.sin(sl.ang) * sl.bend;
        const cy = (-hy + ey) / 2 + Math.cos(sl.ang) * sl.bend;
        for (const [width, color] of [
          [10, rgba(p.main, 0.85)],
          [3, rgba(p.light, 1)],
        ] as const) {
          ctx.globalAlpha = a * fade;
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-hx, -hy);
          ctx.quadraticCurveTo(cx, cy, ex, ey);
          ctx.stroke();
        }
      }

      for (const s of sparks) {
        const lt = t - s.delay;
        if (lt < 0) continue;
        const d = (s.sp / 3) * (1 - Math.exp(-lt * 3));
        ctx.globalAlpha = a * clamp01(1 - lt / 0.9);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(Math.cos(s.ang) * d, Math.sin(s.ang) * d, s.size, 0, TAU);
        ctx.fill();
      }
    },
  };
};

// ---------------------------------------------------------------------------
// Meia-Noite — fumaça sombria se espalhando e brilhos convergindo.
// ---------------------------------------------------------------------------
const meiaNoite: Recipe = (p) => {
  const duration = 2.6;
  const puffs = Array.from({ length: 16 }, () => ({
    ang: rand(0, TAU),
    dist: rand(20, 90),
    r: rand(40, 75),
    spin: rand(-0.6, 0.6),
  }));
  const motes = Array.from({ length: 30 }, () => ({
    ang: rand(0, TAU),
    r0: rand(120, 190),
    sp: rand(1.5, 3),
    size: rand(1.5, 3),
    delay: rand(0, 0.6),
  }));
  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.3, 0.9);
      ctx.globalCompositeOperation = "source-over";
      const smoke = rgba(p.deep, 0.6);
      for (const s of puffs) {
        const grow = easeOut(t / 1.2);
        const ang = s.ang + t * s.spin;
        const px = Math.cos(ang) * s.dist * grow;
        const py = Math.sin(ang) * s.dist * grow;
        const rr = s.r * (0.6 + grow * 0.6);
        const g = ctx.createRadialGradient(px, py, 0, px, py, rr);
        g.addColorStop(0, smoke);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = a;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, rr, 0, TAU);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = p.main;
      for (const m of motes) {
        const lt = t - m.delay;
        if (lt < 0) continue;
        const r = m.r0 * (1 - easeOut(lt / 1.6));
        const ang = m.ang + lt * m.sp;
        ctx.globalAlpha = a * 0.9;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * r, Math.sin(ang) * r, m.size, 0, TAU);
        ctx.fill();
      }
      glow(ctx, 0, 0, 35, rgba(p.light, 0.8), a * clamp01((t - 1.2) / 0.4));
    },
  };
};

// ---------------------------------------------------------------------------
// Falange — onda de choque rápida e rastros de velocidade.
// ---------------------------------------------------------------------------
const falange: Recipe = (p) => {
  const duration = 1.5;
  const streaks = Array.from({ length: 22 }, () => ({
    ang: rand(0, TAU),
    sp: rand(260, 420),
    len: rand(25, 55),
    delay: rand(0, 0.15),
  }));
  const shards = Array.from({ length: 14 }, () => ({
    ang: rand(0, TAU),
    sp: rand(80, 180),
    rot: rand(-8, 8),
    size: rand(4, 8),
  }));
  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.02, 0.5);
      ctx.globalCompositeOperation = "lighter";
      for (const [delay, color] of [
        [0, rgba(p.light, 0.95)],
        [0.12, rgba(p.main, 0.8)],
      ] as const) {
        const lt = t - delay;
        if (lt < 0) continue;
        const r = 20 + 170 * easeOut(lt / 0.6);
        ctx.globalAlpha = a * clamp01(1 - lt / 0.8);
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(1, 8 * (1 - lt / 0.8));
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.stroke();
      }
      ctx.lineCap = "round";
      for (const st of streaks) {
        const lt = t - st.delay;
        if (lt < 0 || lt > 0.7) continue;
        const d = 30 + st.sp * lt;
        ctx.globalAlpha = a * clamp01(1 - lt / 0.7);
        ctx.strokeStyle = p.light;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(st.ang) * d, Math.sin(st.ang) * d);
        ctx.lineTo(Math.cos(st.ang) * (d + st.len), Math.sin(st.ang) * (d + st.len));
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = p.light;
      for (const sh of shards) {
        const d = (sh.sp / 2.5) * (1 - Math.exp(-t * 2.5));
        ctx.save();
        ctx.translate(Math.cos(sh.ang) * d, Math.sin(sh.ang) * d);
        ctx.rotate(t * sh.rot);
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.moveTo(0, -sh.size);
        ctx.lineTo(sh.size * 0.5, sh.size * 0.6);
        ctx.lineTo(-sh.size * 0.5, sh.size * 0.6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    },
  };
};

// ---------------------------------------------------------------------------
// Valor — escudo hexagonal, ondas e brasas subindo.
// ---------------------------------------------------------------------------
const valor: Recipe = (p) => {
  const duration = 2.2;
  const embers = Array.from({ length: 28 }, () => ({
    dx: rand(-90, 90),
    dy: rand(-20, 30),
    sp: rand(40, 110),
    size: rand(1.5, 3.5),
    phase: rand(0, TAU),
    delay: rand(0, 0.8),
  }));
  return {
    duration,
    draw(ctx, t) {
      const a = envelope(t, duration, 0.1, 0.7);
      ctx.globalCompositeOperation = "lighter";
      glow(ctx, 0, 0, 120, rgba(p.main, 0.5), a);

      for (let i = 0; i < 3; i++) {
        const lt = t - i * 0.25;
        if (lt < 0) continue;
        const r = 30 + 150 * easeOut(lt / 1.1);
        ctx.globalAlpha = a * clamp01(1 - lt / 1.2);
        ctx.strokeStyle = p.main;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.stroke();
      }

      const sr = 70 * easeOutBack(t / 0.45);
      ctx.save();
      ctx.shadowColor = p.main;
      ctx.shadowBlur = 16;
      ctx.globalAlpha = a;
      ctx.strokeStyle = p.light;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const ang = (i / 6) * TAU - Math.PI / 2;
        ctx.lineTo(Math.cos(ang) * sr, Math.sin(ang) * sr);
      }
      ctx.stroke();
      ctx.globalAlpha = a * 0.18;
      ctx.fillStyle = p.main;
      ctx.fill();
      ctx.restore();

      for (const e of embers) {
        const lt = t - e.delay;
        if (lt < 0) continue;
        ctx.globalAlpha = a * clamp01(1 - lt / 1.4);
        ctx.fillStyle = Math.sin(e.phase + lt * 8) > 0 ? p.light : p.main;
        ctx.beginPath();
        ctx.arc(e.dx + Math.sin(lt * 3 + e.phase) * 6, e.dy - lt * e.sp, e.size, 0, TAU);
        ctx.fill();
      }
    },
  };
};

const RECIPES: Record<DomainId, Recipe> = {
  arcano,
  codice,
  esplendor,
  falange,
  graca,
  lamina,
  "meia-noite": meiaNoite,
  // Pavor: a mesma névoa sombria da Meia-Noite, nas cores do domínio.
  pavor: meiaNoite,
  sabedoria,
  valor,
};

/** Cria o efeito do domínio (cor do domínio, ou a cor personalizada do jogador). */
export function createEffect(domain: DomainId, color?: string | null): Effect {
  return RECIPES[domain](paletteFor(domain, color));
}

/** Desenha o efeito centrado em (x, y) da tela com raio `radiusPx`. */
export function drawEffectAt(
  ctx: CanvasRenderingContext2D,
  fx: Effect,
  t: number,
  x: number,
  y: number,
  radiusPx: number,
) {
  const k = radiusPx / NOMINAL_RADIUS;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  fx.draw(ctx, t);
  ctx.restore();
}
