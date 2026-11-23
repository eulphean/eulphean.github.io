import type { Meta, StoryObj } from "@storybook/react";
import { LogPeek } from "./LogPeek";

const meta = {
  title: "Patterns/Log peek",
  component: LogPeek,
} satisfies Meta<typeof LogPeek>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: { open: true, time: "[Time]" },
};
