import { useRef } from "react";

type WorkHoverVideoProps = {
  vimeo: string;
  poster: string;
  title: string;
  duration: string;
  cap?: string;
};

const VIMEO_ORIGIN = "https://player.vimeo.com";

/** Inline Vimeo: play on hover, pause on leave. Click still opens the work lightbox. */
export function WorkHoverVideo({
  vimeo,
  poster,
  title,
  duration,
  cap,
}: WorkHoverVideoProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);

  function post(method: "play" | "pause") {
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ method }), VIMEO_ORIGIN);
  }

  const src = `${VIMEO_ORIGIN}/video/${vimeo}?muted=1&controls=0&title=0&byline=0&portrait=0&dnt=1&autopause=0&loop=1`;

  return (
    <figure className="wp-im">
      <div
        className="wp-vid wp-vid--hover"
        onMouseEnter={() => post("play")}
        onMouseLeave={() => post("pause")}
      >
        <iframe
          ref={frameRef}
          className="wp-vid-frame"
          src={src}
          title={title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
        <button
          type="button"
          className="wp-vid-hit"
          data-lb
          data-vimeo={vimeo}
          data-src={poster}
          data-cap={cap ?? title}
          aria-label={`Play ${title} full screen, ${duration}`}
        />
        <span className="wp-play wp-play--hover" aria-hidden="true">
          <svg viewBox="0 0 12 12">
            <path d="M2 1.5v9l8-4.5z" />
          </svg>
          Hover to play
        </span>
      </div>
      <figcaption className="wp-vmeta">
        <span>{title}</span>
        <span>Vimeo · {duration}</span>
      </figcaption>
    </figure>
  );
}
