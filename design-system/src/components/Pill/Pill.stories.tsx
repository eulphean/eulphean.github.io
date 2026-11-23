import type { Meta, StoryObj } from "@storybook/react";
import { Pill } from "./Pill";

const meta = {
  title: "Components/Pill",
  component: Pill,
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Action: Story = {
  args: {
    href: "#bio",
    children: "Read the longer bio →",
    detail: "Hello",
    orientation: "vertical"
  },
};

export const Name: Story = {
  args: { children: "Amay Kataria", detail: "©2026" },
};

export const NameVertical: Story = {
  args: { children: "Amay Kataria", detail: "©2026", orientation: "vertical" },
};
