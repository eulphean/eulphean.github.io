import type { ReactNode } from "react";
import { GoldLine } from "../GoldLine";
import "../../glass.css";
import "./Pill.css";

type PillProps = {
  children: ReactNode;
  href?: string;
  detail?: string;
  orientation?: "horizontal" | "vertical";
};

export function Pill({ children, href, detail, orientation = "horizontal" }: PillProps) {
  if (href) {
    return (
      <a href={href} className="pill lk">
        <GoldLine>{children}</GoldLine>
      </a>
    );
  }

  if (detail) {
    const label = typeof children === "string"
      ? `${children}, copyright ${detail.replace("©", "")}`
      : undefined;
    return (
      <span
        className={`pill pill--name glass${orientation === "vertical" ? " is-vertical" : ""}`}
        aria-label={label}
      >
        <span className="pill__name" aria-hidden="true">
          <span>{children}</span>
          <span className="pill__detail">{detail}</span>
        </span>
      </span>
    );
  }

  return <span className="pill">{children}</span>;
}
