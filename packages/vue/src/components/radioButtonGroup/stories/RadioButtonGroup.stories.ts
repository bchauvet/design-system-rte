import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import { expectLogWarn } from "../../../../.storybook/testing/testing.utils";
import RadioButtonGroup from "../RadioButtonGroup.vue";

const meta = {
  title: "Composants/RadioButtonGroup",
  component: RadioButtonGroup,
  tags: ["autodocs"],
  argTypes: {
    groupName: { control: "text" },
    items: { control: "object" },
    direction: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    showItemsLabel: { control: "boolean" },
    groupTitleText: { control: "text" },
    groupHelpText: { control: "text" },
    errorText: { control: "text" },
    isError: { control: "boolean" },
    disabled: { control: "boolean" },
    isReadOnly: { control: "boolean" },
  },
  args: { "onUpdate:selectedValue": fn() },
} satisfies Meta<typeof RadioButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    groupName: "radio-group",
    items: [
      { labelText: "Option 1", value: "option1" },
      { labelText: "Option 2", value: "option2" },
      { labelText: "Option 3", value: "option3" },
    ],
    direction: "horizontal",
    showItemsLabel: true,
    groupTitleText: "Radio Button Group Title",
    groupHelpText: "This is a help text for the radio button group.",
    errorText: "This is an error message. Please select an option.",
    isError: false,
    disabled: false,
    isReadOnly: false,
  },
  play: async ({ canvas, args }) => {
    expect(canvas.getByText("Radio Button Group Title").tagName).toBe("LEGEND");

    const radioButton = canvas.getByRole("radio", { name: "Option 1" });
    await userEvent.click(radioButton);
    expect(radioButton).toBeChecked();
    expect(args["onUpdate:selectedValue"]).toHaveBeenCalledWith("option1");
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    groupName: "disabled-radio-group",
    disabled: true,
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    groupName: "error-radio-group",
    isError: true,
  },
  play: async ({ canvasElement }) => {
    expect(canvasElement.querySelector("fieldset")).toHaveAccessibleDescription(
      "This is an error message. Please select an option.",
    );
  },
};

export const DisabledAndError: Story = {
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    disabled: true,
  },
  beforeEach: expectLogWarn("RadioButtonGroup cannot be both disabled and in an error state"),
  play: async ({ canvas }) => {
    expect(canvas.queryByRole("radio")).not.toBeInTheDocument();
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    groupName: "readonly-radio-group",
    isReadOnly: true,
    selectedValue: "option2",
  },
  play: async ({ canvas, args }) => {
    canvas.getByRole<HTMLInputElement>("radio", { name: "Option 1" }).click();
    expect(canvas.getByRole("radio", { name: "Option 2" })).toBeChecked();
    expect(args["onUpdate:selectedValue"]).not.toHaveBeenCalled();
  },
};

export const Directions: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { RadioButtonGroup },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; gap: 8px">
        <RadioButtonGroup v-bind="args" direction="horizontal" group-name="horizontal" />
        <RadioButtonGroup v-bind="args" direction="vertical" group-name="vertical" />
      </div>
    `,
  }),
};

export const InitialValueSelected: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { RadioButtonGroup },
    setup: () => ({ args, selectedValue: ref("option2") }),
    template: `
      <RadioButtonGroup v-bind="args" v-model:selected-value="selectedValue" />
      <p>Selected Value: {{ selectedValue }}</p>
    `,
  }),
  play: async ({ canvas }) => {
    expect(canvas.getByRole("radio", { name: "Option 2" })).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", { name: "Option 3" }));
    expect(canvas.getByRole("radio", { name: "Option 3" })).toBeChecked();
    expect(canvas.getByText("Selected Value: option3")).toBeVisible();
  },
};

export const RefusedChange: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    selectedValue: "option2",
  },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Option 1" }));
    expect(canvas.getByRole("radio", { name: "Option 1" })).not.toBeChecked();
    expect(canvas.getByRole("radio", { name: "Option 2" })).toBeChecked();
  },
};

export const VerticalLongLabel: Story = {
  args: {
    ...Default.args,
    direction: "vertical",
    items: [
      { labelText: "Option 1 with a very long label that should wrap to the next line", value: "option1" },
      { labelText: "Option 2 with a very long label that should wrap to the next line", value: "option2" },
      { labelText: "Option 3 with a very long label that should wrap to the next line", value: "option3" },
    ],
  },
  render: (args) => ({
    components: { RadioButtonGroup },
    setup: () => ({ args }),
    template: `<div style="width: 300px"><RadioButtonGroup v-bind="args" /></div>`,
  }),
};

export const WithRequired: Story = {
  args: {
    ...Default.args,
    groupName: "with-required-radio-group",
    required: true,
    showLabelRequirement: true,
  },
};
