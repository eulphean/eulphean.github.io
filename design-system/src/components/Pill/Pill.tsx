import type { ReactNode } from "react";
import { GoldLine } from "../GoldLine";
import "./Pill.css";

type PillProps = {
  children: ReactNode;
  href?: string;
  detail?: string;
};

export function Pill({ children, href, detail }: PillProps) {
  if (href) {
    return (
      <a href={href} className="pill lk">
        <GoldLine>{children}</GoldLine>
      </a>
    );
  }

  return (
    <span className="pill">
      {children}
      {detail ? <span className="pill__detail">{detail}</span> : null}
    </span>
  );
}
