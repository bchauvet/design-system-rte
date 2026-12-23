import { SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import TextInput from "../TextInput.vue";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const meta = {
  title: "Composants/TextInput/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  argTypes: {
    value: { control: "text" },
    label: { control: "text" },
    labelPosition: { control: { type: "radio" }, options: ["top", "side"] },
    required: { control: "boolean" },
    showCounter: { control: "boolean" },
    maxLength: { control: "number" },
    leftIcon: {
      control: "select",
      options: ["", ...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
      description: "Nom de l’icône à afficher",
    },
    rightIconAction: {
      control: { type: "select" },
      options: [undefined, "clean", "visibilityOn", "visibilityOff"],
    },
    showLabelRequirement: { control: "boolean" },
    assistiveAppearance: {
      control: { type: "select" },
      options: ["description", "error", "success", "link"],
    },
    showAssistiveIcon: { control: "boolean" },
    assistiveTextLabel: { control: "text" },
    disabled: { control: "boolean" },
    error: { control: "boolean" },
    readOnly: { control: "boolean" },
    placeholder: { control: "text" },
    compactSpacing: { control: "boolean" },
  },
  args: { "onUpdate:value": fn(), onRightIconClick: fn(), onEnterKeyDown: fn() },
} satisfies Meta<typeof TextInput>;
export default meta;

type Story = StoryObj<typeof meta>;

const columnStyle = "display: flex; flex-direction: column; gap: 32px; font-family: 'Nunito Sans'";

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { TextInput },
    setup: () => ({ args, value: ref("Initial") }),
    template,
  });

export const Default: Story = {
  args: {
    label: "Label",
    labelPosition: "top",
    required: false,
    disabled: false,
    showCounter: false,
    showLabelRequirement: false,
    assistiveAppearance: "description",
    showAssistiveIcon: false,
    error: false,
    readOnly: false,
    maxLength: 150,
    placeholder: "Ajouter du texte",
    compactSpacing: false,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("textbox", { name: "Label" })).toHaveAttribute("placeholder", "Ajouter du texte");
  },
};

export const Model: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <TextInput v-bind="args" v-model:value="value" name="field" class="custom-class" />
    <button @click="value = 'From the parent'">Set from the parent</button>
    <p data-testid="model">{{ value }}</p>
  `),
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole("textbox");
    expect(input).toHaveValue("Initial");
    expect(input).toHaveAttribute("name", "field");
    expect(canvasElement.querySelector(".custom-class")).toContainElement(input);

    await userEvent.type(input, " text");
    expect(canvas.getByTestId("model")).toHaveTextContent("Initial text");

    await userEvent.click(canvas.getByRole("button", { name: "Set from the parent" }));
    expect(input).toHaveValue("From the parent");
  },
};

export const CompactSpacing: Story = {
  args: {
    ...Default.args,
    compactSpacing: true,
  },
};

export const CharacterCount: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    maxLength: 15,
    showCounter: true,
  },
};

export const CharacterCountTest: Story = {
  tags: ["!autodocs"],
  args: {
    ...CharacterCount.args,
  },
  play: async ({ canvas }) => {
    const textInput = canvas.getByRole("textbox");
    await userEvent.type(textInput, "Lorem ipsum dolor sit amet");
    expect(textInput).toHaveValue("Lorem ipsum dol");
    expect(canvas.getByTestId("input-counter")).toHaveTextContent("15/15");
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    error: true,
    assistiveAppearance: "error",
    showAssistiveIcon: true,
    assistiveTextLabel: "Error message",
  },
  play: async ({ canvas }) => {
    const textInput = canvas.getByRole("textbox");
    expect(textInput).toBeInvalid();
    expect(textInput).toHaveAccessibleDescription("Error message");
  },
};

export const InteractionStates: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="${columnStyle}">
      <TextInput v-bind="args" label="Enabled" />
      <TextInput v-bind="args" label="Disabled" disabled />
      <TextInput v-bind="args" label="Read only" value="Read only text" right-icon-action="clean" read-only />
      <TextInput v-bind="args" label="Error" assistive-text-label="Error message" assistive-appearance="error" error />
    </div>
  `),
  play: async ({ canvas }) => {
    expect(canvas.getByRole("textbox", { name: "Disabled" })).not.toHaveAttribute("placeholder");
    expect(canvas.queryByTestId("right-icon")).not.toBeInTheDocument();
  },
};

