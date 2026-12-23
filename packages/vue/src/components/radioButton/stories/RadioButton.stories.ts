import {
  RADIO_BUTTON_DISABLED_AND_ERROR,
  RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR,
  RADIO_BUTTON_READ_ONLY_AND_ERROR,
} from "@design-system-rte/core/components/radio-button/radio-button.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import { acceptLogError } from "../../../../.storybook/testing/testing.utils";
import RadioButton from "../RadioButton.vue";

const meta = {
  title: "Composants/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  argTypes: {
    labelText: { control: "text" },
    groupName: { control: "text" },
    isDisabled: { control: "boolean" },
    isError: { control: "boolean" },
    isReadOnly: { control: "boolean" },
    errorText: { control: "text" },
    descriptionText: { control: "text" },
  },
  args: { onChange: fn() },
} satisfies Meta<typeof RadioButton>;

export default meta;

type Story = StoryObj<typeof meta>;

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { RadioButton },
    setup: () => ({ args, selectedValue: ref("a") }),
    template,
  });

export const Default: Story = {
  args: {
    labelText: "Radio Button",
    value: "radio-button",
    groupName: "radio-group",
    isDisabled: false,
    isError: false,
    isReadOnly: false,
  },
  play: async ({ canvas, args }) => {
    const radioButton = canvas.getByRole("radio", { name: "Radio Button" });
    await userEvent.click(radioButton);
    expect(radioButton).toBeChecked();
    expect(args.onChange).toHaveBeenCalledTimes(1);
  },
};

export const WithAssistiveText: Story = {
  args: {
    ...Default.args,
    labelText: "Livraison standard",
    value: "standard-delivery",
    groupName: "assistive-text-radio-group",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    errorText: "",
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible();
    expect(canvas.getByRole("radio", { name: "Livraison standard" })).toHaveAccessibleDescription(
      "Livraison sous 3 à 5 jours ouvrés.",
    );
  },
};

export const States: Story = {
  args: {
    ...Default.args,
    groupName: "states-radio-group",
  },
  render: renderTemplate(`
    <div style="display: flex; gap: 8px">
      <RadioButton v-bind="args" label-text="Disabled" value="disabled-radio-button" is-disabled />
      <RadioButton v-bind="args" label-text="Error" value="error-radio-button" is-error />
      <RadioButton v-bind="args" label-text="Read Only" value="readonly-radio-button" is-read-only />
      <RadioButton v-bind="args" label-text="Initially Checked" value="initial-checked-radio-button" is-checked />
    </div>
  `),
};

export const Controlled: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <RadioButton
      v-for="value in ['a', 'b']"
      :key="value"
      group-name="controlled"
      :label-text="value"
      :value="value"
      :is-checked="selectedValue === value"
      @change="selectedValue = value"
    />
    <RadioButton group-name="refused" label-text="refused" value="refused" :is-checked="false" />
    <RadioButton group-name="controlled" label-text="read only" value="c" is-read-only :is-checked="false" />
  `),
  play: async ({ canvas }) => {
    const getRadio = (name: string) => canvas.getByRole<HTMLInputElement>("radio", { name });

    await userEvent.click(getRadio("b"));
    expect(getRadio("b")).toBeChecked();
    expect(getRadio("a")).not.toBeChecked();

    await userEvent.click(getRadio("refused"));
    expect(getRadio("refused")).not.toBeChecked();

    getRadio("read only").click();
    expect(getRadio("read only")).not.toBeChecked();
    expect(getRadio("b")).toBeChecked();
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    labelText: "Disabled",
    groupName: "disabled-radio-group",
    isDisabled: true,
  },
};

export const DisabledWithAssistiveText: Story = {
  args: {
    ...WithAssistiveText.args,
    isDisabled: true,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("radio", { name: "Livraison standard" })).toBeDisabled();
    expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.").parentElement).toHaveAttribute(
      "data-disabled",
      "true",
    );
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    labelText: "Read Only",
    groupName: "readonly-radio-group",
    isReadOnly: true,
  },
};

export const Error: Story = {
  args: {
    ...WithAssistiveText.args,
    labelText: "Error",
    value: "error-radio-button",
    groupName: "error-radio-group",
    isError: true,
    errorText: "Sélectionnez une option valide.",
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("Sélectionnez une option valide.")).toBeVisible();
    expect(canvas.getByRole("radio", { name: "Error" })).toHaveAccessibleDescription(
      "Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.",
    );
  },
};

export const InactiveErrorText: Story = {
  tags: ["!autodocs"],
  args: {
    ...WithAssistiveText.args,
    errorText: "Sélectionnez une option valide.",
  },
  play: async ({ canvas }) => {
    expect(canvas.queryByText("Sélectionnez une option valide.")).not.toBeInTheDocument();
    expect(canvas.getByRole("radio")).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  },
};

export const DisabledAndError: Story = {
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    isDisabled: true,
  },
  beforeEach: () => acceptLogError(RADIO_BUTTON_DISABLED_AND_ERROR),
  play: async ({ canvas }) => {
    expect(canvas.queryByRole("radio")).not.toBeInTheDocument();
  },
};

export const ReadOnlyAndError: Story = {
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    isReadOnly: true,
  },
  beforeEach: () => acceptLogError(RADIO_BUTTON_READ_ONLY_AND_ERROR),
  play: async ({ canvas }) => {
    expect(canvas.queryByRole("radio")).not.toBeInTheDocument();
  },
};

export const InitialChecked: Story = {
  args: {
    ...Default.args,
    labelText: "Initially Checked",
    groupName: "initial-checked-radio-group",
    isChecked: true,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("radio", { name: "Initially Checked" })).toBeChecked();
  },
};

export const HiddenLabel: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    labelText: "",
    groupName: "hidden-label-radio-group",
  },
  beforeEach: () => acceptLogError(RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR),
  play: async ({ canvas }) => {
    expect(canvas.queryByRole("radio")).not.toBeInTheDocument();
  },
};

export const HiddenLabelWithAriaLabelOnly: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    labelText: "",
    ariaLabel: "Radio Button",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    groupName: "hidden-label-aria-only-radio-group",
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("radio", { name: "Radio Button" })).toHaveAccessibleDescription(
      "Livraison sous 3 à 5 jours ouvrés.",
    );
  },
};
