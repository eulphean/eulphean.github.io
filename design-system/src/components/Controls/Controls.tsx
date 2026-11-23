import type { ReactNode } from "react";
import { GoldLine } from "../GoldLine";
import "../../glass.css";
import "./Controls.css";

type ControlsProps = {
  variant?: "rail" | "bar";
  theme?: "light" | "dark";
  time?: string;
  logOpen?: boolean;
  onCover?: () => void;
  onTheme?: () => void;
  onLog?: () => void;
};

export function Controls({
  variant = "rail",
  theme = "light",
  time = "[Time]",
  logOpen = false,
  onCover,
  onTheme,
  onLog,
}: ControlsProps) {
  const bar = variant === "bar";
  const themeLabel = theme === "light" ? "Dark" : "Light";
  const clockLabel = `CHI ${time} · Log`;

  return (
    <div
      className={`controls glass${bar ? " is-bar" : ""}`}
      role="toolbar"
      aria-label="Page controls"
    >
      <Control
        bar={bar}
        label="Cover"
        tip="Cover"
        onClick={onCover}
      >
        <ReplayIcon />
      </Control>
      <Control
        bar={bar}
        label={themeLabel}
        tip={`${themeLabel} theme`}
        labelText={`Switch to ${themeLabel.toLowerCase()} theme`}
        onClick={onTheme}
      >
        <ThemeIcon />
      </Control>
      <Control
        bar={bar}
        label={clockLabel}
        tip={clockLabel}
        labelText={`Chicago ${time}. Latest from the log`}
        pressed={logOpen}
        expandable
        onClick={onLog}
      >
        <ClockIcon />
      </Control>
    </div>
  );
}

function Control({
  bar,
  label,
  tip,
  labelText,
  pressed = false,
  expandable = false,
  onClick,
  children,
}: {
  bar: boolean;
  label: string;
  tip: string;
  labelText?: string;
  pressed?: boolean;
  expandable?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`ctl__btn${bar ? " lk" : ""}${pressed ? " is-on" : ""}`}
      aria-label={labelText ?? label}
      aria-expanded={expandable ? pressed : undefined}
      onClick={onClick}
    >
      {children}
      {bar ? <GoldLine>{label}</GoldLine> : <span className="ctl__tip">{tip}</span>}
    </button>
  );
}

function ReplayIcon() {
  return (
    <svg className="ctl__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" />
      <path d="M3.5 3.5V9H9" />
    </svg>
  );
}

function ThemeIcon() {
  return (
    <svg className="ctl__icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="ctl__icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}
