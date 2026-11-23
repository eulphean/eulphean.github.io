import type { Meta, StoryObj } from "@storybook/react";
import { useCallback, useState } from "react";
import { Button } from "../Button/Button";
import { SplitTransition } from "./Split";

const meta = {
  title: "Patterns/Split",
  component: SplitTransition,
} satisfies Meta<typeof SplitTransition>;

export default meta;
type Story = StoryObj<typeof meta>;

function Stage() {
  const [playId, setPlayId] = useState(0);
  const [view, setView] = useState<"cover" | "works">("cover");
  const [busy, setBusy] = useState(false);
  const onSwap = useCallback(() => {
    setView((current) => (current === "cover" ? "works" : "cover"));
  }, []);
  const onDone = useCallback(() => setBusy(false), []);

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <Button
        onClick={() => {
          if (busy) return;
          setBusy(true);
          setPlayId((id) => id + 1);
        }}
      >
        {busy ? "Playing" : "Play split"}
      </Button>
      <SplitTransition playId={playId} onSwap={onSwap} onDone={onDone}>
        <div style={{ minHeight: 420, display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontSize: 72 }}>
          {view === "cover" ? "[Cover]" : "[Works]"}
        </div>
      </SplitTransition>
    </div>
  );
}

export const Play: Story = {
  args: { playId: 0, children: null },
  render: () => <Stage />,
};
