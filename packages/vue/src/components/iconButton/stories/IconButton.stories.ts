import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";

import { expectLogWarn, focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import IconButton from "../IconButton.vue";

import IconButtonVariantGrid from "./IconButtonVariantGrid.vue";

const iconIds = [...Object.keys(RegularIconsList), ...Object.keys(TogglableIconsList)].sort((a, b) =>
  a.localeCompare(b),
);

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { IconButton },
    setup: () => ({ args }),
    template,
  });

const meta = {
  title: "Composants/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: "select",
      options: iconIds,
      description: "Nom de l’icône à afficher",
    },
    appearance: {
      control: "select",
      options: ["brand", "neutral"],
    },
    hierarchy: {
      control: "select",
      options: ["primary", "secondary", "text", "transparent"],
    },
    isCritical: { control: "boolean" },
    isReversed: { control: "boolean" },
    iconAppearance: {
      control: "select",
      options: ["outlined", "filled"],
      description: "Apparence de l’icône (togglable)",
    },
    size: {
      control: "select",
      options: ["s", "m", "l"],
    },
    compactSpacing: {
      control: "boolean",
      description: "Utiliser un espacement compact",
    },
    disabled: {
      control: "boolean",
    },
    badgeContent: {
      control: "select",
      options: ["number", "icon", "empty"],
      description: "Type de contenu du badge",
    },
    badgeIcon: {
      control: "select",
      options: iconIds,
      description: "Nom de l’icône à afficher sur le badge",
    },
    badgeCount: {
      control: "number",
      description: "Nombre à afficher dans le badge",
    },
    badgeType: {
      control: "select",
      options: ["brand", "neutral", "indicator"],
      description: "Type de badge",
    },
  },
  args: { onClick: fn() },
  render: (args) => ({
    components: { IconButton },
    setup: () => ({ args }),
    template: `<IconButton aria-label="Ouvrir les paramètres" v-bind="args" />`,
  }),
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "settings",
    size: "m",
    iconAppearance: "outlined",
    disabled: false,
    compactSpacing: false,
  },
  play: async ({ canvas, args }) => {
    const iconButton = canvas.getByRole("button", { name: "Ouvrir les paramètres" });

    expect(iconButton.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    await userEvent.click(iconButton);
    expect(args.onClick).toHaveBeenCalledTimes(1);
    iconButton.blur();
  },
};

export const Variants: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" hierarchy="primary" aria-label="Primary" />
      <IconButton v-bind="args" hierarchy="secondary" aria-label="Secondary" />
      <IconButton v-bind="args" hierarchy="text" aria-label="Text" />
      <IconButton v-bind="args" hierarchy="transparent" aria-label="Transparent" />
      <IconButton v-bind="args" hierarchy="primary" is-critical aria-label="Danger" />
      <IconButton v-bind="args" appearance="neutral" hierarchy="transparent" aria-label="Neutral" />
      <div style="background-color: var(--background-inverse)">
        <IconButton v-bind="args" hierarchy="transparent" is-reversed aria-label="Reverse" />
      </div>
    </div>
  `),
};

export const FigmaVariantGrid: Story = {
  args: {
    name: "settings",
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  render: () => ({
    components: { IconButtonVariantGrid },
    template: `<IconButtonVariantGrid />`,
  }),
};

export const ButtonAppearance: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="display: flex; flex-direction: column; gap: 12px">
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <IconButton v-bind="args" appearance="brand" hierarchy="primary" aria-label="Brand primary" />
        <IconButton v-bind="args" appearance="brand" hierarchy="secondary" aria-label="Brand secondary" />
        <IconButton v-bind="args" appearance="brand" hierarchy="text" aria-label="Brand text" />
        <IconButton v-bind="args" appearance="brand" hierarchy="transparent" aria-label="Brand transparent" />
        <IconButton v-bind="args" appearance="brand" hierarchy="primary" is-critical aria-label="Critical" />
      </div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <IconButton v-bind="args" appearance="neutral" hierarchy="primary" aria-label="Neutral primary" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="secondary" aria-label="Neutral secondary" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="text" aria-label="Neutral text" />
        <IconButton v-bind="args" appearance="neutral" hierarchy="transparent" aria-label="Neutral transparent" />
      </div>
      <div style="background: var(--background-inverse); display: inline-flex; padding: 8px">
        <IconButton v-bind="args" appearance="brand" hierarchy="transparent" is-reversed aria-label="Reversed" />
      </div>
    </div>
  `),
};

export const IconAppearances: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" icon-appearance="outlined" aria-label="Outlined" />
      <IconButton v-bind="args" icon-appearance="filled" aria-label="Filled" />
    </div>
  `),
};

export const Sizing: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="display: flex; gap: 8px">
      <IconButton v-bind="args" size="s" aria-label="Petit bouton" />
      <IconButton v-bind="args" size="m" aria-label="Bouton moyen" />
      <IconButton v-bind="args" size="l" aria-label="Grand bouton" />
    </div>
  `),
  play: async ({ canvas }) => {
    expect(canvas.getAllByRole("button").map(({ clientHeight }) => clientHeight)).toEqual([24, 32, 40]);
  },
};

export const CompactSizing: Story = {
  args: {
    ...Default.args,
    compactSpacing: true,
  },
  render: Sizing.render,
  play: async ({ canvas }) => {
    expect(canvas.getAllByRole("button").map(({ clientHeight }) => clientHeight)).toEqual([16, 20, 24]);
  },
};

export const WithBadge: Story = {
  args: {
    ...Default.args,
    badgeContent: "number",
    badgeCount: 1,
    badgeType: "brand",
  },
  play: async ({ canvas }) => {
    expect(canvas.getByTestId("badge")).toHaveTextContent("1");
    expect(canvas.getByRole("button", { name: "Ouvrir les paramètres" })).toBeVisible();
  },
};

export const InvalidIcon: Story = {
  tags: ["!autodocs"],
  args: {
    name: "not-an-icon",
  },
  beforeEach: expectLogWarn('IconButton: Invalid icon name "not-an-icon"'),
  play: async ({ canvas }) => {
    expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const KeyboardInteraction: Story = {
  args: {
    ...Default.args,
  },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole("button");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(args.onClick).toHaveBeenCalledTimes(2);
    button.blur();
  },
};
