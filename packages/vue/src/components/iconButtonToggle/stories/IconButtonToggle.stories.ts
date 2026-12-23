import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor } from "storybook/test";
import { ref } from "vue";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import { TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import IconButtonToggle from "../IconButtonToggle.vue";

const meta = {
  title: "Composants/IconButtonToggle",
  id: "IconButtonToggle",
  component: IconButtonToggle,
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: "select",
      options: Object.keys(TogglableIconsList),
      description: "Nom de l’icône à afficher",
    },
    selected: {
      control: "boolean",
      description: "Indique si le bouton est sélectionné, à lier avec v-model:selected",
    },
    defaultSelected: {
      control: "boolean",
      description: "Indique si le bouton est sélectionné au départ, sans v-model:selected",
    },
    appearance: {
      control: "select",
      options: ["brand", "neutral"],
    },
    hierarchy: {
      control: "select",
      options: ["primary", "secondary", "text", "transparent"],
    },
    isCritical: {
      control: "boolean",
    },
    isReversed: {
      control: "boolean",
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
  },
  args: { onClick: fn(), "onUpdate:selected": fn() },
  render: (args) => ({
    components: { IconButtonToggle },
    setup: () => ({ args }),
    template: `<IconButtonToggle v-bind="args" aria-label="icon button toggle aria label" />`,
  }),
} satisfies Meta<typeof IconButtonToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "settings",
    size: "m",
    disabled: false,
    compactSpacing: false,
    defaultSelected: false,
  },
  play: async ({ canvas, args }) => {
    const iconButton = canvas.getByRole("button", { name: "icon button toggle aria label" });
    await waitFor(() => expect(iconButton.querySelector("path")).toBeInTheDocument());
    const outlinedIcon = iconButton.innerHTML;
    expect(iconButton).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(iconButton);
    expect(args.onClick).toHaveBeenCalledTimes(1);
    expect(args["onUpdate:selected"]).toHaveBeenCalledWith(true);
    expect(iconButton).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => {
      expect(iconButton.querySelector("path")).toBeInTheDocument();
      expect(iconButton.innerHTML).not.toBe(outlinedIcon);
    });
    iconButton.blur();
  },
};

export const Model: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { IconButtonToggle },
    setup: () => ({ args, selected: ref(true) }),
    template: `
      <IconButtonToggle v-bind="args" v-model:selected="selected" aria-label="Toggle" />
      <button @click="selected = !selected">Toggle from the parent</button>
    `,
  }),
  play: async ({ canvas }) => {
    const iconButton = canvas.getByRole("button", { name: "Toggle" });
    expect(iconButton).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Toggle from the parent" }));
    expect(iconButton).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(iconButton);
    expect(iconButton).toHaveAttribute("aria-pressed", "true");
  },
};

export const Sizing: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { IconButtonToggle },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; gap: 8px">
        <IconButtonToggle v-bind="args" size="s" aria-label="Petit bouton" />
        <IconButtonToggle v-bind="args" size="m" aria-label="Bouton moyen" />
        <IconButtonToggle v-bind="args" size="l" aria-label="Grand bouton" />
      </div>
    `,
  }),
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
