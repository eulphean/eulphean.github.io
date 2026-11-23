import type { Preview } from "@storybook/react";
import "../tokens.css";
import "../src/fonts.css";
import "../src/base.css";
import { themeClass, type Mode, type SiteId } from "../src/themes";

const preview: Preview = {
  initialGlobals: {
    site: "art",
    mode: "light",
  },
  globalTypes: {
    site: {
      description: "Site",
      toolbar: {
        title: "Site",
        icon: "category",
        items: [
          { value: "art", title: "Art" },
          { value: "industry", title: "Industry" },
          { value: "studio", title: "Studio" },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      description: "Mode",
      toolbar: {
        title: "Mode",
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
  },
  decorators: [
    (Story, context) => {
      const site = (context.globals.site ?? "art") as SiteId;
      const mode = (context.globals.mode ?? "light") as Mode;
      return (
        <div
          className={themeClass(site, mode)}
          data-site={site}
          style={{
            minHeight: "100vh",
            padding: 32,
            background: "var(--color-surface)",
            color: "var(--color-fg)",
            fontFamily: "var(--font-body)",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
