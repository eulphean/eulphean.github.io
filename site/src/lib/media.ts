import worksData from "../data/works.json";
import exhibitionsData from "../data/exhibitions.json";
import { workPages } from "../data/work-pages";

export type Work = {
  slug: string;
  title: string;
  year: string;
  medium: string[];
  group: string;
  href: string;
  external: boolean;
  url?: string;
  paragraphs: string[];
  cover: string;
  gallery: string[];
  videos: string[];
};

export type Exhibition = {
  group: string;
  title: string;
  description: string;
};

const files = import.meta.glob("../assets/works/**/*.{jpg,jpeg,png,webp,gif}", {
  eager: true,
  import: "default",
}) as Record<string, string | { src: string }>;

export const works = worksData as Work[];
export const exhibitions = exhibitionsData as Exhibition[];

export function media(slug: string, file: string) {
  const key = Object.keys(files).find((path) => path.endsWith(`/${slug}/${file}`));
  const value = key ? files[key] : "";
  return typeof value === "string" ? value : value.src;
}

export function workBySlug(slug: string) {
  return works.find((work) => work.slug === slug);
}

export function workTitle(work: Work) {
  return workPages[work.slug]?.title ?? work.title;
}

export function workMedium(work: Work) {
  return workPages[work.slug]?.medium ?? work.medium[0] ?? "";
}

const exhibitionOnly = (work: Work) =>
  work.medium.length === 1 && work.medium[0] === "Exhibition" && !workPages[work.slug]?.medium;

export type Tile = {
  key: string;
  title: string;
  year: string;
  medium: string;
  image: string;
  href?: string;
  external?: boolean;
};

export function workTiles(): Tile[] {
  return works
    .filter((work) => !exhibitionOnly(work))
    .map((work) => ({
      key: work.slug,
      title: workTitle(work),
      year: work.year,
      medium: workMedium(work).split(",")[0].trim() || "[Medium]",
      image: media(work.slug, work.cover),
      href: work.href,
      external: work.external,
    }));
}

export function exhibitionTiles(): Tile[] {
  const shows = works.filter(exhibitionOnly).map((work) => ({
    key: work.slug,
    title: work.title,
    year: work.year,
    medium: "Exhibition",
    image: media(work.slug, work.cover),
    href: work.href,
    external: work.external,
  }));
  const seen = new Set(shows.map((tile) => tile.title));
  const listed = exhibitions
    .filter((item) => item.group !== "group")
    .flatMap((item) => {
      if (seen.has(item.title)) return [];
      seen.add(item.title);
      const work = works.find((entry) => entry.title === item.title);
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
