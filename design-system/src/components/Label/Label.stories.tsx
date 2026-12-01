import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button/Button";
import { Label } from "./Label";

const meta = {
  title: "Components/Label",
  component: Label,
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

function Stage() {
  const [playId, setPlayId] = useState(0);

  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 28, paddingTop: 48 }}>
      <Button onClick={() => setPlayId((id) => id + 1)}>Play label</Button>
      <div style={{ width: "min(900px, 100%)" }}>
        <p
          style={{
            margin: 0,
            textAlign: "center",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(26px, 2.5vw, 38px)",
            lineHeight: 1.18,
          }}
        >
          “The cycle of creation and consumption has no exit, only moments of noticing.”
        </p>
        <Label playId={playId} delay={0.8}>Amay Kataria</Label>
      </div>
    </div>
  );
}

function EnterStage() {
  const [playId, setPlayId] = useState(0);

  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 28, padding: 80 }}>
      <Button onClick={() => setPlayId((id) => id + 1)}>Play flap</Button>
      <Label key={playId} variant="flap" className="is-playing" playId={playId}>
        ENTER
      </Label>
    </div>
  );
}

export const Signature: Story = {
  args: { children: "Amay Kataria" },
  render: () => <Stage />,
};

export const Enter: Story = {
  args: { children: "ENTER", variant: "flap" },
  render: () => <EnterStage />,
};
