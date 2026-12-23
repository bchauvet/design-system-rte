import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import CheckboxGroup from "../CheckboxGroup.vue";

const meta = {
  title: "Composants/CheckboxGroup",
  component: CheckboxGroup,
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: "object",
      description: "Labels of the checkboxes",
    },
    direction: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    showItemsLabel: { control: "boolean" },
    groupTitle: { control: "text" },
    showGroupTitle: { control: "boolean" },
    groupHelpText: { control: "text" },
    showHelpText: { control: "boolean" },
    errorMessage: { control: "text" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
  args: { "onUpdate:modelValue": fn() },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: ["Option 1", "Option 2", "Option 3"],
    showItemsLabel: true,
    groupTitle: "Checkbox Group Title",
    showGroupTitle: true,
    groupHelpText: "This is a help text for the checkbox group.",
    showHelpText: true,
    errorMessage: "This is an error message. Please select an option.",
    error: false,
    disabled: false,
    readOnly: false,
  },
  play: async ({ canvas, args }) => {
    const group = canvas.getByRole("group", { name: "Checkbox Group Title" });
    expect(group.querySelector("[data-direction]")).toHaveAttribute("data-direction", "vertical");

    const checkbox = canvas.getByRole("checkbox", { name: "Option 1" });
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(["Option 1"]);
  },
};

export const Model: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { CheckboxGroup },
    setup: () => ({ args, checkedItems: ref(["Option 3"]) }),
    template: `
      <CheckboxGroup v-bind="args" v-model="checkedItems" />
      <p data-testid="model">{{ checkedItems.join(", ") }}</p>
    `,
  }),
  play: async ({ canvas }) => {
    const model = canvas.getByTestId("model");
    expect(canvas.getByRole("checkbox", { name: "Option 3" })).toBeChecked();

    await userEvent.click(canvas.getByRole("checkbox", { name: "Option 1" }));
    expect(model).toHaveTextContent("Option 1, Option 3");

    await userEvent.click(canvas.getByRole("checkbox", { name: "Option 3" }));
    expect(model).toHaveTextContent(/^Option 1$/);
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
};

export const WithoutVisibleItemLabels: Story = {
  args: {
    ...Default.args,
    showItemsLabel: false,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("checkbox", { name: "Option 1" })).toBeInTheDocument();
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    error: true,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("group")).toHaveAccessibleDescription("This is an error message. Please select an option.");
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    readOnly: true,
  },
};

export const Horizontal: Story = {
  args: {
    ...Default.args,
    direction: "horizontal",
  },
};

export const Vertical: Story = {
  args: {
    ...Default.args,
    direction: "vertical",
  },
};

export const VerticalLongLabel: Story = {
  args: {
    ...Default.args,
    direction: "vertical",
    items: [
      "Option 1 with a very long label that should wrap to the next line",
      "Option 2 with a very long label that should wrap to the next line",
      "Option 3 with a very long label that should wrap to the next line",
    ],
  },
  render: (args) => ({
    components: { CheckboxGroup },
    setup: () => ({ args }),
    template: `<div style="width: 300px"><CheckboxGroup v-bind="args" /></div>`,
  }),
};
