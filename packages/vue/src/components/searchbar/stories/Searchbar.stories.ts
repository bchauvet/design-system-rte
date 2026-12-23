import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import Searchbar from "../Searchbar.vue";

const meta = {
  title: "Composants/Searchbar/Searchbar",
  component: Searchbar,
  tags: ["autodocs"],
  argTypes: {
    id: { control: "text" },
    appearance: {
      control: "select",
      options: ["primary", "secondary"],
    },
    compactSpacing: { control: "boolean" },
    showResetButton: { control: "boolean" },
    assistiveText: { control: "text" },
    value: { control: "text" },
    disabled: { control: "boolean" },
    label: { control: "text" },
  },
  args: { "onUpdate:value": fn(), onSearch: fn(), onClear: fn() },
} satisfies Meta<typeof Searchbar>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderBothAppearances: Story["render"] = (args) => ({
  components: { Searchbar },
  setup: () => ({ args }),
  template: `
    <div style="display: flex; flex-direction: column; gap: 16px; width: fit-content">
      <Searchbar v-bind="args" id="searchbar-primary" appearance="primary" />
      <Searchbar v-bind="args" id="searchbar-secondary" appearance="secondary" />
    </div>
  `,
});

export const Default: Story = {
  args: {
    id: "searchbar-default",
    appearance: "primary",
    showResetButton: true,
    assistiveText: "Texte assistif",
    label: "Rechercher",
    value: "",
    disabled: false,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("search")).toBeVisible();
    expect(canvas.getByRole("textbox", { name: "Rechercher" })).toHaveAccessibleDescription("Texte assistif");
  },
};

export const Appearances: Story = {
  args: {
    ...Default.args,
  },
  render: renderBothAppearances,
};

export const CompactSpacing: Story = {
  args: {
    ...Default.args,
    compactSpacing: true,
  },
  render: renderBothAppearances,
};

export const WithFilledValue: Story = {
  args: {
    ...Default.args,
    value: "Texte recherché",
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("textbox")).toHaveAttribute("placeholder", "Recherche indisponible");
    expect(canvas.getByRole("button", { name: "Rechercher" })).toBeDisabled();
  },
};

export const SearchAndClear: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { Searchbar },
    setup: () => ({ args, value: ref("") }),
    template: `<Searchbar v-bind="args" v-model:value="value" /><p data-testid="model">{{ value }}</p>`,
  }),
  play: async ({ canvas, args }) => {
    const input = canvas.getByRole("textbox");
    await userEvent.type(input, "Luciole{Enter}");
    expect(canvas.getByTestId("model")).toHaveTextContent("Luciole");
    expect(args.onSearch).toHaveBeenLastCalledWith("Luciole");

    await userEvent.click(canvas.getByRole("button", { name: "Rechercher" }));
    expect(args.onSearch).toHaveBeenCalledTimes(2);

    await userEvent.click(canvas.getByRole("button", { name: "Effacer" }));
    expect(input).toHaveValue("");
    expect(args.onClear).toHaveBeenCalledTimes(1);
  },
};

export const FocusWithin: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  play: async ({ canvas, canvasElement }) => {
    const isHighlighted = () => canvasElement.querySelector("[data-highlighted='true']") !== null;

    await userEvent.click(canvas.getByRole("textbox"));
    expect(isHighlighted()).toBe(true);
    await userEvent.tab();
    expect(canvas.getByRole("button", { name: "Rechercher" })).toHaveFocus();
    expect(isHighlighted()).toBe(true);
    await userEvent.tab();
    expect(isHighlighted()).toBe(false);
  },
};
