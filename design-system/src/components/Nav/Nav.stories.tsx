import type { Meta, StoryObj } from "@storybook/react";
import { Nav } from "./Nav";

const meta = {
  title: "Patterns/Nav",
  component: Nav,
} satisfies Meta<typeof Nav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rail: Story = {
  args: { variant: "rail" },
};

export const RailOpen: Story = {
  args: { variant: "rail", defaultOpen: true, current: "works" },
};

export const Bar: Story = {
  args: { variant: "bar", current: "works" },
};
