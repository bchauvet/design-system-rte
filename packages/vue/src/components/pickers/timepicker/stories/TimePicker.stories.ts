import type { TimeFormat } from "@design-system-rte/core/components/timepicker/timepicker.interface";
import {
  TESTING_ARROW_RIGHT_KEY,
  TESTING_ARROW_UP_KEY,
  TESTING_BACKSPACE_KEY,
  TESTING_ENTER_KEY,
  TESTING_ESCAPE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { userEvent, expect, waitFor, within } from "storybook/test";
import { ref } from "vue";

import { focusElementBeforeComponent } from "../../../../../.storybook/testing/testing.utils";
import TimePicker from "../TimePicker.vue";

const meta = {
  title: "Composants/TimePicker/TimePicker",
  component: TimePicker,
  tags: ["autodocs"],
  argTypes: {
    assistiveAppearance: {
      options: ["description", "success", "error"],
      control: { type: "radio" },
    },
    placeholder: {
      control: { type: "text" },
    },
    isCompact: {
      control: { type: "boolean" },
    },
    showResetIcon: {
      control: { type: "boolean" },
    },
  },
} satisfies Meta<typeof TimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const buildRender =
  (initialValue: TimeFormat): Story["render"] =>
  (args) => ({
    components: { TimePicker },
    setup: () => ({ args, time: ref(initialValue) }),
    template: `<TimePicker v-bind="args" v-model:value="time" />`,
  });

export const Default: Story = {
  args: {
    id: "time-picker",
    label: "Label",
    showLabel: true,
    required: true,
    showLabelRequirement: true,
    assistiveTextLabel: "Assistive text",
    assistiveAppearance: "description",
    showAssistiveIcon: true,
    assistiveTextLink: "https://www.example.com",
    isError: false,
    disabled: false,
    readOnly: false,
    isHourReadOnly: false,
    isMinuteReadOnly: false,
    isSecondReadOnly: false,
    displaySeconds: true,
    placeholder: "Enter time",
    isCompact: false,
    showResetIcon: false,
  },

  render: buildRender({ hh: "", mm: "", ss: "" }),
};

export const Compact: Story = {
  args: {
    ...Default.args,
    isCompact: true,
  },
};

export const UncontrolledDefaultValue: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { TimePicker },
    setup: () => ({ args, defaultValue: { hh: "08", mm: "15", ss: "00" } }),
    template: `<TimePicker v-bind="args" :default-value="defaultValue" />`,
  }),
};

export const ControlledPropUpdate: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { TimePicker },
    setup: () => ({ args, time: ref<TimeFormat>({ hh: "12", mm: "30", ss: "45" }) }),
    template: `
      <div style="display: flex; gap: 8px">
        <button @click="time = { hh: '09', mm: '00', ss: '00' }">Set to 09:00:00</button>
        <button @click="time = { hh: '', mm: '', ss: '' }">Clear</button>
      </div>
      <TimePicker v-bind="args" v-model:value="time" />
    `,
  }),
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
    value: { hh: "12", mm: "30", ss: "45" },
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox");
    await expect(input).toBeDisabled();
    await expect(input).toHaveValue("");
    await expect(input).not.toHaveAttribute("placeholder");
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    readOnly: true,
    value: { hh: "12", mm: "30", ss: "45" },
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("textbox")).toHaveValue("12:30:45");
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    isError: true,
    assistiveAppearance: "error",
    assistiveTextLabel: "Assistive text",
    errorMessage: "Error message",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("textbox")).toHaveAttribute("aria-describedby", "time-picker-assistive-text");
    await expect(canvas.getByRole("textbox").parentElement?.querySelectorAll("svg")).toHaveLength(1);
  },
};

export const WithResetIcon: Story = {
  args: {
    ...Default.args,
    showResetIcon: true,
  },
  render: buildRender({ hh: "12", mm: "30", ss: "45" }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const resetButton = canvas.getByRole("button", { name: "Réinitialiser la valeur" });
    await waitFor(() =>
      expect(resetButton.querySelector("svg path")).toHaveStyle({ fill: getComputedStyle(input).color }),
    );
    await expect(input).toHaveValue("12:30:45");
    const resetBounds = resetButton.getBoundingClientRect();
    const inputBounds = input.getBoundingClientRect();
    const clockBounds = canvas.getByRole("button", { name: "Ouvrir le sélecteur d'heure" }).getBoundingClientRect();
    await expect(resetBounds.left - inputBounds.right).toBeCloseTo(8);
    await expect(clockBounds.left - resetBounds.right).toBeCloseTo(8);
    await userEvent.click(resetButton);
    await expect(input).toHaveValue("");
    await expect(canvas.queryByRole("button", { name: "Réinitialiser la valeur" })).not.toBeInTheDocument();
  },
};

