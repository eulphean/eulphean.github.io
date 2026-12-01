import { useState } from "react";
import { Link } from "../Link/Link";
import { Stamp } from "../Stamp/Stamp";
import "../../glass.css";
import "./Nav.css";

export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "works", label: "Works", href: "#works" },
  { id: "log", label: "Log", href: "#log" },
  { id: "shop", label: "Shop", href: "#shop" },
  { id: "contact", label: "Contact", href: "#contact" },
];

type NavProps = {
  variant?: "rail" | "bar";
  open?: boolean;
  defaultOpen?: boolean;
  current?: string;
  items?: NavItem[];
  onOpenChange?: (open: boolean) => void;
  onNavigate?: (id: string) => void;
  homeHref?: string;
};

export function Nav({
  variant = "rail",
  open,
  defaultOpen = false,
  current,
  items = navItems,
  onOpenChange,
  onNavigate,
  homeHref = "/",
}: NavProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const bar = variant === "bar";
  const collapsed = !bar && !isOpen;

  function toggle() {
    const next = bar ? false : !isOpen;
    setInternalOpen(next);
    onOpenChange?.(bar ? false : next);
  }

  const stampLabel = bar ? "Home" : isOpen ? "Fold the index" : "Open the index";
  const stampTip = bar ? "Home" : isOpen ? "Fold" : "Open";

  return (
    <nav
      className={`nav glass${bar ? " is-bar" : ""}${collapsed ? " is-closed" : ""}`}
      aria-label="Site index"
    >
      {bar ? (
        <a className="nav__stamp" href={homeHref} aria-label={stampLabel}>
          <Stamp />
          <span className="nav__tip">{stampTip}</span>
        </a>
      ) : (
        <button type="button" className="nav__stamp" onClick={toggle} aria-label={stampLabel}>
          <Stamp pressed={isOpen} />
          <span className="nav__tip">{stampTip}</span>
        </button>
      )}
      {items.map((item) =>
        bar ? (
          <Link
            key={item.id}
            href={item.href}
            className={current === item.id ? "is-current" : undefined}
            aria-current={current === item.id ? "page" : undefined}
            onClick={(event) => {
              if (onNavigate) {
                event.preventDefault();
                onNavigate(item.id);
              }
            }}
          >
            {item.label}
          </Link>
        ) : (
          <a
            key={item.id}
            className={`nav__link${current === item.id ? " is-current" : ""}`}
            href={item.href}
            aria-current={current === item.id ? "page" : undefined}
            aria-label={item.label}
            tabIndex={collapsed ? -1 : undefined}
            onClick={(event) => {
              if (onNavigate) {
                event.preventDefault();
                onNavigate(item.id);
              }
            }}
          >
            <NavIcon id={item.id} />
            <span className="nav__tip">{item.label}</span>
          </a>
        ),
      )}
    </nav>
  );
}

function NavIcon({ id }: { id: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  if (id === "about") {
    return (
      <svg className="nav__icon" {...common}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    );
  }
  if (id === "works") {
    return (
      <svg className="nav__icon" {...common}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (id === "log") {
    return (
      <svg className="nav__icon" {...common}>
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
        <path d="M14 3v6h6" />
        <path d="M8 13h8M8 17h5" />
      </svg>
    );
  }
  if (id === "shop") {
    return (
      <svg className="nav__icon" {...common}>
        <path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </svg>
    );
  }
  return (
    <svg className="nav__icon" {...common}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}
