import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import Loader from "../Loader.vue";

const meta = {
  title: "Composants/Loader/Loader",
  component: Loader,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    appearance: {
      control: "select",
      options: ["brand", "reverse"],
      description: "appearance of the Loader",
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "size of the Loader",
    },
    labelPosition: {
      control: "select",
      options: ["right", "under"],
      description: "position of the label",
    },
    label: {
      control: "text",
      description: "label of the Loader",
    },
  },
} satisfies Meta<typeof Loader>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { Loader },
    setup: () => ({ args }),
    template,
  });

export const Default: Story = {
  args: {
    appearance: "brand",
    size: "medium",
    labelPosition: "right",
    label: "Chargement...",
  },
  play: async ({ canvas, canvasElement }) => {
    const label = canvas.getByRole("status");
    expect(label).toHaveTextContent("Chargement...");

    const ring = canvasElement.querySelector("svg");
    expect(ring).toHaveAttribute("aria-labelledby", label.id);
    expect(ring).not.toHaveAttribute("aria-hidden");
  },
};

export const WithoutLabel: Story = {
  args: {
    label: undefined,
  },
};

export const Appearance: Story = {
  args: { ...Default.args },
  render: renderTemplate(`
    <div style="display: flex; flex-direction: column; gap: 24px">
      <Loader v-bind="args" appearance="brand" />
      <div style="background: #1f2937; padding: 16px"><Loader v-bind="args" appearance="reverse" /></div>
    </div>
  `),
};

export const AccessibleNameWithoutLabel: Story = {
  tags: ["!autodocs"],
  render: renderTemplate(`
    <div style="background: #1f2937; padding: 16px">
      <Loader appearance="brand" aria-label="Brand loader" />
      <Loader appearance="reverse" aria-label="Reverse loader" />
    </div>
  `),
  play: async ({ canvas, canvasElement }) => {
    expect(canvas.getByLabelText("Brand loader")).toBeInTheDocument();
    expect(canvas.getByLabelText("Reverse loader")).toBeInTheDocument();

    const [firstClipPath, secondClipPath] = canvasElement.querySelectorAll("clipPath");
    expect(firstClipPath.id).not.toBe(secondClipPath.id);
  },
};

export const LabelPosition: Story = {
  args: { ...Default.args },
  render: renderTemplate(`
    <div style="display: flex; gap: 48px">
      <Loader v-bind="args" label-position="right" />
      <Loader v-bind="args" label-position="under" />
    </div>
  `),
};

export const Size: Story = {
  args: { ...Default.args },
  render: renderTemplate(`
    <div style="display: flex; align-items: center; gap: 32px">
      <Loader v-bind="args" size="small" label="Small" />
      <Loader v-bind="args" size="medium" label="Medium" />
      <Loader v-bind="args" size="large" label="Large" />
    </div>
  `),
};
