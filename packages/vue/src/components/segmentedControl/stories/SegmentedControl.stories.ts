import type { SegmentOptions } from "@design-system-rte/core/components/segmented-control/segmented-control.interface";
import {
  TESTING_ARROW_LEFT_KEY,
  TESTING_ARROW_RIGHT_KEY,
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ref } from "vue";

import { expectLogWarn } from "../../../../.storybook/testing/testing.utils";
import SegmentedControl from "../SegmentedControl.vue";

const meta = {
  title: "Composants/SegmentedControl/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs"],
  argTypes: {
    options: { control: { type: "object" } },
    appearance: { control: "select", options: ["brand", "neutral"] },
    isCompact: { control: "boolean" },
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultOptions: SegmentOptions[] = [
  { labelText: "Option 1", id: "option1" },
  { labelText: "Option 2", id: "option2" },
  { labelText: "Option 3", id: "option3" },
];

const renderControl =
  (width = "420px"): Story["render"] =>
  (args) => ({
    components: { SegmentedControl },
    setup: () => ({ args, selected: ref(args.options[0].id) }),
    template: `
      <div style="width: ${width}">
        <SegmentedControl v-bind="args" v-model:selected-segment="selected" aria-label="Affichage" />
      </div>
    `,
  });

const renderAppearances: Story["render"] = (args) => ({
  components: { SegmentedControl },
  setup: () => ({ args, selected: ref("option1") }),
  template: `
    <div style="width: 420px; display: flex; gap: 20px; flex-direction: column">
      <SegmentedControl v-bind="args" v-model:selected-segment="selected" />
      <SegmentedControl v-bind="args" v-model:selected-segment="selected" appearance="neutral" />
    </div>
  `,
});

export const Default: Story = {
  args: { options: defaultOptions, appearance: "brand", isCompact: false },
  render: renderControl(),
};

export const DifferentLabelTextLengths: Story = {
  args: {
    ...Default.args,
    options: [
      { labelText: "Jour", id: "day" },
      { labelText: "Semaine en cours", id: "current-week" },
      { labelText: "Historique des consommations", id: "consumption-history" },
    ],
  },
  render: renderControl(),
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, "onUpdate:selectedSegment": fn() },
  render: (args) => ({
    components: { SegmentedControl },
    setup: () => ({ args, selected: ref("option1") }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 8px; width: 420px">
        <button type="button">Before control</button>
        <SegmentedControl v-bind="args" v-model:selected-segment="selected" />
        <button type="button">After control</button>
      </div>
    `,
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const beforeControl = canvas.getByRole("button", { name: "Before control" });
    const [first, second, third] = canvas.getAllByRole("radio");

    beforeControl.focus();
    await userEvent.tab();
    await expect(first).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After control" })).toHaveFocus();

    // The arrow keys move the focus, Space and Enter select.
    await userEvent.tab({ shift: true });
    await expect(first).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await expect(second).toHaveFocus();
    await expect(second).toHaveAttribute("aria-checked", "false");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(second).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(args["onUpdate:selectedSegment"]).toHaveBeenCalledOnce();

    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await expect(third).toHaveFocus();

    // The selected segment is the one that receives the focus from outside.
    beforeControl.focus();
    await userEvent.tab();
    await expect(second).toHaveFocus();
  },
};

export const TabExitEndOfPage: Story = {
  tags: ["!autodocs"],
  args: Default.args,
  render: Default.render,
  play: async ({ canvasElement }) => {
    const segments = within(canvasElement).getAllByRole("radio");
    await userEvent.click(segments[2]);
    await expect(segments[2]).toHaveFocus();
    await userEvent.tab();
    await expect(canvasElement).not.toContainElement(document.activeElement as HTMLElement);
  },
};

export const Appearance: Story = {
  args: { ...Default.args },
  render: renderAppearances,
};

export const CompactSpacing: Story = {
  args: { ...Default.args, isCompact: true },
  render: renderAppearances,
};

export const TwoOptions: Story = {
  args: { ...Default.args, options: defaultOptions.slice(0, 2) },
  render: renderControl(),
};

export const Icons: Story = {
  args: {
    ...Default.args,
    options: [
      { id: "agenda", icon: "view-agenda", labelText: "Vue agenda" },
      { id: "column", icon: "view-column", labelText: "Vue colonne" },
      { id: "grid", icon: "view-grid", labelText: "Vue grille" },
    ],
  },
  render: renderControl(),
};

const getBadgeStory = (option: Partial<SegmentOptions>, expectedLabel: string): Story => ({
  args: {
    ...Default.args,
    options: [
      { labelText: "Option 1", id: "option1", ...(option.icon && { icon: "view-agenda" }) },
      { id: "option2", showBadge: true, badgeType: "indicator", ...option },
    ],
  },
  render: renderControl("380px"),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole("radio")[1]).toHaveAttribute("aria-label", expectedLabel);
  },
});

const numberBadge = { badgeContent: "number", badgeCount: 5 } as const;

export const WithBadge: Story = getBadgeStory({ labelText: "Option 2", ...numberBadge }, "Option 2, 5");

export const WithBadgeCustomAriaLabel: Story = getBadgeStory(
  { labelText: "Option 2", ariaLabel: "3 nouvelles alertes", ...numberBadge },
  "3 nouvelles alertes",
);

export const WithBadgeEmptyDefaultAriaLabel: Story = getBadgeStory(
  { labelText: "Alertes", badgeContent: "empty" },
  "Alertes. Notification",
);

export const IconOnlyWithBadge: Story = {
  ...getBadgeStory({ icon: "view-column", ariaLabel: "Colonnes", ...numberBadge }, "Colonnes. Notifications, 5"),
  tags: ["!autodocs"],
};

export const InvalidOptions: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, options: defaultOptions.slice(0, 1) },
  beforeEach: expectLogWarn("SegmentedControl: 'options' should have 2 or 3 items."),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("radiogroup")).not.toBeInTheDocument();
  },
};
