import { useState } from "react";
import { HolographicCard, Switch } from "@amay/design-system";
import type { Tile } from "../lib/media";
import { go } from "../lib/navigate";
import { CardGrid, CardTile } from "./CardGrid";

type WorksViewProps = {
  works: Tile[];
  exhibitions: Tile[];
};

function open(tile: Tile) {
  if (!tile.href) return;
  if (tile.external) window.open(tile.href, "_blank", "noreferrer");
  else go(tile.href);
}

export function WorksView({ works, exhibitions }: WorksViewProps) {
  const [tab, setTab] = useState("works");
  const worksTab = tab === "works";
  const tiles = worksTab ? works : exhibitions;

  return (
    <div className="works">
      <header className="pg-head">
        <div>
          <span className="pg-kick">{worksTab ? "Each work, and where it was shown" : "Each exhibition, and the works in it"}</span>
          <h1 className="pg-title">{worksTab ? "Works" : "Exhibitions"}</h1>
        </div>
        <Switch
          label="Show works or exhibitions"
          value={tab}
          onChange={setTab}
          options={[
            { value: "works", label: "Works", count: String(works.length) },
            { value: "exhibitions", label: "Exhibitions", count: String(exhibitions.length) },
          ]}
        />
      </header>
      <CardGrid key={tab}>
        {tiles.map((tile, index) => (
          <CardTile key={tile.key} delay={`${((worksTab ? 0.62 : 0.08) + Math.min(index, 8) * 0.07).toFixed(2)}s`}>
            <HolographicCard
              title={tile.title}
              lines={[tile.year, tile.medium].filter(Boolean)}
              image={tile.image || undefined}
              imageAlt={tile.title}
              onOpen={tile.href ? () => open(tile) : undefined}
            />
          </CardTile>
        ))}
      </CardGrid>
    </div>
  );
}
