import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import Icon from "../Icon.vue";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../IconMap";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);
const STORY_ICON_TARGET = "icon-story-target";

const getStoryIconSvg = (canvasElement: HTMLElement): SVGSVGElement | null =>
  canvasElement.querySelector(`[data-testid="${STORY_ICON_TARGET}"] svg`);

const listStyle = { display: "flex", flexDirection: "column", flexWrap: "wrap", gap: "10px", height: "700px" };
const itemStyle = { display: "flex", alignItems: "center", gap: "5px", border: "1px solid #ccc", padding: "5px" };

const meta = {
  title: "Composants/Icon",
  component: Icon,
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: "select",
      options: [...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
      description: "Nom de l’icône à afficher",
    },
    appearance: {
      control: "select",
      options: ["outlined", "filled"],
      description: "Apparence de l’icône (pour les icônes togglables)",
    },
    size: {
      control: { type: "number", min: 20, step: 1 },
      description: "Taille de l’icône en pixels",
    },
    color: {
      control: "color",
      description: "Couleur de l’icône",
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "add",
    size: 20,
    appearance: "outlined",
  },
  render: (args) => ({
    components: { Icon },
    setup: () => ({ args }),
    template: `<Icon color="var(--content-primary)" v-bind="args" :aria-label="args.name" />`,
  }),
};

export const DecorativeIcon: Story = {
  args: {
    name: "add",
    size: 20,
    appearance: "outlined",
  },
  render: (args) => ({
    components: { Icon },
    setup: () => ({ args }),
    template: `<div data-testid="${STORY_ICON_TARGET}"><Icon v-bind="args" /></div>`,
  }),
  play: async ({ canvasElement }) => {
    const iconSvg = getStoryIconSvg(canvasElement);

    expect(iconSvg).toHaveAttribute("aria-hidden", "true");
    expect(iconSvg).toHaveAttribute("width", "20");
    await waitFor(() => expect(iconSvg?.querySelector("path")).toBeInTheDocument());
  },
};

export const SemanticIcon: Story = {
  args: {
    name: "add",
    size: 20,
    appearance: "outlined",
  },
  render: (args) => ({
    components: { Icon },
    setup: () => ({ args }),
    template: `
      <div data-testid="${STORY_ICON_TARGET}">
        <Icon v-bind="args" aria-label="Add item" :aria-hidden="false" />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const iconSvg = getStoryIconSvg(canvasElement);

    expect(iconSvg).toHaveAttribute("aria-label", "Add item");
    expect(iconSvg).not.toHaveAttribute("aria-hidden", "true");
  },
};

export const TogglableAppearance: Story = {
  tags: ["!autodocs"],
  args: {
    name: "add-circle",
  },
  render: (args) => ({
    components: { Icon },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; gap: 8px">
        <Icon v-bind="args" data-testid="default" />
        <Icon v-bind="args" appearance="outlined" data-testid="outlined" />
        <Icon v-bind="args" appearance="filled" data-testid="filled" />
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    const getContent = (testId: string) => canvas.getByTestId(testId).innerHTML;

    await waitFor(() => {
      expect(getContent("outlined")).not.toBe("");
      expect(getContent("filled")).not.toBe("");
    });
    expect(getContent("default")).toBe(getContent("outlined"));
    expect(getContent("filled")).not.toBe(getContent("outlined"));
  },
};

export const RegularIcons: Story = {
  args: {
    name: "add",
    size: 20,
  },
  render: (args) => ({
    components: { Icon },
    setup: () => ({ args, RegularIconIds, listStyle, itemStyle }),
    template: `
      <div :style="listStyle">
        <div v-for="iconName in RegularIconIds" :key="iconName" :style="itemStyle">
          <Icon v-bind="args" :name="iconName" :aria-label="iconName" />
          <span>{{ iconName }}</span>
        </div>
      </div>
    `,
  }),
};

export const TogglableIcons: Story = {
  args: {
    name: "add",
    size: 20,
  },
  render: (args) => ({
    components: { Icon },
    setup: () => ({ args, TogglableIconIds, listStyle, itemStyle }),
    template: `
      <div :style="listStyle">
        <div v-for="iconName in TogglableIconIds" :key="iconName" :style="itemStyle">
          <Icon v-bind="args" :name="iconName" :aria-label="iconName" />
          <Icon v-bind="args" :name="iconName" appearance="filled" :aria-label="iconName + '-filled'" />
          <span>{{ iconName }}</span>
        </div>
      </div>
    `,
  }),
};
