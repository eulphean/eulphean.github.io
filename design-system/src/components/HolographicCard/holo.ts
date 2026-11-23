type Tilt = { rx: number; ry: number; x: number; y: number };
type CardState = {
  t: Tilt;
  c: Tilt;
  hover: boolean;
  wf: number;
  p1: number;
  p2: number;
  s1: number;
  s2: number;
  visible: boolean;
};

const cards = new Map<HTMLElement, CardState>();
let frame = 0;
let running = false;

function reduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function tick() {
  frame = 0;
  if (document.hidden || cards.size === 0) {
    running = false;
    return;
  }

  const now = performance.now() / 1000;
  const k = 0.035;
  const calm = reduced();
  let visible = 0;

  cards.forEach((state, el) => {
    if (!state.visible) return;
    visible += 1;
    const c = state.c;
    const t = state.t;
    c.rx += (t.rx - c.rx) * k;
    c.ry += (t.ry - c.ry) * k;
    c.x += (t.x - c.x) * k;
    c.y += (t.y - c.y) * k;
    state.wf += ((state.hover ? 0 : 1) - state.wf) * 0.04;
    const amp = calm ? 0 : 6 * state.wf;
    const wx = Math.sin(now * state.s1 + state.p1) * amp;
    const wy = Math.sin(now * state.s2 + state.p2) * amp;
    const rx = calm ? 0 : c.rx + wx;
    const ry = calm ? 0 : c.ry + wy;
    const pane = el.querySelector<HTMLElement>(".pane");
    if (pane) pane.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
    el.style.setProperty("--x", `${c.x.toFixed(2)}%`);
    el.style.setProperty("--y", `${c.y.toFixed(2)}%`);
    el.style.setProperty("--bg-x", `${c.x.toFixed(2)}%`);
    el.style.setProperty("--bg-y", `${c.y.toFixed(2)}%`);
    el.style.setProperty("--shx", `${(-ry * 1.6).toFixed(1)}px`);
    el.style.setProperty("--shy", `${(30 + rx * 1.6).toFixed(1)}px`);
  });

  if (visible > 0) frame = requestAnimationFrame(tick);
  else running = false;
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) kick();
  });
}

function kick() {
  if (!running && !document.hidden) {
    running = true;
    frame = requestAnimationFrame(tick);
  }
}

function fresh(): CardState {
  return {
    t: { rx: 0, ry: 0, x: 50, y: 50 },
    c: { rx: 0, ry: 0, x: 50, y: 50 },
    hover: false,
    wf: 1,
    p1: Math.random() * 6.28,
    p2: Math.random() * 6.28,
    s1: 0.45 + Math.random() * 0.25,
    s2: 0.35 + Math.random() * 0.25,
    visible: true,
  };
}

export function registerCard(el: HTMLElement) {
  const state = fresh();
  cards.set(el, state);
  const observer = new IntersectionObserver(([entry]) => {
    state.visible = entry?.isIntersecting ?? false;
    if (state.visible) kick();
  });
  observer.observe(el);
  kick();
  return () => {
    observer.disconnect();
    cards.delete(el);
    if (cards.size === 0) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      running = false;
    }
  };
}

export function pointCard(el: HTMLElement, clientX: number, clientY: number) {
  const state = cards.get(el);
  if (!state || reduced()) return;
  const rect = el.getBoundingClientRect();
  const px = (clientX - rect.left) / rect.width;
  const py = (clientY - rect.top) / rect.height;
  state.t = { rx: (py - 0.5) * 50, ry: (0.5 - px) * 50, x: px * 100, y: py * 100 };
  state.hover = true;
  kick();
}

export function releaseCard(el: HTMLElement) {
  const state = cards.get(el);
  if (!state) return;
  state.t = { rx: 0, ry: 0, x: 50, y: 50 };
  state.hover = false;
  kick();
}
