import {
  TESTING_DOWN_KEY,
  TESTING_ENTER_KEY,
  TESTING_ESCAPE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import { expectLogWarn, focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Select from "../Select.vue";

const meta = {
  title: "Composants/Select/Select",
  component: Select,
  tags: ["autodocs"],
  argTypes: {
    id: { control: "text" },
    label: { control: "text" },
    labelPosition: { control: { type: "select" }, options: ["top", "side"] },
    showLabel: { control: "boolean" },
    isError: { control: "boolean" },
    assistiveAppearance: { control: { type: "select" }, options: ["description", "error", "success", "link"] },
    showAssistiveIcon: { control: "boolean" },
    assistiveTextLabel: { control: "text" },
    showLabelRequirement: { control: "boolean" },
    required: { control: "boolean" },
    options: { control: "object" },
    disabled: { control: "boolean" },
    readonly: { control: "boolean" },
    showResetButton: { control: "boolean" },
    multiple: { control: "boolean" },
    withSelectAll: { control: "boolean" },
    optionToDisplay: {
      control: { type: "select" },
      options: ["first-selected", "last-selected", "highest-selected"],
    },
    compactSpacing: { control: "boolean" },
    placeholder: { control: "text" },
    variant: { control: { type: "select" }, options: ["default", "visibly-selected"] },
    maxHeight: { control: { type: "number" } },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderWithValue: Story["render"] = (args) => ({
  components: { Select },
  setup: () => ({ args, value: ref(args.value) }),
  template: `
    <div style="display: flex; flex-direction: column; gap: 16px">
      <Select v-bind="args" v-model:value="value" />
      <span style="font-family: Arial">Selected value : {{ value?.toString() || "No value" }}</span>
    </div>
  `,
});

export const Default: Story = {
  args: {
    id: "select1",
    label: "Choisir une option",
    showLabel: true,
    isError: false,
    assistiveAppearance: "description",
    showAssistiveIcon: false,
    assistiveTextLabel: "This is a description for the select component.",
    options: [
      { value: "option-1", label: "Option 1" },
      { value: "option-2", label: "Option 2" },
      { value: "option-3", label: "Option 3" },
    ],
    value: "option-2",
    disabled: false,
    readonly: false,
    showResetButton: false,
    withSelectAll: false,
    optionToDisplay: "first-selected",
    compactSpacing: false,
    placeholder: "Select an option",
    required: false,
  },
  render: renderWithValue,
};

const emptyArgs = { ...Default.args, value: "" };

export const States: Story = {
  args: { ...Default.args, value: undefined },
  render: (args) => ({
    components: { Select },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px">
        <Select v-bind="args" id="select-error" is-error />
        <Select v-bind="args" id="select-readonly" readonly value="option-2" />
        <Select v-bind="args" id="select-disabled" disabled />
      </div>
    `,
  }),
};

export const LabelSide: Story = {
  args: { ...Default.args, value: undefined, labelPosition: "side" },
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole("combobox", { name: "Choisir une option" });
    await userEvent.click(select);
    const menu = await within(document.body).findByRole("menu");
    const dropdown = menu.closest<HTMLElement>("[data-dropdown-id]");
    await expect(dropdown?.offsetWidth).toBe(select.offsetWidth);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(select).toHaveFocus();
  },
};

export const ResetButton: Story = {
  args: { ...Default.args, showResetButton: true, onClear: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const select = canvas.getByRole("combobox");
    await userEvent.click(within(select).getByRole("button", { name: "Effacer la sélection", hidden: true }));
    await expect(select).toHaveTextContent("Select an option");
    await expect(select).toHaveAttribute("aria-expanded", "false");
    await expect(select).toHaveFocus();
    await expect(args.onClear).toHaveBeenCalledOnce();
  },
  render: renderWithValue,
};

export const HeaderFooter: Story = {
  args: { ...Default.args, value: undefined, maxHeight: 300 },
  render: (args) => ({
    components: { Select },
    setup: () => ({ args }),
    template: `
      <Select v-bind="args">
        <template #header><div>Filtres</div></template>
        <template #footer><button type="button">Confirmer</button></template>
      </Select>
    `,
  }),
};

export const Error: Story = {
  args: { ...emptyArgs, isError: true },
  render: renderWithValue,
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole("combobox");
    await expect(select).toHaveAttribute("aria-invalid", "true");
    await expect(select).toHaveAccessibleDescription("This is a description for the select component.");
  },
};

const expectNotReachable: Story["play"] = async ({ canvasElement }) => {
  const select = within(canvasElement).getByRole("combobox");
  await userEvent.tab();
  await expect(select).not.toHaveFocus();
  await userEvent.click(select);
  await expect(select).toHaveAttribute("aria-expanded", "false");
};

export const ReadOnly: Story = {
  args: { ...Default.args, value: "option-1", readonly: true },
  render: renderWithValue,
  play: expectNotReachable,
};

export const Disabled: Story = {
  args: { ...emptyArgs, disabled: true },
  render: renderWithValue,
  play: expectNotReachable,
};

export const CompactSpacing: Story = {
  args: { ...emptyArgs, compactSpacing: true },
  render: renderWithValue,
};

export const VisiblySelected: Story = {
  args: { ...emptyArgs, variant: "visibly-selected" },
  render: renderWithValue,
};

export const Multiple: Story = {
  args: { ...Default.args, value: ["option-2", "option-1"], multiple: true, withSelectAll: true },
  render: renderWithValue,
};

export const MultipleInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...Multiple.args },
  render: renderWithValue,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const select = canvas.getByRole("combobox");
    await userEvent.click(within(select).getByRole("button", { name: "Supprimer Option 2", hidden: true }));
    await expect(canvas.getByText("Selected value : option-1")).toBeInTheDocument();
    await expect(select).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(select);
    const items = await within(document.body).findAllByRole("menuitemcheckbox");
    await expect(items[0]).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(items[0]);
    await expect(canvas.getByText("Selected value : option-1,option-2,option-3")).toBeInTheDocument();
    await userEvent.click(items[1]);
    await expect(canvas.getByText("Selected value : option-2,option-3")).toBeInTheDocument();
    await expect(select).toHaveAttribute("aria-expanded", "true");
  },
};

export const CustomSelectBody: Story = {
  args: { ...emptyArgs },
  render: (args) => ({
    components: { Select },
    setup: () => ({ args, value: ref("") }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px">
        <Select v-bind="args" v-model:value="value">
          <template #body>
            <div style="padding: 16px; font-family: Arial">This is a custom body for the select component.</div>
            <button v-for="option in args.options" :key="option.value" @click="value = option.value">
              Select {{ option.label }}
            </button>
          </template>
        </Select>
        <span style="font-family: Arial">Selected value : {{ value || "No value" }}</span>
      </div>
    `,
  }),
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...emptyArgs, showResetButton: true },
  render: renderWithValue,
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole("combobox");
    const body = within(document.body);
    focusElementBeforeComponent();
    await userEvent.tab();
    await expect(select).toHaveFocus();

    await userEvent.keyboard(TESTING_ENTER_KEY);
    await waitFor(() => expect(body.getByRole("menuitem", { name: "Option 1" })).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(select).toHaveTextContent("Option 2");
    await expect(select).toHaveFocus();
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());

    // The button inside has its own keys.
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(select).toHaveTextContent("Select an option");
    await expect(select).toHaveAttribute("aria-expanded", "false");
    await expect(select).toHaveFocus();
  },
};

export const UncontrolledDefaultValue: Story = {
  args: { ...Default.args, value: undefined, defaultValue: "option-3" },
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole("combobox");
    await expect(select).toHaveTextContent("Option 3");
    await userEvent.click(select);
    await userEvent.click(await within(document.body).findByRole("menuitem", { name: "Option 1" }));
    await expect(select).toHaveTextContent("Option 1");
  },
};

export const InvalidValue: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, multiple: true },
  beforeEach: expectLogWarn("Value type does not match the 'multiple' prop."),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("combobox")).not.toBeInTheDocument();
  },
};
