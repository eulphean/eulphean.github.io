import { useEffect, useMemo, useRef, useState } from "react";
import { Label, Stamp } from "@amay/design-system";
import mapsUrl from "../assets/intro/maps.png";
import textureUrl from "../assets/intro/texture.webp";
import { startIntroFlow } from "./intro-flow";
import "./Intro.css";

const QUOTE = "The cycle of creation and consumption has no exit, only moments of noticing.".split(" ");
const quoteEnd = 1.2 + (QUOTE.length - 1) * 0.16 + 1.4;
const nameStart = quoteEnd - 0.4;
const readyAt = Math.round((nameStart + 1.2) * 1000);

type IntroProps = {
  onDone: () => void;
  /** Reveal the cover rail (nav stamp) just before the seal lands, for a clean handoff. */
  onReveal?: () => void;
};

const SEAL_FALL_MS = 1600;

export function Intro({ onDone, onReveal }: IntroProps) {
  const topRef = useRef<HTMLCanvasElement>(null);
  const bottomRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const [entered, setEntered] = useState(false);
  const [splitting, setSplitting] = useState(false);
  const [ready, setReady] = useState(false);
  const [planted, setPlanted] = useState(false);
  const [hot, setHot] = useState(false);
  const label = ready ? "ENTER" : "SKIP";
  const splitTimer = useRef(0);
  const revealTimer = useRef(0);
  const doneTimer = useRef(0);

  const words = useMemo(
    () =>
      QUOTE.map((word, index) => ({
        word,
        first: index === 0,
        last: index === QUOTE.length - 1,
        delay: `${(1.2 + index * 0.16).toFixed(2)}s`,
      })),
    [],
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setReady(true), reduce ? 400 : readyAt);
    const texture = new Image();
    const maps = new Image();
    texture.src = textureUrl.src;
    maps.src = mapsUrl.src;
    let stop = () => {};
    let cancelled = false;
    Promise.all([texture.decode(), maps.decode()]).then(() => {
      if (cancelled || !topRef.current) return;
      stop = startIntroFlow(
        topRef.current,
        bottomRef.current,
        mouse,
        () => document.documentElement.classList.contains("mode-dark"),
        texture,
        maps,
      );
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(splitTimer.current);
      window.clearTimeout(revealTimer.current);
      window.clearTimeout(doneTimer.current);
      stop();
    };
  }, []);

  function enter() {
    if (entered) return;
    setEntered(true);
    setReady(true);
    document.querySelector<HTMLVideoElement>(".cover-video")?.play().catch(() => {});
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Storybook split: the white screen settles, the line draws, then the halves part.
    // Seal fall is 1.6s — doneAt used to fire at 2750ms (only 1.35s after split), which
    // unmounted the seal mid-ease and popped the nav stamp in. Let the fall finish.
    const splitAt = reduce ? 360 : 1400;
    const fallMs = reduce ? 300 : SEAL_FALL_MS;
    const revealAt = splitAt + Math.max(fallMs - 200, 0);
    const doneAt = splitAt + fallMs + (reduce ? 40 : 80);
    splitTimer.current = window.setTimeout(() => {
      setSplitting(true);
      document.documentElement.classList.add("is-video-on");
    }, splitAt);
    revealTimer.current = window.setTimeout(() => onReveal?.(), revealAt);
    doneTimer.current = window.setTimeout(onDone, doneAt);
  }

  return (
    <div
      className={`intro${entered ? " is-go" : ""}${splitting ? " is-split" : ""}`}
      onMouseMove={(event) => {
        mouse.current = { x: event.clientX, y: event.clientY };
      }}
      onMouseLeave={() => {
        mouse.current = null;
      }}
    >
      <div className="intro__top">
        <canvas ref={topRef} aria-hidden="true" />
        <blockquote>
          <p>
            {words.map((item) => (
              <span key={item.word} className="intro__word" style={{ animationDelay: item.delay }}>
                {item.first ? <span className="intro__mark is-open">“</span> : null}
                {item.word}
                {item.last ? <span className="intro__mark">”</span> : null}
              </span>
            ))}
          </p>
        </blockquote>
      </div>
      <div className="intro__bottom">
        <canvas ref={bottomRef} aria-hidden="true" />
        <Label className="intro__name" delay={nameStart}>
          Amay Kataria
        </Label>
      </div>
      {ready || entered ? (
        <div
          className={`intro__seal${planted ? " is-planted" : ""}${splitting ? " is-home" : ""}`}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.animationName === "intro-stamp") setPlanted(true);
          }}
        >
          <Stamp />
        </div>
      ) : null}
      {entered ? null : (
        <>
          <div className={`intro__plumb${hot ? " is-hot" : ""}`} aria-hidden="true">
            <i />
          </div>
          <button
            type="button"
            className="intro__enter"
            aria-label={ready ? "Enter" : "Skip intro"}
            onMouseEnter={() => setHot(true)}
            onMouseLeave={() => setHot(false)}
            onClick={enter}
          >
            <Label key={label} variant="flap" className={ready ? "is-enter" : "is-skip"}>
              {label}
            </Label>
          </button>
        </>
      )}
      {entered ? (
        <>
          <i className="intro__bead is-l" aria-hidden="true" />
          <i className="intro__bead is-r" aria-hidden="true" />
        </>
      ) : null}
      <div className="intro__hair" aria-hidden="true" />
    </div>
  );
}
