import { useState } from "react";
import { HolographicCard, Link, ListRow, Pill, Switch } from "@amay/design-system";
import headshot from "../assets/about/headshot.jpg";
import cv from "../data/cv.json";

const tabs = Object.keys(cv) as (keyof typeof cv)[];

export function AboutView() {
  const [panel, setPanel] = useState("about");
  const [cvTab, setCvTab] = useState(tabs[0]);
  const rows = cv[cvTab];
  const about = panel === "about";

  return (
    <div className="ab">
      <header className="pg-head ab-rise" style={{ animationDelay: ".6s" }}>
        <div>
          <span className="pg-kick">{about ? "The artist, in brief" : "Why the work is made"}</span>
          <h1 className="pg-title" id="ab-h">{about ? "About" : "Statement"}</h1>
        </div>
        <Switch
          label="Show about or statement"
          value={panel}
          onChange={setPanel}
          options={[
            { value: "about", label: "About" },
            { value: "statement", label: "Statement" },
          ]}
        />
      </header>
      <section className="ab-hero" aria-labelledby="ab-h">
        <div className="ab-card ab-rise" style={{ animationDelay: ".7s" }}>
          <HolographicCard
            shape="portrait"
            title="Amay Kataria"
            lines={["b. 1990, New Delhi", "Lives and works in Chicago, USA"]}
            image={headshot.src}
            imageAlt=""
          />
        </div>
        <div className="ab-copy ab-rise" role="tabpanel" style={{ animationDelay: ".8s" }}>
          {about ? (
            <div className="ab-swap" key="about">
              <p className="ab-p">Amay Kataria (b. 1990) is a Chicago-based new media artist who uses video, sculpture, installation, and custom software to explore the tension between human existence and our fast-paced digital world. His work examines aspects of contemporary life—isolation versus connection, the impact of digital tools on human relationships, and a search for the present moment in an accelerating culture. Through his practice, he invites audiences to slow down and reflect on their own experiences of time, memory, and social bonds.</p>
              <p className="ab-p soft">He holds an MFA in Art &amp; Technology Studies from the School of the Art Institute of Chicago. His work has been shown at Hyde Park Art Center, Mana Contemporary, MU Gallery, Stasjon K (Norway) and the Athens Digital Arts Festival, with residencies at Art Center Nabi (Seoul), Mana Contemporary and Stasjon K.</p>
              <div className="ab-acts">
                <Pill href="#cv">Read the longer bio →</Pill>
                <Pill href="/press-kit/">Press kit ↓</Pill>
              </div>
            </div>
          ) : (
            <div className="ab-swap" key="statement">
              <p className="ab-quote"><span className="q">“</span>I don't seek to moralize technology. Instead, I want to repurpose these digital mediums into encounters for human connection.<span className="q">”</span></p>
              <p className="ab-p soft">My creative practice investigates the widening chasm between technological acceleration and human evolution. While technology progresses exponentially, our biological and psychological evolution maintains its natural pace. Doesn’t this misalignment manifest in our lives through digital fatigue, social alienation, and cognitive overload? Perhaps, these new advancements have put an unprecedented pressure on humanity to adapt at an unnatural speed, while forcing an evolution that stands in stark contrast to the gradual process Darwin observed in his studies. Therefore, through my art practice, I’m exploring alternative paths that critique this divide, which is gradually corroding our human condition.</p>
              <p className="ab-p soft">As a new-media artist working with industrial tools like 3D printing, computer graphics, and software engineering, I don't seek to moralize technology. Instead, I want to repurpose these digital mediums into encounters for human connection and self-discovery. My creative interventions attempt to create contemplative spaces where audiences can step back from the deluge, reconnect with their essential humanity, and discover meaningful connections with others. Within these works, participants may glimpse deeper truths about themselves and their place in our rapidly evolving world.</p>
              <div className="ab-acts">
                <Pill href="#statement">Read the full statement →</Pill>
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="ab-cv" id="cv" aria-labelledby="ab-cv">
        <div>
          <h2 id="ab-cv">CV</h2>
          <div className="ab-tabs" role="tablist" aria-label="CV sections">
            {tabs.map((tab) => (
              <Link
                key={tab}
                href={`#${tab}`}
                count={String(cv[tab].length)}
                className={`ab-tab${tab === cvTab ? " is-selected" : ""}`}
                role="tab"
                aria-selected={tab === cvTab}
                onClick={(event) => {
                  event.preventDefault();
                  setCvTab(tab);
                }}
              >
                {tab}
              </Link>
            ))}
          </div>
          <div className="ab-cvpdf">
            <Pill href="/cv/Amay-Kataria-CV.pdf">Full CV (PDF) ↓</Pill>
          </div>
        </div>
        <div className="ab-rowwrap">
          <div className="ab-rows" role="tabpanel" tabIndex={0} aria-label={`${cvTab}, scroll for more`} key={cvTab}>
            {rows.map((row) => (
              <ListRow key={`${row.y}-${row.t}`} year={row.y} title={row.t} detail={row.p} />
            ))}
          </div>
          <span className="ab-more" aria-hidden="true">
            {rows.length > 7 ? `${rows.length} entries · scroll the list for more` : `${rows.length} entries`}
          </span>
        </div>
      </section>
    </div>
  );
}
