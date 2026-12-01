import { useEffect } from "react";

/** Full-screen viewer for work-page assets (Work 10a). Binds to [data-lb] buttons. */
export function WorkLightbox() {
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>("[data-lb]")];
    if (!items.length) return;

    const lb = document.getElementById("lb");
    const stage = document.getElementById("lb-stage");
    const cap = document.getElementById("lb-cap");
    const num = document.getElementById("lb-n");
    const closeBtn = document.getElementById("lb-x");
    const prevBtn = document.getElementById("lb-prev");
    const nextBtn = document.getElementById("lb-next");
    if (!lb || !stage || !cap || !num || !closeBtn || !prevBtn || !nextBtn) return;

    let cur = -1;
    let opener: HTMLElement | null = null;
    const pad = (n: number) => String(n).padStart(2, "0");

    function show(i: number) {
      cur = (i + items.length) % items.length;
      const el = items[cur];
      const vid = el.dataset.vimeo;
      stage!.innerHTML = "";
      if (vid) {
        const frame = document.createElement("div");
        frame.className = "vframe";
        frame.innerHTML = `<iframe src="https://player.vimeo.com/video/${vid}?autoplay=1&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${el.dataset.cap ?? ""}"></iframe>`;
        stage!.appendChild(frame);
      } else {
        const img = new Image();
        img.src = el.dataset.src ?? "";
        img.alt = el.querySelector("img")?.alt ?? "";
        stage!.appendChild(img);
      }
      cap!.textContent = el.dataset.cap ?? "";
      num!.textContent = `${pad(cur + 1)} / ${pad(items.length)}`;
    }

    function open(i: number) {
      opener = items[i];
      lb!.hidden = false;
      document.body.style.overflow = "hidden";
      show(i);
      closeBtn!.focus();
    }

    function close() {
      lb!.hidden = true;
      stage!.innerHTML = "";
      document.body.style.overflow = "";
      opener?.focus();
    }

    const onItem = items.map((el, i) => {
      const handler = () => open(i);
      el.addEventListener("click", handler);
      return () => el.removeEventListener("click", handler);
    });

    const onScrim = (event: MouseEvent) => {
      if (event.target === lb) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (lb!.hidden) return;
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") show(cur + 1);
      else if (event.key === "ArrowLeft") show(cur - 1);
      else if (event.key === "Tab") {
        const focusable = [...lb!.querySelectorAll<HTMLElement>("button, iframe")];
        const at = focusable.indexOf(document.activeElement as HTMLElement);
        event.preventDefault();
        focusable[(at + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length]?.focus();
      }
    };

    lb.addEventListener("click", onScrim);
    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => show(cur - 1));
    nextBtn.addEventListener("click", () => show(cur + 1));
    document.addEventListener("keydown", onKey);

    return () => {
      onItem.forEach((off) => off());
      lb.removeEventListener("click", onScrim);
      closeBtn.removeEventListener("click", close);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="wp-lb" id="lb" role="dialog" aria-modal="true" aria-label="Full-screen view" hidden>
      <div className="wp-lb-stage" id="lb-stage" />
      <div className="wp-lb-bar">
        <span id="lb-cap" />
        <span className="wp-lb-n" id="lb-n" />
      </div>
      <button type="button" className="wp-lb-x" id="lb-x" aria-label="Close full screen">
        ✕
      </button>
      <button type="button" className="wp-lb-a l" id="lb-prev" aria-label="Previous">
        ←
      </button>
      <button type="button" className="wp-lb-a r" id="lb-next" aria-label="Next">
        →
      </button>
    </div>
  );
}
