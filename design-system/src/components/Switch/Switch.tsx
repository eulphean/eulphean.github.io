import { useState } from "react";
import type { KeyboardEvent } from "react";
import { GoldLine } from "../GoldLine";
import "../../glass.css";
import "./Switch.css";

export type SwitchOption = {
  value: string;
  label: string;
  count?: string;
};

type SwitchProps = {
  options: SwitchOption[];
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
};

export function Switch({ options, label, value, defaultValue, onChange }: SwitchProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value ?? "");
  const selected = value ?? internal;

  function select(next: string) {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = Math.max(0, options.findIndex((option) => option.value === selected));
    const last = options.length - 1;
    let next = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    const option = options[next];
    if (!option) return;
    select(option.value);
    const target = event.currentTarget.querySelector<HTMLButtonElement>(`[data-value="${option.value}"]`);
    target?.focus();
  }

  return (
    <div className="seg glass" role="radiogroup" aria-label={label} onKeyDown={onKeyDown}>
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <button
            key={option.value}
            type="button"
            className={isSelected ? "lk seg__btn is-selected" : "lk seg__btn"}
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            data-value={option.value}
            onClick={() => select(option.value)}
          >
            <GoldLine>
              {option.label}
              {option.count ? <sup className="seg__count">{option.count}</sup> : null}
            </GoldLine>
          </button>
        );
      })}
    </div>
  );
}
