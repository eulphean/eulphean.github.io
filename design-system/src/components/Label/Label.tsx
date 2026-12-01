import "./Label.css";

type LabelProps = {
  children: string;
  /** signature falls in from the line. flap rolls each character on hover, like Enter. */
  variant?: "signature" | "flap";
  /** Seconds before the middle letters start to fall. Signature only. */
  delay?: number;
  /** Extra delay, in seconds, for letters farther from the middle. */
  stagger?: number;
  /** Change this to play the fall again. */
  playId?: number;
  className?: string;
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function unit(seed: number) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function flapStrip(char: string, index: number) {
  const glyphs: string[] = [];
  for (let step = 0; step < 6; step += 1) {
    glyphs.push(ALPHABET[Math.floor(unit(index * 13 + step) * 26)]);
  }
  glyphs.push(char);
  glyphs.push(ALPHABET[Math.floor(unit(index * 13 + 9) * 26)]);
  return glyphs;
}

export function Label({
  children,
  variant = "signature",
  delay = 0,
  stagger = 0.08,
  playId = 0,
  className,
}: LabelProps) {
  const classes = ["label", variant === "flap" ? "label--flap" : "", className].filter(Boolean).join(" ");

  if (variant === "flap") {
    const chars = Array.from(children);
    return (
      <span key={playId} className={classes} aria-hidden="true">
        {chars.map((char, index) => (
          <span key={`${char}-${index}`} className="label__flap">
            <span className="label__flap-fin">{char}</span>
            <span
              className="label__flap-strip"
              style={{ animationDelay: `${(index * 0.035).toFixed(3)}s` }}
            >
              {flapStrip(char, index).map((glyph, glyphIndex) => (
                <i key={glyphIndex}>{glyph}</i>
              ))}
            </span>
          </span>
        ))}
      </span>
    );
  }

  const letters = Array.from(children);
  const middle = (letters.length - 1) / 2;

  return (
    <div key={playId} className={classes} aria-label={children}>
      <p aria-hidden="true">
        {letters.map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            className="label__ch"
            style={{ animationDelay: `${(delay + Math.abs(index - middle) * stagger).toFixed(2)}s` }}
          >
            {letter}
          </span>
        ))}
      </p>
    </div>
  );
}
