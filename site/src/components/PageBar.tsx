import { useState } from "react";
import { Controls, LogPeek, Nav } from "@amay/design-system";
import { navLinks, useChicagoClock, useTheme } from "../lib/chrome";
import { go } from "../lib/navigate";

const peekEntries = [
  { tag: "On view · [Date]", title: "Saṃsāra at Hyde Park Art Center, Chicago", href: "/log" },
  { tag: "Note · [Date]", title: "[Latest practice note title]", href: "/log" },
];

export function PageBar({ current }: { current?: string }) {
  const [theme, toggleTheme] = useTheme();
  const [logOpen, setLogOpen] = useState(false);
  const time = useChicagoClock();

  return (
    <>
      <div className="page-bar page-bar--nav">
        <Nav variant="bar" current={current} items={navLinks} />
      </div>
      {logOpen ? <div className="page-bar__catch" aria-hidden="true" onClick={() => setLogOpen(false)} /> : null}
      <div className="page-bar page-bar--ctl">
        <Controls
          variant="bar"
          theme={theme}
          time={time}
          logOpen={logOpen}
          onCover={() => go("/")}
          onTheme={toggleTheme}
          onLog={() => setLogOpen((open) => !open)}
        />
      </div>
      <div className="page-bar page-bar--peek">
        <LogPeek open={logOpen} time={time} entries={peekEntries} onClose={() => setLogOpen(false)} />
      </div>
    </>
  );
}
