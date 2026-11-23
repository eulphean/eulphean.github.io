import type { Meta, StoryObj } from "@storybook/react";
import { Stamp } from "./Stamp";

const meta = {
  title: "Components/Stamp",
  component: Stamp,
} satisfies Meta<typeof Stamp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Resting: Story = {};

export const Pressed: Story = {
  args: { pressed: true },
};
