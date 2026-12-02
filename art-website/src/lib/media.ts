import exhibitionsData from "../data/exhibitions.json";
import { workRecordBySlug, workRecords } from "../works";
import type { WorkRecord } from "../works/types";

export type Exhibition = {
  group: string;
  title: string;
  description: string;
};

const files = import.meta.glob("../assets/works/**/*.{jpg,jpeg,png,webp,gif}", {
  eager: true,
  import: "default",
}) as Record<string, string | { src: string }>;

export const exhibitions = exhibitionsData as Exhibition[];

export function media(slug: string, file: string) {
  const key = Object.keys(files).find((path) => path.endsWith(`/${slug}/${file}`));
  const value = key ? files[key] : "";
  return typeof value === "string" ? value : value.src;
}

export type Tile = {
  key: string;
  title: string;
  year: string;
  medium: string;
  image: string;
  href?: string;
  external?: boolean;
};

function tileFrom(work: WorkRecord): Tile {
  return {
    key: work.slug,
    title: work.title,
    year: work.year,
    medium: work.medium.split(",")[0].trim() || "[Medium]",
    image: media(work.slug, work.cover),
    href: work.href,
    external: work.external,
  };
}

export function workTiles(): Tile[] {
  return workRecords
    .filter((work) => work.medium !== "Exhibition")
    .map(tileFrom);
}

export function exhibitionTiles(): Tile[] {
  const shows = workRecords.filter((work) => work.medium === "Exhibition").map(tileFrom);
  const seen = new Set(shows.map((tile) => tile.title));
  const listed = exhibitions
    .filter((item) => item.group !== "group")
    .flatMap((item) => {
      if (seen.has(item.title)) return [];
      seen.add(item.title);
      const work = workRecords.find((entry) => entry.title === item.title);
      return [{
        key: `${item.title}-${item.description}`,
        title: item.title,
        year: item.description.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? "[Year]",
        medium: "Exhibition",
        image: work ? media(work.slug, work.cover) : "",
        href: work?.href,
        external: work?.external,
      }];
    });
  return [...shows, ...listed].sort((a, b) => Number(b.year) - Number(a.year));
}

export { workRecordBySlug };
