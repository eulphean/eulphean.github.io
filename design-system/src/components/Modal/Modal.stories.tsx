import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button/Button";
import { Field } from "../Field/Field";
import { Tag } from "../Tag/Tag";
import { Modal } from "./Modal";
import "../../glass.css";

const meta = {
  title: "Patterns/Modal",
  component: Modal,
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

function LogStory() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open [Entry title]</Button>
      <Modal open={open} label="[Entry title]" onClose={() => setOpen(false)}>
        <article>
          <div className="entry-meta">
            <Tag>Letter</Tag>
            <span className="entry-date">[Date]</span>
          </div>
          <h1 className="entry-title">[Entry title]</h1>
          <div className="entry-body">
            <p>[The entry.]</p>
          </div>
          <div className="entry-sub glass">
            <div>
              <h3>Get the next letter</h3>
              <p>A few times a year: new work, shows, notes.</p>
            </div>
            <Field />
          </div>
          <div className="entry-nav">
            <button type="button">
              <span>← Newer</span>
              <b>[Newer entry]</b>
            </button>
            <button type="button" className="is-next">
              <span>Older →</span>
              <b>[Older entry]</b>
            </button>
          </div>
        </article>
      </Modal>
    </>
  );
}

function ShopStory() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open [Edition]</Button>
      <Modal open={open} wide label="[Edition]" onClose={() => setOpen(false)}>
        <article>
          <div className="entry-meta">
            <Tag>Edition</Tag>
            <span className="entry-date">$[Price]</span>
          </div>
          <h1 className="entry-title">[Edition]</h1>
          <div className="entry-body">
            <p>[Edition line]</p>
          </div>
          <Button>Buy · $[Price] ↗</Button>
        </article>
      </Modal>
    </>
  );
}

export const Log: Story = {
  args: { open: false, label: "[Entry title]", onClose: () => undefined, children: null },
  render: () => <LogStory />,
};

export const Shop: Story = {
  args: { open: false, label: "[Edition]", onClose: () => undefined, children: null },
  render: () => <ShopStory />,
};
