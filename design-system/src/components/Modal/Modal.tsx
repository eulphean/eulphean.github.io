import { useEffect, useId, useRef, type ReactNode } from "react";
import "./Modal.css";

type ModalProps = {
  open: boolean;
  label: string;
  onClose: () => void;
  wide?: boolean;
  children: ReactNode;
};

export function Modal({ open, label, onClose, wide = false, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(".md-x")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const nodes = [...panel.querySelectorAll<HTMLElement>("a[href], button:not(:disabled), input:not(:disabled), textarea, select")];
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="md" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="md-scrim" onClick={onClose} />
      <div ref={panelRef} className={wide ? "md-panel wide" : "md-panel"} tabIndex={-1}>
        <i className="md-gold" aria-hidden="true" />
        <button type="button" className="md-x" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div id={titleId}>{children}</div>
        <span className="md-hint">Esc or click outside to close</span>
      </div>
    </div>
  );
}
