import type { Meta, StoryObj } from "@storybook/react";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const About: Story = {
  args: { href: "#about", children: "About" },
};

export const Email: Story = {
  args: { href: "mailto:studio@amaykataria.com", children: "studio@amaykataria.com" },
};

export const Exhibitions: Story = {
  args: { href: "#cv", children: "Exhibitions", count: "[n]" },
};
