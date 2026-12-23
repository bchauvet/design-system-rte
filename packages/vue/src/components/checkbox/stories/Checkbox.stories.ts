import { TESTING_SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Checkbox from "../Checkbox.vue";

const meta = {
  title: "Composants/Checkbox/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  argTypes: {
    labelText: {
      control: "text",
    },
    descriptionText: {
      control: "text",
    },
    isError: {
      control: "boolean",
    },
    isDisabled: {
      control: "boolean",
    },
    indeterminate: {
      control: "boolean",
    },
    errorText: {
      control: "text",
    },
    isReadOnly: {
      control: "boolean",
    },
  },
  args: { "onUpdate:checked": fn() },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "my-checkbox",
    labelText: "Label",
    descriptionText: "Description",
    isDisabled: false,
    isReadOnly: false,
    indeterminate: false,
    errorText: "",
  },
  play: async ({ canvas, args }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Label" });
    const { width, height } = checkbox.getBoundingClientRect();
    expect(width).toBeGreaterThanOrEqual(24);
    expect(height).toBeGreaterThanOrEqual(24);
    expect(checkbox).toHaveAccessibleDescription("Description");

    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(args["onUpdate:checked"]).toHaveBeenCalledWith(true);
    checkbox.blur();
  },
};

export const Model: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { Checkbox },
    setup: () => ({ args, checked: ref(false), refused: ref(false) }),
    template: `
      <Checkbox v-bind="args" id="bound" v-model:checked="checked" label-text="Bound" />
      <button @click="checked = !checked">Toggle from the parent</button>
      <Checkbox id="refused" :checked="refused" label-text="Refused" @update:checked="() => {}" />
    `,
  }),
  play: async ({ canvas }) => {
    const boundCheckbox = canvas.getByRole("checkbox", { name: "Bound" });
    await userEvent.click(boundCheckbox);
    expect(boundCheckbox).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Toggle from the parent" }));
    expect(boundCheckbox).not.toBeChecked();

    const refusedCheckbox = canvas.getByRole("checkbox", { name: "Refused" });
    await userEvent.click(refusedCheckbox);
    expect(refusedCheckbox).not.toBeChecked();
  },
};

export const WithAriaLabel: Story = {
  args: {
    ...Default.args,
    labelText: "",
  },
  render: (args) => ({
    components: { Checkbox },
    setup: () => ({ args }),
    template: `<Checkbox v-bind="args" aria-label="Accessible checkbox label" class="custom-class" data-testid="input" />`,
  }),
  play: async ({ canvas, canvasElement }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accessible checkbox label" });
    expect(checkbox).toBe(canvas.getByTestId("input"));
    expect(checkbox).not.toHaveAttribute("aria-describedby");
    expect(canvasElement.querySelector(".custom-class")).toContainElement(checkbox);
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    isDisabled: true,
  },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox");
    expect(checkbox).toBeDisabled();
    await userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  },
};

export const Indeterminated: Story = {
  args: {
    ...Default.args,
    indeterminate: true,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("checkbox")).toBePartiallyChecked();
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    isReadOnly: true,
    defaultChecked: true,
  },
  play: async ({ canvas, args }) => {
    await focusElementBeforeComponent();
    const checkbox = canvas.getByRole<HTMLInputElement>("checkbox");
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    checkbox.click();
    expect(checkbox).toBeChecked();
    expect(args["onUpdate:checked"]).not.toHaveBeenCalled();
    checkbox.blur();
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    isError: true,
    errorText: "Error message",
  },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox");
    expect(checkbox).toBeInvalid();
    expect(checkbox).toHaveAccessibleDescription("Description Error message");
  },
};

export const KeyboardInteractions: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  play: async ({ canvas }) => {
    await focusElementBeforeComponent();
    const checkbox = canvas.getByRole("checkbox");
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(checkbox).toBeChecked();
    checkbox.blur();
  },
};
