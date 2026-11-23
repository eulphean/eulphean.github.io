import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

type ButtonProps = {
  children: ReactNode;
  soldOut?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ children, soldOut = false, className, type = "button", ...rest }: ButtonProps) {
  const classes = ["btn", soldOut ? "btn--sold" : "", className].filter(Boolean).join(" ");

  return (
    <button type={type} className={classes} disabled={soldOut} {...rest}>
      {soldOut ? "Sold out" : children}
    </button>
  );
}
