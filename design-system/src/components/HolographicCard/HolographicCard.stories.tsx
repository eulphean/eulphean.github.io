import type { Meta, StoryObj } from "@storybook/react";
import { HolographicCard } from "./HolographicCard";

const meta = {
  title: "Components/Holographic card",
  component: HolographicCard,
  args: { title: "[Work]", onOpen: () => {} },
} satisfies Meta<typeof HolographicCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Work: Story = {
  args: {
    title: "[Work]",
    lines: ["[Year]", "[Medium]"],
  },
};

export const Portrait: Story = {
  args: {
    title: "[Work]",
    lines: ["[Year]", "[Medium]"],
    shape: "portrait",
  },
};

export const Sold: Story = {
  args: {
    title: "[Edition]",
    price: "$[Price]",
    lines: ["[Edition line]"],
    status: "sold",
  },
};

export const Grid: Story = {
  args: { title: "[Work]" },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "flex-start" }}>
      <HolographicCard title="[Work]" lines={["[Year]", "[Medium]"]} size={0.72} />
      <HolographicCard title="[Work]" lines={["[Year]", "[Medium]"]} size={0.72} />
      <HolographicCard title="[Edition]" price="$[Price]" lines={["[Edition line]"]} size={0.72} />
    </div>
  ),
};
