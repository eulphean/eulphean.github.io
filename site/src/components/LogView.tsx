import { useState } from "react";
import { Field, Pill, Switch } from "@amay/design-system";
import samsara from "../assets/works/samsara/cover.jpg";
import shadows from "../assets/works/shadowsoftime/cover.jpg";
import timegrapher from "../assets/works/timegrapher/cover.jpg";

type EntryType = "letter" | "note" | "press" | "news";

type Entry = {
  id: string;
  type: EntryType;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  also?: string;
  sent?: string;
  acts?: string[];
  ext?: boolean;
  image?: string;
};

// Entries from reference/Site-10-Handoff.dc.html. Bracketed values are placeholders.
const entries: Entry[] = [
  { id: "l1", type: "letter", date: "[Date]", title: "[Letter title]", excerpt: "[First line of the letter]", also: "Sent to subscribers", sent: "Sent to subscribers · [Date]", body: ["[The letter, copied over from Kit automatically: text and images.]", "[Second paragraph.]", "[Third paragraph.]"], acts: ["Also on Medium ↗"] },
  { id: "n1", type: "news", date: "2026 · [Date]", title: "Saṃsāra at Ignition Projects", excerpt: "Solo exhibition, Chicago. [Dates and opening details]", image: samsara.src, body: ["[Announcement: dates, venue address, opening night, hours.]", "[A few lines on the work.]"], acts: ["Plan a visit ↗", "See the work →"] },
  { id: "t1", type: "note", date: "[Date]", title: "[Note title]", excerpt: "[A short note from the studio]", also: "Also on LinkedIn ↗", body: ["[A short note: what you are making, reading or thinking about.]", "[Posted here first; shared on LinkedIn with a link back.]"], acts: ["Discuss on LinkedIn ↗"] },
  { id: "p1", type: "press", date: "[Date]", title: "[Article title]", excerpt: "[Publication] · [One-line pull quote]", ext: true, body: ["[Pull quote from the article, one or two lines.]", "[Why it matters: a sentence of context from you.]"], acts: ["Read at [Publication] ↗"] },
  { id: "n2", type: "news", date: "2025 · [Date]", title: "Center Program Biennial Exhibition, Hyde Park Art Center", excerpt: "Group exhibition, Chicago. [Dates]", body: ["[Announcement: dates, the works shown, opening.]"], acts: ["Hyde Park Art Center ↗"] },
  { id: "n3", type: "news", date: "2025 · [Date]", title: "Shadows of Time and Timegrapher at Noise Festival", excerpt: "Istanbul, Turkey. [Dates]", image: shadows.src, body: ["[Announcement: dates, venue, what is shown.]"], acts: ["See Shadows of Time →", "See Timegrapher →"] },
  { id: "l2", type: "letter", date: "[Date]", title: "[Letter title]", excerpt: "[First line of the letter]", also: "Sent to subscribers", sent: "Sent to subscribers · [Date]", body: ["[The letter, copied over from Kit automatically.]", "[Second paragraph.]"] },
  { id: "n4", type: "news", date: "2024 · [Date]", title: "Talk: Chicago Narratives, South Asia Institute", excerpt: "Chicago, IL. [Date and time]", body: ["[What the talk covers, date, how to attend or watch.]"], acts: ["Watch the talk ↗"] },
  { id: "p2", type: "press", date: "[Date]", title: "[Article title]", excerpt: "[Publication] · [One-line pull quote]", ext: true, image: timegrapher.src, body: ["[Pull quote.]", "[A sentence of context.]"], acts: ["Read at [Publication] ↗"] },
  { id: "t2", type: "note", date: "[Date]", title: "[Note title]", excerpt: "[A short note from the studio]", body: ["[A short studio note.]"] },
];

const actHref: Record<string, string> = {
  "See the work →": "/works/samsara",
  "See Shadows of Time →": "/works/shadowsoftime",
  "See Timegrapher →": "/works/timegrapher",
};

const tabs: { id: "all" | EntryType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "letter", label: "Letters" },
  { id: "note", label: "Notes" },
  { id: "press", label: "Press" },
  { id: "news", label: "News" },
];

