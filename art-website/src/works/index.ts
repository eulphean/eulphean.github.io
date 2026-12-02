import type { BodyBlock, WorkRecord } from "./types";

const files = import.meta.glob("./*.json", { eager: true }) as Record<
  string,
  { default: WorkRecord } | WorkRecord
>;

function unwrap(mod: { default: WorkRecord } | WorkRecord): WorkRecord {
  return "default" in mod && mod.default ? mod.default : (mod as WorkRecord);
}

export const workRecords: WorkRecord[] = Object.values(files)
  .map(unwrap)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

export function workRecordBySlug(slug: string) {
  return workRecords.find((work) => work.slug === slug);
}

/** Internal works shown on the grid and in recommended-next. */
export function catalogWorks() {
  return workRecords.filter((work) => !work.external && work.medium !== "Exhibition");
}

export function pageWorks() {
  return workRecords.filter((work) => !work.external);
}

export function pageBlocks(work: WorkRecord): BodyBlock[] {
  const about: BodyBlock | null = work.about
    ? {
        type: "text",
        title: work.about.title ?? "About the work",
        paragraphs: work.about.paragraphs,
      }
    : null;
  return about ? [about, ...work.blocks] : work.blocks;
}
