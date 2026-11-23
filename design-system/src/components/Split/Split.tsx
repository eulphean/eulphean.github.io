import { useEffect, useState, type ReactNode } from "react";
import "./Split.css";

type SplitTransitionProps = {
  playId: number;
  onSwap?: () => void;
  onDone?: () => void;
  children: ReactNode;
};

export function SplitTransition({ playId, onSwap, onDone, children }: SplitTransitionProps) {
  const [phase, setPhase] = useState<"in" | "out" | null>(null);

  useEffect(() => {
    if (playId === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const swapAt = reduce ? 320 : 1320;
    const outAt = reduce ? 360 : 1400;
    const endAt = reduce ? 700 : 2750;
    setPhase("in");
    const timers = [
      window.setTimeout(() => onSwap?.(), swapAt),
      window.setTimeout(() => setPhase("out"), outAt),
      window.setTimeout(() => {
        setPhase(null);
        onDone?.();
      }, endAt),
    ];
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [playId, onSwap, onDone]);

  return (
    <div className="split-stage">
      {children}
      <div className={phase ? `tx on ${phase}` : "tx"} aria-hidden="true">
        <div className="tx-h t" />
        <div className="tx-h b" />
        <div className="tx-line" />
        <i className="tx-c l" />
        <i className="tx-c r" />
      </div>
    </div>
  );
}
