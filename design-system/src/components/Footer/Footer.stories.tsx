import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "./Footer";

const meta = {
  title: "Patterns/Footer",
  component: Footer,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InView: Story = {
  render: () => (
    <div>
      <div style={{ height: 240 }} />
      <Footer />
    </div>
  ),
};
