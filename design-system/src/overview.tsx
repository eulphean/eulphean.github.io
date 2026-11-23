import { Button } from "./components/Button/Button";
import { Field } from "./components/Field/Field";
import { Link } from "./components/Link/Link";
import { ListRow } from "./components/ListRow/ListRow";
import { Pill } from "./components/Pill/Pill";
import { Switch } from "./components/Switch/Switch";
import { Tag } from "./components/Tag/Tag";

const row = { display: "flex", flexWrap: "wrap" as const, gap: 16, alignItems: "center" };
const label = {
  width: "100%",
  fontFamily: "var(--font-label)",
  fontSize: 10,
  letterSpacing: "0.14em",
  textTransform: "uppercase" as const,
  color: "var(--color-fg-muted)",
};

export function Overview() {
  return (
    <div style={{ display: "grid", gap: 28, maxWidth: 720 }}>
      <div style={row}>
        <span style={label}>Link</span>
        <Link href="#about">About</Link>
        <Link href="mailto:studio@amaykataria.com">studio@amaykataria.com</Link>
      </div>
      <div style={row}>
        <span style={label}>Pill</span>
        <Pill href="#bio">Read the longer bio →</Pill>
        <Pill detail="©2026">Amay Kataria</Pill>
      </div>
      <div style={row}>
        <span style={label}>Switch</span>
        <Switch
          label="Works or exhibitions"
          defaultValue="works"
          options={[
            { value: "works", label: "Works" },
            { value: "exhibitions", label: "Exhibitions" },
          ]}
        />
      </div>
      <div style={row}>
        <span style={label}>Button</span>
        <Button>Buy · $[Price] ↗</Button>
        <Button soldOut>Sold out</Button>
      </div>
      <div style={row}>
        <span style={label}>Field</span>
        <Field />
      </div>
      <div style={row}>
        <span style={label}>Tag</span>
        <Tag>Letter</Tag>
        <Tag>Press</Tag>
      </div>
      <div>
        <span style={{ ...label, display: "block", marginBottom: 10 }}>List row</span>
        <ListRow year="2025" title="Center Program Biennial Exhibition" detail="Chicago, IL" />
      </div>
    </div>
  );
}
