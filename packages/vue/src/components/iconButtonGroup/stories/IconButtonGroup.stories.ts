import type {
  IconButtonGroupSelectionMode,
  IconButtonItem,
} from "@design-system-rte/core/components/icon-button-group/icon-button-group.interface";
import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ref } from "vue";

import IconButtonGroup from "../IconButtonGroup.vue";

const meta = {
  title: "Composants/IconButtonGroup/IconButtonGroup",
  component: IconButtonGroup,
  tags: ["autodocs"],
  argTypes: {
    selectionMode: { control: { type: "radio" }, options: ["single", "single-strict", "multiple"] },
    isDisabled: { control: { type: "boolean" } },
    isCompact: { control: { type: "boolean" } },
    appearance: { control: { type: "radio" }, options: ["brand", "neutral"] },
  },
} satisfies Meta<typeof IconButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const alignButtons: IconButtonItem[] = [
  { name: "format-align-left", label: "Align Left" },
  { name: "format-align-center", label: "Align Center" },
  { name: "format-align-right", label: "Align Right" },
  { name: "format-align-justify", label: "Align Justify" },
];
const viewButtons: IconButtonItem[] = [
  { name: "visibility-show", label: "Read only" },
  { name: "edit", label: "Edit" },
];
const mediaButtons: IconButtonItem[] = [
  { name: "mic", label: "Microphone" },
  { name: "volume-up", label: "Volume" },
  { name: "video-camera", label: "Video Camera" },
];

const getPressed = (canvasElement: HTMLElement) =>
  within(within(canvasElement).getByRole("group"))
    .queryAllByRole("button", { pressed: true })
    .map((button) => button.getAttribute("aria-label"));

export const Default: Story = {
  args: {
    iconButtons: viewButtons,
    selectionMode: "single",
    isDisabled: false,
    isCompact: false,
    appearance: "brand",
    ariaLabel: "Icon selection",
    defaultSelectedId: "visibility-show",
    "onUpdate:selectedId": fn(),
    "onUpdate:selectedIds": fn(),
  },
};

export const SingleStrict: Story = {
  args: {
    ...Default.args,
    iconButtons: alignButtons,
    selectionMode: "single-strict",
    defaultSelectedId: "format-align-left",
  },
};

export const Multiple: Story = {
  args: {
    ...Default.args,
    iconButtons: mediaButtons,
    selectionMode: "multiple",
    defaultSelectedId: undefined,
    defaultSelectedIds: ["mic"],
  },
};

export const Disabled: Story = {
  args: { ...Default.args, isDisabled: true },
  play: async ({ canvasElement, args }) => {
    for (const button of within(canvasElement).getAllByRole("button")) {
      await expect(button).toBeDisabled();
      await userEvent.click(button);
    }
    await expect(args["onUpdate:selectedId"]).not.toHaveBeenCalled();
  },
};

const getPartiallyDisabledStory = (args: Partial<Story["args"]>, expectedSelection: string[]): Story => ({
  args: {
    ...SingleStrict.args,
    iconButtons: alignButtons.map((button, index) => ({ ...button, isDisabled: index % 2 === 1 })),
    ...args,
  } as Story["args"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Align Center" })).toBeDisabled();
    canvas.getByRole("button", { name: "Align Left" }).focus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Align Right" })).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(getPressed(canvasElement)).toEqual(expectedSelection);
  },
});

export const PartiallyDisabled: Story = getPartiallyDisabledStory({ selectionMode: "single" }, ["Align Right"]);

export const PartiallyDisabledSingleStrict: Story = getPartiallyDisabledStory({}, ["Align Right"]);

export const PartiallyDisabledMultiple: Story = getPartiallyDisabledStory(
  { selectionMode: "multiple", defaultSelectedId: undefined, defaultSelectedIds: ["format-align-left"] },
  ["Align Left", "Align Right"],
);

export const Vertical: Story = {
  args: { ...Default.args, orientation: "vertical", tooltipPosition: "left" },
};

export const Neutral: Story = {
  args: { ...Default.args, appearance: "neutral" },
};

export const Compact: Story = {
  args: { ...Default.args, isCompact: true },
};

