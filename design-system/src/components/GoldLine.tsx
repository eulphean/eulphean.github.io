import type { ReactNode } from "react";
import "./gold-line.css";

export function GoldLine({ children }: { children: ReactNode }) {
  return (
    <span className="gold-line">
      {children}
      <span className="gold-line__bead gold-line__bead--l" aria-hidden="true" />
      <span className="gold-line__line" aria-hidden="true" />
      <span className="gold-line__bead gold-line__bead--r" aria-hidden="true" />
    </span>
  );
}
