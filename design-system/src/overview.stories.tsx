import type { Meta, StoryObj } from "@storybook/react";
import { Overview } from "./overview";

const meta = {
  title: "Components/Overview",
  component: Overview,
} satisfies Meta<typeof Overview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {};
