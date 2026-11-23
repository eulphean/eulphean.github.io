export const artMotion = {
  speed: { fast: ".25s", medium: ".6s", slow: "1.2s", page: "2.75s" },
  ease: {
    settle: "cubic-bezier(.22,1,.36,1)",
    line: "cubic-bezier(.37,0,.63,1)",
    cut: "cubic-bezier(.65,0,.35,1)",
  },
  page: "split",
  modal: "rise",
  link: "gold-line",
  card: { tilt: 25, ease: 0.035, wiggle: 6, depth: 15 },
} as const;

export type MotionConfig = {
  speed: { fast: string; medium: string; slow: string; page: string };
  ease: { settle: string; line: string; cut: string };
  page: "split" | "fade" | "none";
  modal: "rise" | "scale" | "slide-right";
  link: "gold-line" | "underline";
  card: { tilt: number; ease: number; wiggle: number; depth: number };
};