export const LayoutVariants: Story = {
  args: { ...SingleStrict.args },
  render: (args) => ({
    components: { IconButtonGroup },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 24px">
        <template v-for="orientation in ['horizontal', 'vertical']" :key="orientation">
          <div v-for="isCompact in [false, true]" :key="isCompact" style="display: flex; height: 240px">
            <IconButtonGroup
              v-bind="args"
              :orientation="orientation"
              :is-compact="isCompact"
              :aria-label="orientation + (isCompact ? ' compact' : ' standard')"
            />
          </div>
        </template>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const orientation of ["horizontal", "vertical"]) {
      for (const [variant, itemSize] of [["standard", 40] as const, ["compact", 32] as const]) {
        const group = canvas.getByRole("group", { name: `${orientation} ${variant}` });
        const { width, height } = group.getBoundingClientRect();
        const length = itemSize * 4 + 3;
        await expect([width, height]).toEqual(orientation === "horizontal" ? [length, itemSize] : [itemSize, length]);
      }
    }
  },
};

async function expectWarningDuring(action: () => Promise<void>, message: string) {
  const originalWarn = console.warn;
  const warn = fn();
  console.warn = warn;
  try {
    await action();
    await expect(warn).toHaveBeenCalledWith(`[IconButtonGroup] ${message}`);
  } finally {
    console.warn = originalWarn;
  }
}

export const MissingGroupLabel: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: (args) => ({
    components: { IconButtonGroup },
    setup: () => ({ args, ariaLabel: ref(args.ariaLabel) }),
    template: `
      <button type="button" @click="ariaLabel = undefined">Remove group label</button>
      <IconButtonGroup v-bind="args" :aria-label="ariaLabel" />
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectWarningDuring(
      () => userEvent.click(canvas.getByRole("button", { name: "Remove group label" })),
      "Missing required aria-label for accessibility.",
    );
    await expect(canvas.getByRole("group")).not.toHaveAttribute("aria-label");
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...SingleStrict.args },
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole("button");
    buttons[0].focus();
    await userEvent.tab();
    await expect(buttons[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getPressed(canvasElement)).toEqual(["Align Center"]);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(getPressed(canvasElement)).toEqual(["Align Center"]);
  },
};

const getSelectionStory = (isControlled: boolean): Story => ({
  tags: ["!autodocs"],
  args: { ...Default.args, defaultSelectedId: undefined, iconButtons: mediaButtons },
  render: (args) => ({
    components: { IconButtonGroup },
    setup: () => {
      const selectedId = ref<string | null>("mic");
      const selectedIds = ref<readonly string[]>(["mic"]);
      const getProps = (mode: IconButtonGroupSelectionMode) => {
        const names = isControlled ? ["selectedId", "selectedIds"] : ["defaultSelectedId", "defaultSelectedIds"];
        return mode === "multiple" ? { [names[1]]: selectedIds.value } : { [names[0]]: selectedId.value };
      };
      return { args, selectedId, selectedIds, getProps, isControlled };
    },
    template: `
      <IconButtonGroup
        v-for="mode in ['single', 'single-strict', 'multiple']"
        :key="mode"
        v-bind="{ ...args, ...getProps(mode) }"
        :selection-mode="mode"
        :aria-label="mode"
        @update:selected-id="(id) => isControlled && (selectedId = id)"
        @update:selected-ids="(ids) => isControlled && (selectedIds = ids)"
      />
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const getButtons = (name: string) =>
      within(within(canvasElement).getByRole("group", { name })).getAllByRole("button");
    const expectPressed = async (name: string, expected: boolean[]) => {
      const pressed = getButtons(name).map((button) => button.getAttribute("aria-pressed") === "true");
      await expect(pressed).toEqual(expected);
    };

    await userEvent.click(getButtons("single")[0]);
    await expectPressed("single", [false, false, false]);
    await expect(args["onUpdate:selectedId"]).toHaveBeenLastCalledWith(null);
    await userEvent.click(getButtons("single")[1]);
    await expectPressed("single", [false, true, false]);
    await expect(args["onUpdate:selectedId"]).toHaveBeenLastCalledWith("volume-up");

    await userEvent.click(getButtons("single-strict")[2]);
    await userEvent.click(getButtons("single-strict")[2]);
    await expectPressed("single-strict", [false, false, true]);
    await expect(args["onUpdate:selectedId"]).toHaveBeenCalledTimes(3);

    await userEvent.click(getButtons("multiple")[2]);
    await expectPressed("multiple", [true, false, true]);
    await expect(args["onUpdate:selectedIds"]).toHaveBeenLastCalledWith(["mic", "video-camera"]);
    await userEvent.click(getButtons("multiple")[0]);
    await expectPressed("multiple", [false, false, true]);
  },
});

