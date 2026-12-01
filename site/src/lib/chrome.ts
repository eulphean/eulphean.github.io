import { useEffect, useState } from "react";

export const navLinks = [
  { id: "about", label: "About", href: "/about" },
  { id: "works", label: "Works", href: "/works" },
  { id: "log", label: "Log", href: "/log" },
  { id: "shop", label: "Shop", href: "/shop" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export const THEME_KEY = "amay-theme";

const chicago = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function useChicagoClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(chicago.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 20000);
    return () => window.clearInterval(timer);
  }, []);
  return time;
}

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    setTheme(document.documentElement.classList.contains("mode-dark") ? "dark" : "light");
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.classList.toggle("mode-dark", next === "dark");
    document.documentElement.classList.toggle("mode-light", next === "light");
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {}
    setTheme(next);
  }

  return [theme, toggle] as const;
}