export const Sizes: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="${columnStyle}">
      <div>
        <h3>Default width (300px)</h3>
        <TextInput v-bind="args" label="Default" />
      </div>
      <div>
        <h3>20px width (truncated to min-width 48px)</h3>
        <TextInput v-bind="args" label="20px" width="20px" />
      </div>
      <div>
        <h3>100% width</h3>
        <TextInput v-bind="args" label="100%" width="100%" />
      </div>
    </div>
  `),
};

export const LabelPosition: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="${columnStyle}">
      <TextInput v-bind="args" label="Top" label-position="top" />
      <TextInput v-bind="args" label="Side" label-position="side" />
    </div>
  `),
};

export const RequiredIndicator: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="${columnStyle}">
      <div>
        <h3>Required (show label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" required show-label-requirement />
      </div>
      <div>
        <h3>Required (hide label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" required />
      </div>
      <div>
        <h3>Not required (show label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" show-label-requirement />
      </div>
      <div>
        <h3>Not required (hide label requirement)</h3>
        <TextInput v-bind="args" width="400px" label="Label" />
      </div>
    </div>
  `),
  play: async ({ canvas }) => {
    const fields = canvas.getAllByRole("textbox");
    expect(fields[0]).toBeRequired();
    expect(fields[2]).not.toBeRequired();
  },
};

export const AssistiveText: Story = {
  args: {
    ...Default.args,
    assistiveTextLabel: "Assistive text",
  },
  render: renderTemplate(`
    <div style="${columnStyle}">
      <TextInput v-bind="args" label="Description" assistive-appearance="description" />
      <TextInput v-bind="args" label="Error" assistive-appearance="error" error />
      <TextInput v-bind="args" label="Success" assistive-appearance="success" />
      <TextInput v-bind="args" label="Link" assistive-appearance="link" />
      <TextInput v-bind="args" label="Error + icon" assistive-appearance="error" show-assistive-icon error />
      <TextInput v-bind="args" label="Success + icon" assistive-appearance="success" show-assistive-icon />
    </div>
  `),
};

export const LeftIcon: Story = {
  args: {
    ...Default.args,
    leftIcon: "search",
  },
  render: renderTemplate(`
    <div style="${columnStyle}">
      <TextInput v-bind="args" label="Search icon" />
      <TextInput v-bind="args" label="Search icon + error" error />
    </div>
  `),
  play: async ({ canvas }) => {
    expect(canvas.getByTestId("left-icon search")).toBeVisible();
    expect(canvas.getByTestId("left-icon error")).toBeVisible();

    await userEvent.click(canvas.getByTestId("left-icon search"));
    expect(canvas.getByRole("textbox", { name: "Search icon" })).toHaveFocus();
  },
};

export const RightIconClean: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    rightIconAction: "clean",
  },
  play: async ({ canvas, args }) => {
    const textInput = canvas.getByRole("textbox");
    expect(canvas.queryByRole("button")).not.toBeInTheDocument();

    await userEvent.type(textInput, "Hello");
    await userEvent.tab();
    expect(canvas.getByRole("button", { name: "Effacer" })).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);

    expect(textInput).toHaveValue("");
    expect(args["onUpdate:value"]).toHaveBeenLastCalledWith("");
    expect(args.onRightIconClick).toHaveBeenCalledTimes(1);
    expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  play: async ({ canvas }) => {
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(canvas.getByRole("textbox")).toHaveFocus();
  },
};

export const EnterKeyDown: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  play: async ({ canvas, args }) => {
    await userEvent.type(canvas.getByRole("textbox"), "Hello{Enter}");
    expect(args.onEnterKeyDown).toHaveBeenCalledWith("Hello");
  },
};

export const KeyboardRightIconVisibility: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    rightIconAction: "visibilityOff",
  },
  play: async ({ canvas }) => {
    const textInput = canvas.getByLabelText("Label");
    await userEvent.type(textInput, "Hello");
    await userEvent.tab();
    expect(textInput).toHaveAttribute("type", "text");
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveAttribute("type", "password");
    expect(canvas.getByRole("button", { name: "Afficher le texte" })).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveAttribute("type", "text");
  },
};
