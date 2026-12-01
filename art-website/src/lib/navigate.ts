const KEY = "amay-tx";

type TxWindow = Window & { __amayBusy?: boolean; __amayBoot?: boolean };

/** Storybook Split: white fade, line draw, swap, then the halves part. */
function timings() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduce ? { swap: 320, out: 360, end: 700 } : { swap: 1320, out: 1400, end: 2750 };
}

function pathOf(url: URL) {
  const path = url.pathname.replace(/\/$/, "") || "/";
  return path + url.search;
}

function here() {
  return pathOf(new URL(window.location.href));
}

/** Run the split, then open an internal page. External addresses navigate immediately. */
export function go(href: string) {
  const win = window as TxWindow;
  if (win.__amayBusy) return;
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    window.location.assign(href);
    return;
  }
  if (url.origin !== window.location.origin) {
    window.location.assign(url.href);
    return;
  }
  const next = pathOf(url);
  if (next === here()) {
    if (url.hash) window.location.hash = url.hash;
    return;
  }
  win.__amayBusy = true;
  const started = Date.now();
  document.documentElement.classList.add("is-tx-in");
  window.setTimeout(() => {
    try {
      sessionStorage.setItem(KEY, String(started));
    } catch {
      /* the next page still loads; it just opens without the split */
    }
    window.location.assign(url.pathname + url.search + url.hash);
  }, timings().swap);
}

function playOut(startedAt = Date.now()) {
  const root = document.documentElement;
  const { out, end } = timings();
  if (!Number.isFinite(startedAt) || startedAt <= 0) startedAt = Date.now() - out;
  const elapsed = Date.now() - startedAt;
  if (elapsed >= end) {
    root.classList.remove("is-tx-out", "is-tx-play");
    return;
  }
  // The line has already drawn on the way out. Hold the covered screen until the storybook split time.
  const delay = out - elapsed;
  root.style.setProperty("--tx-out-delay", `${delay}ms`);
  root.classList.add("is-tx-play");
  window.setTimeout(() => {
    root.classList.remove("is-tx-out", "is-tx-play");
    root.style.removeProperty("--tx-out-delay");
  }, end - elapsed);
}

function onClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element | null)?.closest("a");
  if (!link) return;
  if (link.target && link.target !== "_self") return;
  if (link.hasAttribute("download")) return;
  const href = link.getAttribute("href");
  if (!href) return;
  // Protocol handlers must leave the SPA click interceptor. Assign
  // mailto/tel explicitly so a capture-phase listener never swallows them.
  if (/^(mailto:|tel:)/i.test(href)) {
    event.preventDefault();
    window.location.assign(href);
    return;
  }
  if (/^javascript:/i.test(href)) return;
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return;
  }
  if (url.origin !== window.location.origin) return;
  event.preventDefault();
  if (pathOf(url) === here()) {
    if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0 });
    return;
  }
  go(url.pathname + url.search + url.hash);
}

export function boot() {
  const win = window as TxWindow;
  if (win.__amayBoot) return;
  win.__amayBoot = true;
  document.addEventListener("click", onClick, true);
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    document.documentElement.classList.remove("is-tx-in");
    win.__amayBusy = false;
  });
  try {
    const stamp = sessionStorage.getItem(KEY);
    if (stamp) {
      sessionStorage.removeItem(KEY);
      document.documentElement.classList.add("is-tx-out");
      playOut(Number(stamp));
    }
  } catch {
    /* arrival without the flag just shows the page */
  }
}
