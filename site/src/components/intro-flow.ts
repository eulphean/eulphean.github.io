import { introOutline } from "./intro-outline";

type Maps = {
  nx: Float32Array;
  ny: Float32Array;
  ma: Uint8Array;
};

const MW = 480;
const MH = 137;

export function startIntroFlow(
  canvas: HTMLCanvasElement,
  mirror: HTMLCanvasElement | null,
  mouse: { current: { x: number; y: number } | null },
  isDark: () => boolean,
  texture: HTMLImageElement,
  mapsImage: HTMLImageElement,
) {
  let raf = 0;
  let stopped = false;
  const maps = decodeMaps(mapsImage);

  const go = () => {
    const ctx = canvas.getContext("2d");
    if (!ctx || stopped) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state: {
      tr?: HTMLCanvasElement;
      tl?: HTMLCanvasElement;
      tctx?: CanvasRenderingContext2D;
      lctx?: CanvasRenderingContext2D;
      N?: number;
      pp?: Float32Array;
      P?: Uint8Array;
      gk?: boolean;
    } = {};
    let last = 0;
    const rnd = (a: number, b: number) => {
      const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    const step = () => {
      if (stopped) return;
      const now = Date.now();
      if (!reduce && now - last < 33) {
        raf = requestAnimationFrame(step);
        return;
      }
      last = now;
      const width = canvas.offsetWidth || 1440;
      const height = canvas.offsetHeight || 900;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        if (mirror) {
          mirror.width = width;
          mirror.height = height;
        }
      }
      const W = canvas.width;
      const H = canvas.height;
      const t = now / 1000;
      const dark = isDark();
      const ink = dark ? [203, 201, 222] : [22, 32, 58];
      const artW = Math.min(1280, W * 0.92);
      const scale = artW / MW;
      const artH = MH * scale;
      const ox = (W - artW) / 2;
      const oy = H / 2 - artH * 0.55;
      const pointer = mouse.current;
      const rect = canvas.getBoundingClientRect();
      const m = pointer
        ? {
            x: (pointer.x - rect.left) * (W / (rect.width || 1)),
            y: (pointer.y - rect.top) * (H / (rect.height || 1)),
          }
        : null;
      const inMask = (x: number, y: number) => {
        const i = ((x - ox) / scale) | 0;
        const j = ((y - oy) / scale) | 0;
        return i >= 0 && j >= 0 && i < MW && j < MH ? maps.ma[j * MW + i] : 0;
      };

      if (!state.tr || state.tr.width !== W || state.tr.height !== H) {
        state.tr = document.createElement("canvas");
        state.tr.width = W;
        state.tr.height = H;
        state.tctx = state.tr.getContext("2d")!;
        state.tl = document.createElement("canvas");
        state.tl.width = W;
        state.tl.height = H;
        state.lctx = state.tl.getContext("2d")!;
        const count = Math.round((W * H) / 190);
        state.N = count;
        state.pp = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          state.pp[i * 3] = rnd(i, 1) * W;
          state.pp[i * 3 + 1] = rnd(i, 2) * H;
          state.pp[i * 3 + 2] = rnd(i, 3);
        }
        if (!state.P) {
          const perm = new Uint8Array(512);
          for (let i = 0; i < 256; i++) perm[i] = i;
          for (let i = 255; i > 0; i--) {
            const r = Math.floor(rnd(i, 7) * (i + 1));
            const tmp = perm[i];
            perm[i] = perm[r];
            perm[r] = tmp;
          }
          for (let i = 0; i < 256; i++) perm[i + 256] = perm[i];
          state.P = perm;
        }
      }

      const perm = state.P!;
      const count = state.N!;
      const pp = state.pp!;
      const trails = state.tctx!;
      const lights = state.lctx!;
      const noise = (x: number, y: number) => {
        const xi = Math.floor(x);
        const yi = Math.floor(y);
        const xf = x - xi;
        const yf = y - yi;
        const X = xi & 255;
        const Y = yi & 255;
        const u = xf * xf * (3 - 2 * xf);
        const v = yf * yf * (3 - 2 * yf);
        const a = perm[perm[X] + Y] / 255;
        const b = perm[perm[X + 1] + Y] / 255;
        const c = perm[perm[X] + Y + 1] / 255;
        const d = perm[perm[X + 1] + Y + 1] / 255;
        return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
      };
      for (const layer of [trails, lights]) {
        layer.globalCompositeOperation = "destination-out";
        layer.fillStyle = "rgba(0,0,0,0.16)";
        layer.fillRect(0, 0, W, H);
        layer.globalCompositeOperation = "source-over";
      }
      const dim = `rgba(${ink.join(",")},${((dark ? 0.2 : 0.16) * 0.5).toFixed(3)})`;
      const pDim = new Path2D();
      const pLitA = new Path2D();
      const pLitB = new Path2D();
      const sc = 0.0022;
      const tz = t * 0.04;
      for (let i = 0; i < count; i++) {
        const o = i * 3;
        let x = pp[o];
        let y = pp[o + 1];
        const seed = pp[o + 2];
        const psi = (X: number, Y: number) =>
          noise(X * sc + tz, Y * sc - tz * 0.6) + noise(X * sc * 2.3 + 5.1, Y * sc * 2.3 + tz) * 0.35;
        const e = 2;
        const k = 260 * (0.6 + seed * 0.6);
        let vx = ((psi(x, y + e) - psi(x, y - e)) / (2 * e)) * k + 0.15;
        let vy = -((psi(x + e, y) - psi(x - e, y)) / (2 * e)) * k;
        if (m) {
          const dx = x - m.x;
          const dy = y - m.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 32400) {
            const d = Math.sqrt(d2) || 1;
            const f = 1 - d / 180;
            vx += ((-dy / d) * 2.4 + (dx / d) * 0.6) * f * f;
            vy += ((dx / d) * 2.4 + (dy / d) * 0.6) * f * f;
          }
        }
        x += vx;
        y += vy;
        if (x < -2) x += W + 4;
        else if (x > W + 2) x -= W + 4;
        if (y < -2) y += H + 4;
        else if (y > H + 2) y -= H + 4;
        if (rnd(i, t * 7.3) < 0.004) {
          x = rnd(i, t * 3.1) * W;
          y = rnd(t * 5.7, i) * H;
        }
        pp[o] = x;
        pp[o + 1] = y;
        if (inMask(x, y) > 120) (seed > 0.82 ? pLitB : pLitA).rect(x, y, 1.6, 1.6);
        else if (seed < 0.75) pDim.rect(x, y, 1.1, 1.1);
      }
      trails.fillStyle = dim;
      trails.fill(pDim);
      lights.fillStyle = "rgba(255,246,222,0.95)";
      lights.fill(pLitA);
      lights.fillStyle = "rgba(255,255,255,1)";
      lights.fill(pLitB);

      ctx.clearRect(0, 0, W, H);
      if (texture.complete && texture.naturalWidth) {
        ctx.save();
        ctx.globalAlpha = dark ? 0.82 : 1;
        ctx.shadowColor = dark ? "rgba(0,0,0,0.55)" : "rgba(70,46,12,0.28)";
        ctx.shadowBlur = Math.round(artW * 0.018);
        ctx.shadowOffsetY = Math.round(artW * 0.012);
        ctx.filter = "brightness(0.9)";
        ctx.drawImage(texture, ox, oy, artW, artH);
        ctx.restore();
      }
      ctx.drawImage(state.tr, 0, 0);
      ctx.save();
      ctx.filter = "blur(5px)";
      ctx.globalAlpha = 0.9;
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(state.tl!, 0, 0);
      ctx.restore();
      ctx.drawImage(state.tl!, 0, 0);

      const path = new Path2D();
      for (const ring of introOutline) {
        path.moveTo(ox + ring[0][0] * artW, oy + ring[0][1] * artH);
        for (let q = 1; q < ring.length; q++) path.lineTo(ox + ring[q][0] * artW, oy + ring[q][1] * artH);
        path.closePath();
      }
      const neon = dark ? "255,190,80" : "236,150,30";
      ctx.save();
      ctx.lineJoin = "round";
      ctx.shadowColor = `rgba(${neon},${dark ? 0.9 : 0.75})`;
      ctx.shadowBlur = dark ? 12 : 9;
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = `rgba(${neon},${dark ? 0.95 : 0.9})`;
      ctx.stroke(path);
      ctx.shadowBlur = 0;
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = dark ? "rgba(255,244,220,0.9)" : "rgba(255,236,200,0.9)";
      ctx.stroke(path);
      ctx.restore();

      if (mirror) {
        const copy = mirror.getContext("2d");
        if (copy) {
          copy.clearRect(0, 0, mirror.width, mirror.height);
          copy.drawImage(canvas, 0, 0);
        }
      }
      raf = reduce ? 0 : requestAnimationFrame(step);
    };
    if (reduce) step();
    else raf = requestAnimationFrame(step);
  };

  go();
  return () => {
    stopped = true;
    if (raf) cancelAnimationFrame(raf);
  };
}

function decodeMaps(image: HTMLImageElement): Maps {
  const canvas = document.createElement("canvas");
  canvas.width = MW * 3;
  canvas.height = MH;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(image, 0, 0);
  const data = ctx.getImageData(0, 0, MW * 3, MH).data;
  const n = MW * MH;
  const nx = new Float32Array(n);
  const ny = new Float32Array(n);
  const ma = new Uint8Array(n);
  for (let j = 0; j < MH; j++) {
    for (let i = 0; i < MW; i++) {
      const k = j * MW + i;
      const row = j * MW * 3;
      const normal = (row + i) * 4;
      const mask = (row + MW + i) * 4;
      nx[k] = (data[normal] - 128) / 127;
      ny[k] = (data[normal + 1] - 128) / 127;
      ma[k] = data[mask];
    }
  }
  return { nx, ny, ma };
}
