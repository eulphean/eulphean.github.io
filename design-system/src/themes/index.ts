import { artMotion, type MotionConfig } from "./art";

export type SiteId = "art" | "industry" | "studio";
export type Mode = "light" | "dark";

export { artMotion };
export type { MotionConfig };

/** Industry and Studio use the Art theme until their own themes exist. */
export function themeClass(_site: SiteId, mode: Mode) {
  return `theme-art mode-${mode}`;
}

export function motionFor(_site: SiteId): MotionConfig {
  return artMotion;
}
