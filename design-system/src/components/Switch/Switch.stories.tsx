import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Switch } from "./Switch";

const options = [
  { value: "works", label: "Works" },
  { value: "exhibitions", label: "Exhibitions" },
];

const meta = {
  title: "Components/Switch",
  component: Switch,
  args: {
    label: "Works or exhibitions",
    options,
    defaultValue: "works",
    onChange: fn(),
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WorksAndExhibitions: Story = {};
