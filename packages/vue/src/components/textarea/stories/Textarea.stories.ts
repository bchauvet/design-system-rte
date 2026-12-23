import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Textarea from "../Textarea.vue";

const meta = {
  title: "Composants/Textarea/Textarea",
  tags: ["autodocs"],
  component: Textarea,
  argTypes: {
    value: { control: "text" },
    label: { control: "text" },
    labelPosition: {
      control: "select",
      options: ["top", "side"],
      description: "Position of the label relative to the textarea",
    },
    disabled: { control: "boolean" },
    assistiveTextAppearance: {
      control: "select",
      options: ["description", "error", "success", "link"],
      description: "Appearance of the assistive text",
    },
    assistiveTextLink: {
      control: "text",
      description: "Link for the assistive text when appearance is 'link'",
    },
    required: {
      control: "boolean",
      description: "Whether the textarea is required",
    },
    showLabelRequirement: {
      control: "boolean",
      description: "Whether to show the requirement indicator in the label",
    },
    maxLength: {
      control: "number",
      description: "Maximum number of characters allowed in the textarea",
    },
    showCounter: {
      control: "boolean",
      description: "Whether to display the character count",
    },
    readOnly: {
      control: "boolean",
      description: "Whether the textarea is read-only",
    },
    placeholder: { control: "text" },
  },
  args: { disabled: false, "onUpdate:value": fn() },
  render: (args) => ({
    components: { Textarea },
    setup: () => ({ args }),
    template: `<Textarea v-bind="args" rows="3" />`,
  }),
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "my-textarea",
    label: "Label",
    labelId: "LabelId",
    assistiveTextLabel: "Assistive text for the textarea",
    required: false,
    showLabelRequirement: false,
    readOnly: false,
    placeholder: "Enter text here",
  },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox", { name: "Label" });
    expect(textarea).toHaveAttribute("rows", "3");
    expect(textarea).toHaveAccessibleDescription("Assistive text for the textarea");
  },
};

export const Model: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { Textarea },
    setup: () => ({ args, value: ref("Initial") }),
    template: `
      <Textarea v-bind="args" v-model:value="value" />
      <button @click="value = 'From the parent'">Set from the parent</button>
      <p data-testid="model">{{ value }}</p>
    `,
  }),
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.type(textarea, " text");
    expect(canvas.getByTestId("model")).toHaveTextContent("Initial text");
    await userEvent.click(canvas.getByRole("button"));
    expect(textarea).toHaveValue("From the parent");
  },
};

export const CharacterCount: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    maxLength: 10,
    showCounter: true,
  },
  play: async ({ canvas, args }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.type(textarea, "Hello World");
    expect(args["onUpdate:value"]).toHaveBeenCalledTimes(10);
    expect(textarea).toHaveValue("Hello Worl");
    expect(canvas.getByText("10/10")).toBeVisible();
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    maxLength: 100,
    assistiveTextLabel: "Error message",
    assistiveTextAppearance: "error",
  },
};

export const AriaInvalid: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    errorMessage: "Error message",
  },
  render: (args) => ({
    components: { Textarea },
    setup: () => ({ args }),
    template: `<Textarea v-bind="args" aria-invalid="true" />`,
  }),
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox");
    expect(textarea).toHaveAccessibleDescription("Error message");
    expect(textarea).toHaveAttribute("data-assistive-text-appearance", "error");
  },
};

export const ReadOnly: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    readOnly: true,
    value: "This is a read-only textarea.",
  },
  play: async ({ canvas, args }) => {
    const textarea = canvas.getByRole("textbox");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(textarea).toHaveFocus();
    await userEvent.type(textarea, "Hello World");
    expect(args["onUpdate:value"]).not.toHaveBeenCalled();
    expect(textarea).toHaveValue(args.value);
  },
};

export const Disabled: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    disabled: true,
  },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.tab();
    expect(textarea).not.toHaveFocus();
    expect(textarea).not.toHaveAttribute("placeholder");
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox");
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(textarea).toHaveFocus();
    textarea.blur();
  },
};
