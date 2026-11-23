import type { Meta, StoryObj } from "@storybook/react";
import { artMotion } from "./themes/art";

const swatches = [
  ["Surface", "var(--color-surface)"],
  ["Surface alt", "var(--color-surface-alt)"],
  ["Ink", "var(--color-fg)"],
  ["Soft ink", "var(--color-fg-soft)"],
  ["Muted", "var(--color-fg-muted)"],
  ["Accent", "var(--color-accent)"],
  ["Gold", "var(--color-accent-fill)"],
  ["Chip", "var(--color-chip-bg)"],
];

function Foundations() {
  return (
    <div style={{ display: "grid", gap: 32 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 16 }}>
        {swatches.map(([name, color]) => (
          <div key={name}>
            <div
              style={{
                height: 56,
                borderRadius: 12,
                background: color,
                boxShadow: "inset 0 0 0 1px var(--color-border)",
              }}
            />
            <div style={{ marginTop: 8, fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.08em" }}>
              {name}
            </div>
          </div>
        ))}
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 64, lineHeight: 0.95, fontWeight: 400 }}>
          Cormorant Garamond
        </div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 18 }}>Instrument Sans, the body face.</p>
        <p style={{ fontFamily: "var(--font-label)", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          DM Mono, the label face
        </p>
      </div>
      <pre style={{ fontFamily: "var(--font-label)", fontSize: 12, whiteSpace: "pre-wrap" }}>
        {JSON.stringify(artMotion, null, 2)}
      </pre>
    </div>
  );
}

const meta = {
  title: "Foundations/Art theme",
  component: Foundations,
} satisfies Meta<typeof Foundations>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tokens: Story = {};