export const Controlled: Story = {
  args: { ...Default.args, defaultSelectedId: undefined, selectedId: "visibility-show" },
  render: (args) => ({
    components: { IconButtonGroup },
    setup: () => ({ args, selectedId: ref(args.selectedId) }),
    template: `<IconButtonGroup v-bind="args" v-model:selected-id="selectedId" />`,
  }),
};

export const Uncontrolled: Story = {
  args: { ...Default.args },
};

export const ControlledKeyboardInteraction: Story = getSelectionStory(true);

export const UncontrolledKeyboardInteraction: Story = getSelectionStory(false);

export const ListUpdates: Story = {
  tags: ["!autodocs"],
  args: { ...Multiple.args },
  render: (args) => ({
    components: { IconButtonGroup },
    setup: () => ({ args, buttons: ref(mediaButtons), mode: ref("multiple"), mediaButtons }),
    template: `
      <IconButtonGroup v-bind="args" :icon-buttons="buttons" :selection-mode="mode" />
      <button type="button" @click="buttons = [...buttons].reverse()">Reverse items</button>
      <button type="button" @click="buttons = buttons.slice(1)">Remove first</button>
      <button type="button" @click="buttons = []">Clear items</button>
      <button type="button" @click="buttons = mediaButtons">Restore items</button>
      <button type="button" @click="mode = 'single-strict'">Use strict mode</button>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));

    await click("Volume");
    await expect(getPressed(canvasElement)).toEqual(["Microphone", "Volume"]);
    await click("Reverse items");
    await expect(getPressed(canvasElement)).toEqual(["Volume", "Microphone"]);
    await click("Restore items");
    await click("Remove first");
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);
    await click("Restore items");
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);

    await expectWarningDuring(() => click("Clear items"), "The component requires at least 2 icon buttons.");
    await expect(canvas.queryByRole("group")).not.toBeInTheDocument();
    await click("Restore items");
    await expect(getPressed(canvasElement)).toEqual([]);
    await click("Use strict mode");
    await expect(getPressed(canvasElement)).toEqual(["Microphone"]);
    await expect(args["onUpdate:selectedIds"]).toHaveBeenCalledOnce();
  },
};

export const ControlledUpdates: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, iconButtons: mediaButtons, defaultSelectedId: undefined, selectedId: "mic" },
  render: (args) => ({
    components: { IconButtonGroup },
    setup: () => ({ args, selectedId: ref<string | null>("mic") }),
    template: `
      <IconButtonGroup v-bind="args" :selected-id="selectedId" />
      <button type="button" @click="selectedId = 'volume-up'">Select volume</button>
      <button type="button" @click="selectedId = 'unknown'">Select unknown</button>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // The parent does not follow the event: nothing changes.
    await userEvent.click(canvas.getByRole("button", { name: "Volume" }));
    await expect(args["onUpdate:selectedId"]).toHaveBeenCalledWith("volume-up");
    await expect(getPressed(canvasElement)).toEqual(["Microphone"]);

    await userEvent.click(canvas.getByRole("button", { name: "Select volume" }));
    await expect(getPressed(canvasElement)).toEqual(["Volume"]);
    await expectWarningDuring(
      () => userEvent.click(canvas.getByRole("button", { name: "Select unknown" })),
      "Selected IDs must belong to the icon button group.",
    );
    await expect(canvas.queryByRole("group")).not.toBeInTheDocument();
  },
};
