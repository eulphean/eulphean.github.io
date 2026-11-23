import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Controls } from "./Controls";
import { LogPeek } from "../LogPeek/LogPeek";

const meta = {
  title: "Patterns/Nav",
  component: Controls,
} satisfies Meta<typeof Controls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ControlsRail: Story = {
  args: { variant: "rail", time: "[Time]" },
};

export const ControlsBar: Story = {
  args: { variant: "bar", time: "[Time]" },
};

export const ControlsWithLog: Story = {
  args: { variant: "rail", time: "[Time]" },
  render: function WithLog(args) {
    const [open, setOpen] = useState(true);
    return (
      <div style={{ display: "flex", alignItems: "flex-end", gap: 28 }}>
        <Controls {...args} logOpen={open} onLog={() => setOpen((value) => !value)} />
        <LogPeek open={open} time={args.time} onClose={() => setOpen(false)} />
      </div>
    );
  },
};
