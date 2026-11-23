import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { children: "Buy · $[Price] ↗" },
};

export const SoldOut: Story = {
  args: { soldOut: true, children: "Sold out" },
};
