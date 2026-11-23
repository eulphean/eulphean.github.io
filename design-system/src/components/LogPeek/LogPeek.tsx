import { useEffect, useState, type FormEvent } from "react";
import "../../glass.css";
import "./LogPeek.css";

export type LogPeekEntry = {
  tag: string;
  title: string;
  href: string;
};

const sampleEntries: LogPeekEntry[] = [
  { tag: "On view · [Date]", title: "Saṃsāra at Hyde Park Art Center, Chicago", href: "#log" },
  { tag: "Note · [Date]", title: "[Latest practice note title]", href: "#log" },
];

type LogPeekProps = {
  open?: boolean;
  time?: string;
  entries?: LogPeekEntry[];
  onClose?: () => void;
  onJoin?: (email: string) => void;
};

export function LogPeek({
  open = false,
  time = "[Time]",
  entries = sampleEntries,
  onClose,
  onJoin,
}: LogPeekProps) {
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose?.();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    onJoin?.(email);
    setJoined(true);
  }

  return (
    <div className="log-peek glass" role="dialog" aria-label="Latest from the log">
      <div className="log-peek__head">
        <span className="log-peek__k">Latest from the log · CHI {time}</span>
        <button type="button" className="log-peek__x" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      {entries.map((entry) => (
        <a key={entry.title} className="log-peek__item" href={entry.href}>
          <span className="log-peek__tag">{entry.tag}</span>
          <span className="log-peek__t">{entry.title}</span>
        </a>
      ))}
      <form onSubmit={submit}>
        <label className="log-peek__k" htmlFor="log-peek-email">Newsletter, a few times a year</label>
        {joined ? (
          <p className="log-peek__done" role="status">Thank you. You’re on the list.</p>
        ) : (
          <div className="log-peek__row">
            <input id="log-peek-email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" />
            <button type="submit" className="log-peek__join">Join</button>
          </div>
        )}
      </form>
    </div>
  );
}
