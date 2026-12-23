import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import NumberInput from "../NumberInput.vue";

const meta = {
  title: "Composants/NumberInput/NumberInput",
  component: NumberInput,
  tags: ["autodocs"],
  argTypes: {
    appearance: { control: { type: "radio" }, options: ["brand", "neutral"] },
    incrementPosition: { control: { type: "radio" }, options: ["right", "sides"] },
    isError: { control: "boolean" },
    errorMessage: { control: "text" },
    readOnly: { control: "boolean" },
    label: {
      control: "text",
      description: "Visible label. Leave empty only if aria-label (or aria-labelledby) is set.",
    },
    ariaLabel: { control: "text", description: "Accessible name when label is empty." },
    assistiveTextLabel: { control: "text", description: "Help text below the field when no error is shown." },
    width: { control: "text", description: "Total width (field + steppers). Defaults to 184px when omitted." },
  },
  args: { "onUpdate:value": fn() },
} satisfies Meta<typeof NumberInput>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultArgs = {
  label: "Puissance",
  min: 0,
  max: 100,
  step: 1,
  defaultValue: 50,
  unit: "kW",
  decimalPrecision: 0,
  locale: "fr-FR",
};

const getStepper = (canvasElement: HTMLElement, type: "increment" | "decrement") =>
  canvasElement.querySelector<HTMLButtonElement>(`.number-input-stepper--${type} button`)!;

export const Default: Story = {
  args: defaultArgs,
};

export const Sides: Story = {
  args: {
    ...defaultArgs,
    incrementPosition: "sides",
  },
};

export const Neutral: Story = {
  args: {
    ...defaultArgs,
    appearance: "neutral",
  },
};

export const Compact: Story = {
  args: {
    ...defaultArgs,
    compactSpacing: true,
  },
};

export const CustomWidth: Story = {
  args: {
    ...defaultArgs,
    width: "320px",
  },
};

export const DecimalsFr: Story = {
  args: {
    ...defaultArgs,
    decimalPrecision: 2,
    defaultValue: 12.34,
    max: 999,
  },
};

export const DecimalsEn: Story = {
  args: {
    ...DecimalsFr.args,
    locale: "en-US",
  },
};

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    ...defaultArgs,
    readOnly: true,
  },
  play: async ({ canvas, canvasElement, args }) => {
    const input = canvas.getByRole("spinbutton");
    input.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(getStepper(canvasElement, "increment")).toBeDisabled();
    expect(args["onUpdate:value"]).not.toHaveBeenCalled();
    input.blur();
  },
};

export const WithAssistiveText: Story = {
  args: {
    ...defaultArgs,
    assistiveTextLabel: "Entrez une valeur entre 0 et 100, par pas de 1.",
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("spinbutton", { name: "Puissance" })).toHaveAccessibleDescription(
      "Entrez une valeur entre 0 et 100, par pas de 1.",
    );
  },
};

export const Error: Story = {
  args: {
    ...defaultArgs,
    isError: true,
    errorMessage: "Valeur invalide pour ce champ.",
    assistiveTextLabel: "Ce texte d'aide ne s'affiche pas lorsque error est activé.",
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("spinbutton");
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("Valeur invalide pour ce champ.");
  },
};

export const InteractionPlay: Story = {
  tags: ["!autodocs"],
  args: {
    ...defaultArgs,
    defaultValue: 10,
    decimalPrecision: 2,
  },
  play: async ({ canvas, canvasElement, args }) => {
    const input = canvas.getByRole("spinbutton");

    expect(input).toHaveAttribute("aria-valuemin", "0");
    expect(input).toHaveAttribute("aria-valuemax", "100");
    expect(getStepper(canvasElement, "increment")).toHaveAttribute("aria-hidden", "true");

    await userEvent.clear(input);
    await userEvent.type(input, "1.251212");
    expect(input).toHaveValue("1,25");
    expect(args["onUpdate:value"]).toHaveBeenLastCalledWith(1.25);

    await userEvent.keyboard("{ArrowUp}");
    expect(input).toHaveValue("2,25");
    await userEvent.keyboard("{ArrowDown}");
    expect(input).toHaveValue("1,25");

    await userEvent.click(getStepper(canvasElement, "increment"));
    expect(input).toHaveValue("2,25");
    expect(input).toHaveFocus();

    input.dispatchEvent(new WheelEvent("wheel", { deltaY: 1, cancelable: true }));
    expect(args["onUpdate:value"]).toHaveBeenLastCalledWith(1.25);

    await userEvent.clear(input);
    await userEvent.type(input, "150");
    expect(input).toHaveAccessibleDescription("La valeur doit être comprise entre 0 et 100.");

    await userEvent.clear(input);
    expect(args["onUpdate:value"]).toHaveBeenLastCalledWith(null);
    await userEvent.tab();
    expect(input).toHaveValue("10,00");
    expect(args["onUpdate:value"]).toHaveBeenLastCalledWith(10);
  },
};

export const Controlled: Story = {
  tags: ["!autodocs"],
  render: () => ({
    components: { NumberInput },
    setup: () => ({ value: ref<number | null>(3) }),
    template: `
      <NumberInput v-model:value="value" label="Quantité" :min="0" :max="99" />
      <button @click="value = 7">Set from model</button>
      <span data-testid="model-value">{{ value }}</span>
    `,
  }),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("spinbutton");
    expect(input).toHaveValue("3");

    await userEvent.click(canvas.getByRole("button", { name: "Set from model" }));
    expect(input).toHaveValue("7");

    await userEvent.type(input, "5");
    expect(canvas.getByTestId("model-value")).toHaveTextContent("75");
  },
};

export const RejectedControlled: Story = {
  tags: ["!autodocs"],
  args: {
    label: "Quantité",
    min: 0,
    max: 10,
    value: 3,
  },
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole("spinbutton");
    await userEvent.type(input, "4");
    expect(input).toHaveValue("3");

    await userEvent.click(getStepper(canvasElement, "increment"));
    expect(input).toHaveValue("3");
  },
};

export const EditableControlledDecimal: Story = {
  tags: ["!autodocs"],
  render: () => ({
    components: { NumberInput },
    setup: () => ({ value: ref<number | null>(null) }),
    template: `<NumberInput v-model:value="value" label="Quantité" :min="0" :max="100" :decimal-precision="2" />`,
  }),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("spinbutton");
    expect(input).toHaveValue("");
    await userEvent.type(input, "1");
    expect(input).toHaveValue("1");
    await userEvent.type(input, "2,");
    expect(input).toHaveValue("12,");
    await userEvent.tab();
    expect(input).toHaveValue("12,00");

    await userEvent.clear(input);
    await userEvent.type(input, "34");
    expect(input).toHaveValue("34");
  },
};
