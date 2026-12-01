import type { ComponentProps } from "react";
import { HolographicCard } from "@amay/design-system";
import { go } from "../lib/navigate";

type LinkCardProps = Omit<ComponentProps<typeof HolographicCard>, "onOpen"> & { href: string };

export function LinkCard({ href, ...card }: LinkCardProps) {
  return <HolographicCard {...card} onOpen={() => go(href)} />;
}
