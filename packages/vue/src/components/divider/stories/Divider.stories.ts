import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import Divider from "../Divider.vue";

const meta = {
  title: "Composants/Divider/Divider",
  component: Divider,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Orientation of the divider",
    },
    thickness: {
      control: "select",
      options: ["light", "medium", "bold"],
      description: "Thickness of the divider",
    },
    appearance: {
      control: "select",
      options: ["neutral", "inverse", "brand"],
      description: "Color of the divider",
    },
    endPoint: {
      control: "select",
      options: ["round", "square"],
      description: "End point style of the divider",
    },
  },
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { Divider },
    setup: () => ({ args }),
    template,
  });

const columnStyle = "display: flex; flex-direction: column; gap: 20px; justify-content: space-between";

export const Default: Story = {
  args: {
    orientation: "horizontal",
    thickness: "light",
    appearance: "neutral",
  },
  render: renderTemplate(`<div style="height: 100px; width: 500px"><Divider v-bind="args" /></div>`),
  play: async ({ canvas }) => {
    expect(canvas.getByRole("separator").tagName).toBe("HR");
  },
};

export const Brand: Story = {
  args: {
    orientation: "horizontal",
    thickness: "light",
    appearance: "brand",
  },
  render: Default.render,
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    thickness: "light",
    appearance: "neutral",
  },
  render: renderTemplate(`
    <div style="${columnStyle}; width: 250px">
      <Divider orientation="horizontal" />
      <div style="height: 100px; margin: 0 auto"><Divider v-bind="args" /></div>
    </div>
  `),
  play: async ({ canvas }) => {
    const [, verticalDivider] = canvas.getAllByRole("separator");
    expect(verticalDivider).toHaveAttribute("aria-orientation", "vertical");
  },
};

export const Sizes: Story = {
  args: {
    orientation: "horizontal",
    appearance: "neutral",
  },
  render: renderTemplate(`
    <div style="${columnStyle}; width: 500px">
      <Divider v-bind="args" thickness="light" />
      <Divider v-bind="args" thickness="medium" />
      <Divider v-bind="args" thickness="bold" />
    </div>
  `),
};

export const SquaredEnd: Story = {
  args: {
    orientation: "horizontal",
    appearance: "neutral",
    endPoint: "square",
  },
  render: renderTemplate(`
    <div style="${columnStyle}; width: 500px"><Divider v-bind="args" thickness="bold" /></div>
  `),
};

export const InverseColor: Story = {
  args: {
    orientation: "horizontal",
    appearance: "inverse",
  },
  render: renderTemplate(`
    <div style="background-color: var(--background-brand-pressed); width: 500px; padding: 20px">
      <div style="${columnStyle}; width: 100%">
        <Divider v-bind="args" thickness="light" />
        <Divider v-bind="args" thickness="medium" />
        <Divider v-bind="args" thickness="bold" />
      </div>
    </div>
  `),
};