export const HourReadOnly: Story = {
  args: {
    ...Default.args,
    isHourReadOnly: true,
    value: { hh: "12", mm: "10", ss: "15" },
  },
};

export const MinuteReadOnly: Story = {
  args: {
    ...Default.args,
    isMinuteReadOnly: true,
    value: { hh: "12", mm: "30", ss: "15" },
  },
};

export const SecondReadOnly: Story = {
  args: {
    ...Default.args,
    isSecondReadOnly: true,
    value: { hh: "12", mm: "30", ss: "45" },
  },
};

export const AllSegmentsReadOnly: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { TimePicker },
    setup: () => ({ args, time: { hh: "12", mm: "30", ss: "45" } }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px">
        <TimePicker v-bind="args" id="hour-read-only-time-picker" is-hour-read-only :value="time" />
        <TimePicker v-bind="args" id="minute-read-only-time-picker" is-minute-read-only :value="time" />
        <TimePicker v-bind="args" id="second-read-only-time-picker" is-second-read-only :value="time" />
      </div>
    `,
  }),
};

export const WithIncrement: Story = {
  tags: ["skip-ci"],
  args: {
    ...Default.args,
    minuteIncrement: 15,
  },
  play: async ({ canvasElement }) => {
    await focusElementBeforeComponent();
    const input = canvasElement.querySelector("input") as HTMLInputElement;
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(input.value).toBe("00:00:00");

    await userEvent.tab();
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("00:15:00");

    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("00:30:00");
  },
};

export const KeyboardInteractions: Story = {
  tags: ["skip-ci"],
  args: {
    ...Default.args,
    value: { hh: "12", mm: "30", ss: "45" },
  },

  play: async ({ canvasElement }) => {
    await focusElementBeforeComponent();
    const input = canvasElement.querySelector("input") as HTMLInputElement;
    await userEvent.tab();
    await userEvent.keyboard("a");
    expect(input.value).toBe("12:30:45");

    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard("3");
    expect(input.value).toBe("12:03:45");

    await userEvent.keyboard("2");
    expect(input.value).toBe("12:32:45");

    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard("2");
    expect(input.value).toBe("12:32:02");

    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("13:32:02");

    await userEvent.tab();
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("13:33:02");
  },
};

export const FieldEditing: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, minuteIncrement: 15 },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole("textbox", { name: "Label" });
    field.focus();

    // An hour above 2 needs no second digit.
    await userEvent.keyboard("959");
    await expect(field).toHaveValue("09:59:");
    await userEvent.keyboard("30");
    await expect(field).toHaveValue("09:59:30");
    await userEvent.keyboard(`${TESTING_ARROW_RIGHT_KEY}{ArrowLeft}00${"{ArrowLeft}"}{ArrowDown}`);
    await expect(field).toHaveValue("09:45:30");
    await userEvent.keyboard("{ArrowRight}" + TESTING_BACKSPACE_KEY.repeat(3));
    await expect(field).toHaveValue("");
  },
};

export const MenuInteractions: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, displaySeconds: false, showResetIcon: true },
  render: (args) => ({
    components: { TimePicker },
    setup: () => ({ args, time: ref<TimeFormat>({ hh: "", mm: "", ss: "" }) }),
    template: `<TimePicker v-bind="args" v-model:value="time" /><p>{{ Object.values(time).join("-") }}</p>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const openButton = canvas.getByRole("button", { name: "Ouvrir le sélecteur d'heure" });
    await userEvent.click(openButton);
    const menu = within(document.body).getByRole("dialog", { name: "Choisir une heure" });
    const hours = within(menu).getByRole("textbox", { name: "Heures" });
    await waitFor(() => expect(hours).toHaveFocus());
    await expect(within(menu).getAllByRole("textbox")).toHaveLength(2);

    await userEvent.clear(hours);
    await userEvent.type(hours, "99");
    await expect(canvas.getByText("23-00-00")).toBeInTheDocument();
    await userEvent.click(within(menu).getByRole("button", { name: "Augmenter les heures" }));
    await userEvent.click(within(menu).getByRole("button", { name: "Diminuer les minutes" }));
    await expect(canvas.getByRole("textbox", { name: "Label" })).toHaveValue("00:59");

    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(openButton).toHaveFocus();
  },
};
