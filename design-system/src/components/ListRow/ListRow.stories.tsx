import type { Meta, StoryObj } from "@storybook/react";
import { ListRow } from "./ListRow";

const meta = {
  title: "Components/List row",
  component: ListRow,
} satisfies Meta<typeof ListRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Exhibition: Story = {
  args: {
    year: "2025",
    title: "Center Program Biennial Exhibition",
    detail: "Chicago, IL",
  },
};
