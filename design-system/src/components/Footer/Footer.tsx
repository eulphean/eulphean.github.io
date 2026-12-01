import { useEffect, useRef, type ReactNode } from "react";
import figure from "../../../../assets/embedded/footer-gold-figure.webp";
import { Field } from "../Field/Field";
import { Link } from "../Link/Link";
import { Pill } from "../Pill/Pill";
import { Stamp } from "../Stamp/Stamp";
import "./Footer.css";

const figureSrc = typeof figure === "string" ? figure : (figure as { src: string }).src;

const quickLinks = [
  { label: "Cover", href: "#cover" },
  { label: "Works", href: "#works" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

type FooterProps = {
  links?: { label: string; href: string }[];
  homeHref?: string;
};

export function Footer({ links = quickLinks, homeHref = "#cover" }: FooterProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) el.classList.add("in");
      },
      { threshold: 0.15 },
    );
    const timer = window.setTimeout(() => observer.observe(el), 250);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <footer ref={ref} className="sf" aria-label="Site footer">
      <div className="sf-gold" aria-hidden="true">
        <i className="sf-gold__line" />
        <i className="sf-gold__bead sf-gold__bead--l" />
        <i className="sf-gold__bead sf-gold__bead--r" />
      </div>
      <div className="sf-foot">
        <div className="sf-ft">
          <div className="sf-top">
            <div className="sf-col">
              <a className="sf-brand" href={homeHref}>
                <Stamp />
                <span className="sf-brand__name">Amay Kataria</span>
              </a>
              <p className="sf-desc">Digital artist working with time as a medium to create emphatic experiences.</p>
              <div className="sf-soc">
                <Social name="Instagram" href="https://www.instagram.com/amay.kataria" path={<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></>} />
                <Social name="Vimeo" href="#vimeo" filled path={<path d="M21.8 7.4c-.1 2-1.5 4.7-4.2 8.2-2.8 3.6-5.1 5.4-7.1 5.4-1.2 0-2.2-1.1-3-3.3L6 12.7c-.6-2.2-1.2-3.3-1.9-3.3-.1 0-.7.3-1.6 1L1.5 9.2l2.9-2.6c1.3-1.1 2.3-1.7 2.9-1.8 1.5-.1 2.5.9 2.8 3.2.4 2.4.6 3.9.8 4.5.4 1.9.9 2.8 1.4 2.8.4 0 1-.6 1.9-1.9.9-1.3 1.3-2.3 1.4-3 .1-1.1-.3-1.7-1.4-1.7-.5 0-1 .1-1.5.3 1-3.3 2.9-4.9 5.7-4.8 2.1.1 3.1 1.4 3 4z" />} />
                <Social name="GitHub" href="https://github.com/eulphean" filled path={<path d="M12 2.3a9.9 9.9 0 0 0-3.1 19.3c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.5 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.9 9.9 0 0 0 12 2.3z" />} />
                <Social name="LinkedIn" href="https://linkedin.com/in/amaykataria" filled path={<path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96zM3 9.75h3.96V21H3V9.75zm6.46 0h3.8v1.54h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.08c0-1.21-.02-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68V21H9.46V9.75z" />} />
              </div>
            </div>
            <div className="sf-col">
              <span className="sf-k">Email</span>
              <Link className="sf-mail" href="mailto:studio@amaykataria.com">studio@amaykataria.com</Link>
              <span className="sf-k sf-k--spaced">Newsletter</span>
              <p className="sf-note">A few times a year: new work, shows, notes.</p>
              <Field />
            </div>
            <div className="sf-col">
              <span className="sf-k">Quick links</span>
              <div className="sf-links sf-links--quick">
                {links.map((link) => (
                  <Link key={link.label} href={link.href}>{link.label}</Link>
                ))}
              </div>
            </div>
            <div className="sf-col">
              <span className="sf-k">Commercial studio</span>
              <div className="sf-links">
                <Link href="#studio">The Second Shift Studio</Link>
              </div>
              <span className="sf-k sf-k--spaced">Industry</span>
              <div className="sf-links">
                <Link href="https://amaykataria.dev" external>amaykataria.dev</Link>
              </div>
            </div>
          </div>
          <div className="sf-bot">
            <Pill detail="©2026">Amay Kataria</Pill>
            <span className="sf-made sf-chip">
              Made with<span className="sf-heart" aria-label="love">♥</span>by{"\u00a0"}<Link href="#studio">The Second Shift Studio</Link>
            </span>
          </div>
        </div>
        <div className="sf-art" aria-hidden="true">
          <div className="sf-dots">
            <div className="sf-glim" />
          </div>
          <img className="sf-fig" src={figureSrc} alt="" />
        </div>
      </div>
    </footer>
  );
}

function Social({
  name,
  href,
  path,
  filled = false,
}: {
  name: string;
  href: string;
  path: ReactNode;
  filled?: boolean;
}) {
  const external = href.startsWith("http");
  return (
    <a href={href} aria-label={name} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"} strokeWidth="1.6">
        {path}
      </svg>
    </a>
  );
}
