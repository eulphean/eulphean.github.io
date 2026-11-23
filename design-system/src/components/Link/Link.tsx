import type { AnchorHTMLAttributes, ReactNode } from "react";
import { GoldLine } from "../GoldLine";

type LinkProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export function Link({ href, children, external, className, ...rest }: LinkProps) {
  const classes = className ? `lk ${className}` : "lk";
  const externalProps = external
    ? { target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <a href={href} className={classes} {...externalProps} {...rest}>
      <GoldLine>{children}</GoldLine>
    </a>
  );
}
