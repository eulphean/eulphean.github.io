import { useEffect, useRef } from "react";
import { pointCard, registerCard, releaseCard } from "./holo";
import "./HolographicCard.css";

export type CardShape = "work" | "portrait";

type HolographicCardProps = {
  title: string;
  lines?: string[];
  price?: string;
  image?: string;
  imageAlt?: string;
  shape?: CardShape;
  status?: "available" | "sold";
  interactive?: boolean;
  size?: number;
  placeholder?: string;
  onOpen?: () => void;
};

export function HolographicCard({
  title,
  lines = [],
  price,
  image,
  imageAlt = "",
  shape = "work",
  status = "available",
  interactive = true,
  size,
  placeholder = "[Image]",
  onOpen,
}: HolographicCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const still = !interactive || shape === "portrait";
  const linked = !still && Boolean(onOpen);

  useEffect(() => {
    const el = ref.current;
    if (!el || still) return;
    return registerCard(el);
  }, [still]);

  const classes = [
    "card",
    "b",
    "c",
    "f",
    "l3",
    "holo",
    still ? "still" : "",
    shape === "portrait" ? "pt" : "",
    status === "sold" ? "is-sold" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      style={size === undefined ? undefined : { ["--z" as string]: String(size) }}
      tabIndex={linked ? 0 : undefined}
      role={linked ? "link" : "img"}
      aria-label={
        price
          ? [title, lines[0], status === "sold" ? "sold out" : price].filter(Boolean).join(", ")
          : [title, ...lines].join(", ")
      }
      onMouseMove={still ? undefined : (event) => ref.current && pointCard(ref.current, event.clientX, event.clientY)}
      onMouseLeave={still ? undefined : () => ref.current && releaseCard(ref.current)}
      onClick={linked ? onOpen : undefined}
      onKeyDown={
        linked
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpen?.();
              }
            }
          : undefined
      }
    >
      <div className="pane">
        <div className="edge e3" aria-hidden="true" />
        <div className="edge e2" aria-hidden="true" />
        <div className="edge e1" aria-hidden="true" />
        <div className="face" aria-hidden="true" />
        <div className="art">
          {status === "sold" ? <span className="sold">Sold out</span> : null}
          {image ? <img src={image} alt={imageAlt} loading="lazy" /> : <span className="ph">{placeholder}</span>}
        </div>
        <div className="txt">
          {price ? (
            <span className="t-row">
              <span className="t">{title}</span>
              <span className="price">{price}</span>
            </span>
          ) : (
            <span className="t">{title}</span>
          )}
          {lines.map((line) => (
            <span className="m" key={line}>
              {line}
            </span>
          ))}
        </div>
        {!still && (
          <div className="holo-glow" aria-hidden="true">
            <i className="hg-light" />
            <i className="hg-iri" />
          </div>
        )}
        <svg className="line" viewBox={shape === "portrait" ? "0 0 380 572" : "0 0 380 486"} aria-hidden="true">
          <GoldOutline tall={shape === "portrait"} />
        </svg>
        {!still && <GoldBeads />}
      </div>
    </div>
  );
}

function outlinePaths(tall: boolean) {
  const bottom = tall ? 571.25 : 485.25;
  const curve = tall ? 548 : 462;
  return [
    `M190,0.75 H24 A23.25,23.25 0 0 0 0.75,24 V${curve} A23.25,23.25 0 0 0 24,${bottom} H190`,
    `M190,0.75 H356 A23.25,23.25 0 0 1 379.25,24 V${curve} A23.25,23.25 0 0 1 356,${bottom} H190`,
  ];
}

function GoldBeads({ tall = false }: { tall?: boolean }) {
  return (
    <>
      {outlinePaths(tall).map((d) => (
        <i key={d.slice(12, 20)} className="bead" aria-hidden="true" style={{ offsetPath: `path('${d}')` }} />
      ))}
    </>
  );
}

function GoldOutline({ tall }: { tall: boolean }) {
  const [left, right] = outlinePaths(tall);
  return (
    <>
      <path pathLength={1} d={left} />
      <path pathLength={1} d={right} />
    </>
  );
}
