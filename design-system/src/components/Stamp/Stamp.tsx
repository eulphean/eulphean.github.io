import { stampPaths } from "./paths";
import "./Stamp.css";

export function Stamp({ pressed = false }: { pressed?: boolean }) {
  return (
    <svg className={pressed ? "stamp is-pressed" : "stamp"} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="55" />
      <g transform="translate(16.81 38.61) scale(0.0839)">
        {stampPaths.map((d) => (
          <path key={d.slice(0, 12)} d={d} />
        ))}
      </g>
    </svg>
  );
}
