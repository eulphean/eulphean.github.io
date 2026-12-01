import { useLayoutEffect, useRef, type ReactNode } from "react";

const CARD_WIDTH = 380;

export function CardGrid({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const measure = () => {
      const tile = grid.firstElementChild as HTMLElement | null;
      if (!tile) return;
      const zoom = Math.min(1, tile.offsetWidth / CARD_WIDTH);
      grid.style.setProperty("--z", zoom.toFixed(3));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`wk-grid ${className}`.trim()}>
      {children}
    </div>
  );
}

export function CardTile({ children, delay }: { children: ReactNode; delay?: string }) {
  return (
    <article className="wk-tile" style={delay ? { animationDelay: delay } : undefined}>
      {children}
    </article>
  );
}
