import { useEffect, useState } from "react";
import { Controls, LogPeek, Nav, Pill } from "@amay/design-system";
import { navLinks, useChicagoClock, useTheme } from "../lib/chrome";
import { Intro } from "./Intro";

const peekEntries = [
  { tag: "On view · [Date]", title: "Saṃsāra at Hyde Park Art Center, Chicago", href: "/log" },
  { tag: "Note · [Date]", title: "[Latest practice note title]", href: "/log" },
];

export function Cover() {
  const [intro, setIntro] = useState(true);
  const [waiting, setWaiting] = useState(true);
  const [open, setOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const time = useChicagoClock();

  useEffect(() => {
    document.getElementById("intro-hold")?.remove();
    document.documentElement.classList.add("is-intro");
  }, []);

  function finish() {
    document.documentElement.classList.remove("is-intro");
    setIntro(false);
    setWaiting(false);
    setOpen(false);
  }

  function reveal() {
    setWaiting(false);
  }

  function replay() {
    document.documentElement.classList.remove("is-video-on");
    const video = document.querySelector<HTMLVideoElement>(".cover-video");
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* the file may not have seeked yet */
      }
    }
    setOpen(false);
    setLogOpen(false);
    document.documentElement.classList.add("is-intro");
    setWaiting(true);
    setIntro(true);
  }

  return (
    <>
      {intro ? <Intro onReveal={reveal} onDone={finish} /> : null}
      {logOpen ? <div className="page-bar__catch" aria-hidden="true" onClick={() => setLogOpen(false)} /> : null}
      <div className={`cover-rail${open ? " is-open" : ""}${waiting ? " is-waiting" : ""}`}>
        <Nav
          variant="rail"
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            setLogOpen(false);
          }}
          items={navLinks}
        />
        <Controls
          variant="rail"
          theme={theme}
          time={time}
          logOpen={logOpen}
          onCover={replay}
          onTheme={toggleTheme}
          onLog={() => setLogOpen((value) => !value)}
        />
        <Pill detail="©2026" orientation="vertical">Amay Kataria</Pill>
        <div className="cover-rail__peek">
          <LogPeek open={logOpen} time={time} entries={peekEntries} onClose={() => setLogOpen(false)} />
        </div>
      </div>
    </>
  );
}
