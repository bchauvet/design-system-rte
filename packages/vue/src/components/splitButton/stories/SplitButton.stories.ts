import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import SplitButton from "../SplitButton.vue";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);
const iconNames = ["", ...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b));

const meta = {
  title: "Composants/SplitButton",
  id: "SplitButton",
  component: SplitButton,
  tags: ["autodocs"],
  argTypes: {
    appearance: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["s", "m", "l"] },
    compactSpacing: { control: "boolean" },
    position: { control: "select", options: ["bottom-start", "bottom-end", "top-start", "top-end"] },
    disabled: { control: "boolean" },
    icon: { control: "select", options: iconNames, description: "Nom de l’icône à afficher" },
    badgeContent: { control: "select", options: ["number", "icon", "empty"] },
    badgeType: { control: "select", options: ["brand", "neutral", "indicator"] },
    badgeIcon: { control: "select", options: iconNames },
    showBadge: { control: "boolean" },
    badgeCount: { control: "number" },
    badgeSize: { control: "select", options: ["xs", "s", "m", "l"] },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof SplitButton>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultOptions = [1, 2, 3].map((index) => ({
  id: `option-${index}`,
  label: `Option ${index}`,
  onClick: fn(),
}));

const renderVariants =
  (variants: object[], style = "display: flex; gap: 16px"): Story["render"] =>
  (args) => ({
    components: { SplitButton },
    setup: () => ({ args, variants }),
    template: `
      <div style="${style}">
        <SplitButton v-for="(variant, index) in variants" :key="index" v-bind="{ ...args, ...variant }" />
      </div>
    `,
  });

export const Default: Story = {
  args: {
    appearance: "primary",
    label: "Button Label",
    compactSpacing: false,
    position: "bottom-start",
    disabled: false,
    ariaLabelRight: "Open menu",
    options: defaultOptions,
  },
};

export const Appearance: Story = {
  args: { ...Default.args },
  render: renderVariants([{ appearance: "primary" }, { appearance: "secondary" }]),
};

export const Size: Story = {
  args: { ...Default.args },
  render: renderVariants([{ size: "s" }, { size: "m" }, { size: "l" }]),
};

export const CompactSpacing: Story = {
  args: { ...Default.args, compactSpacing: true },
  render: Size.render,
};

export const Position: Story = {
  args: { ...Default.args },
  render: (args) => ({
    components: { SplitButton },
    setup: () => ({ args, positions: ["top-end", "top-start", "bottom-end", "bottom-start"] }),
    template: `
      <div style="display: flex; justify-content: center; align-items: center; min-height: 600px">
        <div style="display: grid; grid-template-columns: 2fr 2fr; gap: 24px">
          <SplitButton v-for="position in positions" :key="position" v-bind="args" :position="position" />
        </div>
      </div>
    `,
  }),
};

export const WithBadge: Story = {
  args: {
    ...Default.args,
    showBadge: true,
    badgeContent: "empty",
    badgeType: "indicator",
    badgeIcon: "star",
    badgeCount: 7,
    options: [
      { ...defaultOptions[0], showBadge: true, badgeCount: 2, badgeContent: "number", badgeType: "indicator" },
      defaultOptions[1],
      { ...defaultOptions[2], showBadge: true, badgeCount: 5, badgeContent: "number", badgeType: "indicator" },
    ],
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const menuButton = canvas.getByRole("button", { name: "Open menu" });

    focusElementBeforeComponent();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Button Label" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();

    await userEvent.tab();
    await expect(menuButton).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    const items = await body.findAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    await expect(args.options[1].onClick).toHaveBeenCalledOnce();
    await expect(args.onClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(menuButton).toHaveFocus();
  },
};
