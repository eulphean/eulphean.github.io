import { useCallback, useRef, useState } from "react";

export type WorkSlide = {
  src: string;
  alt: string;
  cap?: string;
  width?: number;
  height?: number;
};

type WorkSliderProps = {
  slides: WorkSlide[];
  title?: string;
  subtitle?: string;
  captions?: (string | null)[];
};

/** Horizontal snap carousel, ported from the industry ImageCarousel. */
export function WorkSlider({ slides, title, subtitle, captions }: WorkSliderProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const container = innerRef.current;
    if (!container) return;
    const scrollEl = container.parentElement;
    if (!scrollEl) return;

    const children = Array.from(container.children) as HTMLElement[];
    const scrollLeft = scrollEl.scrollLeft;

    if (scrollLeft <= 10) {
      setActiveIndex(0);
      return;
    }
    if (scrollLeft + scrollEl.offsetWidth >= scrollEl.scrollWidth - 10) {
      setActiveIndex(children.length - 1);
      return;
    }

    let closestIndex = 0;
    let closestDistance = Infinity;
    children.forEach((child, index) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const viewCenter = scrollLeft + scrollEl.offsetWidth / 2;
      const distance = Math.abs(childCenter - viewCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    setActiveIndex(closestIndex);
  }, []);

  const displayTitle = captions && captions[activeIndex] ? captions[activeIndex] : title;

  return (
    <figure className="wp-slider">
      <div className="wp-slider-scroll" onScroll={handleScroll}>
        <div className="wp-slider-track" ref={innerRef}>
          {slides.map((slide) => (
            <button
              key={slide.src}
              type="button"
              className="wp-zoom wp-slider-slide"
              data-lb
              data-src={slide.src}
              data-cap={slide.cap || displayTitle || ""}
              aria-label={`View full screen${slide.alt || displayTitle ? `: ${slide.alt || displayTitle}` : ""}`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>
      {(displayTitle || subtitle) && (
        <figcaption className="wp-slider-meta">
          {displayTitle ? <span className="wp-cap">{displayTitle}</span> : null}
          {subtitle ? <span className="wp-slider-sub">{subtitle}</span> : null}
          {captions && slides.length > 1 ? (
            <span className="wp-slider-dots" aria-hidden="true">
              {slides.map((_, i) => (
                <i key={i} className={i === activeIndex ? "is-on" : undefined} />
              ))}
            </span>
          ) : null}
        </figcaption>
      )}
    </figure>
  );
}
