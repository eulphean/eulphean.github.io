import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Field } from "./Field";

const meta = {
  title: "Components/Field",
  component: Field,
  args: { onSubmit: fn() },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Newsletter: Story = {};