const labels: Record<EntryType, string> = { letter: "Letter", note: "Note", press: "Press", news: "News" };

function toTop() {
  window.scrollTo({ top: 0 });
}

export function LogView() {
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);
  const visible = filter === "all" ? entries : entries.filter((entry) => entry.type === filter);
  const index = entries.findIndex((entry) => entry.id === openId);

  function open(id: string | null) {
    setOpenId(id);
    toTop();
  }

  if (index >= 0) {
    const entry = entries[index];
    const newer = entries[index - 1];
    const older = entries[index + 1];
    return (
      <article className="le" key={entry.id}>
        <button type="button" className="le-back" onClick={() => open(null)}>← All entries</button>
        <div className="le-meta">
          <span className="lg-tag">{labels[entry.type]}</span>
          <span className="lg-d">{entry.date}</span>
        </div>
        <h1 className="le-title">{entry.title}</h1>
        {entry.image ? <div className="le-hero"><img src={entry.image} alt={entry.title} /></div> : null}
        <div className="le-body">
          {entry.body.map((text) => <p key={text} className={text.startsWith("[") ? "ph" : undefined}>{text}</p>)}
        </div>
        {entry.acts?.length ? (
          <div className="le-acts">
            {entry.acts.map((act) => <Pill key={act} href={actHref[act] ?? "#"}>{act}</Pill>)}
          </div>
        ) : null}
        {entry.sent ? <p className="le-sent">{entry.sent}</p> : null}
        <div className="le-sub glass">
          <div>
            <h3>Get the next letter</h3>
            <p>A few times a year: new work, shows, notes.</p>
          </div>
          {joined ? <p className="nld" role="status">Thank you. You’re on the list.</p> : <div className="nlr"><Field onSubmit={() => setJoined(true)} /></div>}
        </div>
        <div className="le-nav">
          <button type="button" className={newer ? undefined : "off"} onClick={() => newer && open(newer.id)}>
            <span>← Newer</span><b>{newer?.title}</b>
          </button>
          <button type="button" className={`r${older ? "" : " off"}`} onClick={() => older && open(older.id)}>
            <span>Older →</span><b>{older?.title}</b>
          </button>
        </div>
      </article>
    );
  }

  return (
    <div className="lg">
      <header className="pg-head ab-rise" style={{ animationDelay: ".6s" }}>
        <div>
          <span className="pg-kick">Letters, notes, press and news</span>
          <h1 className="pg-title">Log</h1>
        </div>
        <Switch
          label="Filter the log"
          value={filter}
          onChange={setFilter}
          options={tabs.map((tab) => ({
            value: tab.id,
            label: tab.label,
            count: String(tab.id === "all" ? entries.length : entries.filter((entry) => entry.type === tab.id).length),
          }))}
        />
      </header>
      <div className="lg-sub ab-rise" style={{ animationDelay: ".7s" }}>
        <span>{visible.length} {visible.length === 1 ? "entry" : "entries"}</span>
        <span>Newest first</span>
      </div>
      <div className="lg-list" key={filter}>
        {visible.map((entry, i) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="lg-row"
            style={{ animationDelay: `${(0.75 + Math.min(i, 10) * 0.05).toFixed(2)}s` }}
            aria-label={`${labels[entry.type]}, ${entry.title}`}
            onClick={(event) => {
              event.preventDefault();
              open(entry.id);
            }}
          >
            <span className="lg-d">{entry.date}</span>
            <span className="lg-tag">{labels[entry.type]}</span>
            <span className="lg-main">
              <span className="lg-t">{entry.title}</span>
              <span className="lg-x">{entry.excerpt}</span>
              {entry.also ? <span className="lg-also">{entry.also}</span> : null}
            </span>
            <span className={`lg-th${entry.image ? "" : " none"}`}>
              {entry.image ? <img src={entry.image} alt="" loading="lazy" /> : null}
            </span>
            <span className="lg-ar" aria-hidden="true">{entry.ext ? "↗" : "→"}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
