import type { AnchorHTMLAttributes, ReactNode } from "react";
import { GoldLine } from "../GoldLine";

type LinkProps = {
  href: string;
  children: ReactNode;
  count?: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export function Link({ href, children, count, external, className, ...rest }: LinkProps) {
  const classes = ["lk", count ? "lk--count" : "", className].filter(Boolean).join(" ");
  const externalProps = external
    ? { target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <a href={href} className={classes} {...externalProps} {...rest}>
      <GoldLine>
        {children}
        {count ? <sup className="lk__count">{count}</sup> : null}
      </GoldLine>
    </a>
  );
}
