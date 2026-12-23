import {
  TESTING_BACKSPACE_KEY,
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { computed, ref } from "vue";

import Button from "../../button/Button.vue";
import Chip from "../Chip.vue";

const meta = {
  title: "Composants/Chip/Chip",
  component: Chip,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Label of the chip",
    },
    disabled: {
      control: "boolean",
    },
    compactSpacing: {
      control: "boolean",
      description: "Whether the chip should be compact",
    },
    type: {
      control: "select",
      options: ["single", "multi", "input"],
      description: "Type of the chip",
    },
    appearance: {
      control: "select",
      options: ["brand", "neutral"],
      description: "Appearance of the chip",
    },
  },
  args: { onClick: fn(), onClose: fn() },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { id: "option-1", label: "Option 1" },
  { id: "option-2", label: "Option 2" },
  { id: "option-3", label: "Option 3" },
];

export const Default: Story = {
  args: {
    id: "chip-1",
    label: "Label",
    selected: false,
    disabled: false,
    compactSpacing: false,
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
  play: async ({ canvas, args }) => {
    const chip = canvas.getByRole("radio");
    expect(chip).toHaveAttribute("aria-disabled", "true");

    chip.focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    chip.click();
    expect(args.onClick).not.toHaveBeenCalled();
    chip.blur();
  },
};

export const SingleSelect: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { Chip },
    setup: () => {
      const selectedId = ref<string | null>(null);
      const toggle = (id: string) => {
        selectedId.value = selectedId.value === id ? null : id;
      };
      const selectedLabel = computed(() => options.find(({ id }) => id === selectedId.value)?.label ?? "Aucune");
      return { args, options, selectedId, selectedLabel, toggle };
    },
    template: `
      <p style="font-family: Arial, sans-serif; margin-top: 20px">Chip sélectionnée: {{ selectedLabel }}</p>
      <div style="display: flex; gap: 30px; flex-direction: column">
        <div v-for="appearance in ['brand', 'neutral']" :key="appearance">
          <p style="font-family: Arial, sans-serif">Appearance: {{ appearance }}</p>
          <div style="display: flex; gap: 10px" role="radiogroup" :data-testid="'chip-group-' + appearance">
            <Chip
              v-for="{ id, label } in options"
              :key="id"
              :label="label"
              :selected="selectedId === id"
              type="single"
              :appearance="appearance"
              :compact-spacing="args.compactSpacing"
              :disabled="args.disabled"
              @click="toggle(id)"
            />
          </div>
        </div>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    const chips = within(canvas.getByTestId("chip-group-brand")).getAllByRole("radio");

    await userEvent.click(chips[0]);
    expect(chips[0]).toHaveAttribute("aria-checked", "true");

    await userEvent.click(chips[1]);
    expect(chips[1]).toHaveAttribute("aria-checked", "true");
    expect(chips[0]).toHaveAttribute("aria-checked", "false");

    await userEvent.tab();
    expect(chips[2]).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(chips[2]).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(chips[2]).toHaveAttribute("aria-checked", "false");
  },
};

export const MultiSelect: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    components: { Chip },
    setup: () => {
      const selectedIds = ref<string[]>([]);
      const toggle = (id: string) => {
        selectedIds.value = selectedIds.value.includes(id)
          ? selectedIds.value.filter((selectedId) => selectedId !== id)
          : [...selectedIds.value, id];
      };
      return { args, options, selectedIds, toggle };
    },
    template: `
      <div style="display: flex; gap: 30px; flex-direction: column">
        <div v-for="appearance in ['brand', 'neutral']" :key="appearance">
          <p style="font-family: Arial, sans-serif">Appearance: {{ appearance }}</p>
          <div style="display: flex; gap: 10px" role="group">
            <Chip
              v-for="{ id, label } in options"
              :key="id"
              :label="label"
              :selected="selectedIds.includes(id)"
              type="multi"
              :appearance="appearance"
              :compact-spacing="args.compactSpacing"
              :disabled="args.disabled"
              @click="toggle(id)"
            />
          </div>
        </div>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    const chips = canvas.getAllByRole("checkbox");

    await userEvent.click(chips[0]);
    await userEvent.click(chips[1]);
    expect(chips[0]).toHaveAttribute("aria-checked", "true");
    expect(chips[1]).toHaveAttribute("aria-checked", "true");

    await userEvent.click(chips[1]);
    expect(chips[1]).toHaveAttribute("aria-checked", "false");

    await userEvent.tab();
    expect(chips[2]).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(chips[2]).toHaveAttribute("aria-checked", "true");
  },
};

export const Input: Story = {
  args: {
    ...Default.args,
    type: "input",
  },
  // Native field until the TextInput component is available in this package.
  render: (args) => ({
    components: { Button, Chip },
    setup: () => {
      const inputValue = ref("");
      const values = ref(["Chip 1", "Chip 2"]);
      const addValue = () => {
        if (inputValue.value && !values.value.includes(inputValue.value)) {
          values.value.push(inputValue.value);
          inputValue.value = "";
        }
      };
      const removeValue = (value: string) => {
        values.value = values.value.filter((currentValue) => currentValue !== value);
      };
      return { args, inputValue, values, addValue, removeValue };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 10px">
        <form style="display: flex; gap: 10px; align-items: end" @submit.prevent="addValue">
          <label>Ajouter un chip <input v-model="inputValue" /></label>
          <Button label="Ajouter" type="submit" />
        </form>
        <div
          v-for="appearance in ['brand', 'neutral']"
          :key="appearance"
          style="display: flex; gap: 10px"
          role="listbox"
          :aria-label="'Chips list ' + appearance"
        >
          <Chip
            v-for="value in values"
            :key="value"
            :label="value"
            type="input"
            :appearance="appearance"
            :disabled="args.disabled"
            @click="args.onClick"
            @close="removeValue(value)"
          />
        </div>
      </div>
    `,
  }),
};

export const InputInteraction: Story = {
  tags: ["!autodocs"],
  args: {
    ...Input.args,
  },
  render: Input.render,
  play: async ({ canvas, args }) => {
    const getChips = () => within(canvas.getByRole("listbox", { name: "Chips list brand" })).queryAllByRole("option");

    await userEvent.type(canvas.getByRole("textbox"), "New Chip");
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(getChips()).toHaveLength(3);

    await userEvent.click(within(getChips()[0]).getByRole("button", { name: "Supprimer Chip 1" }));
    expect(getChips()).toHaveLength(2);

    getChips()[0].focus();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(getChips()).toHaveLength(1);

    getChips()[0].focus();
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    expect(getChips()).toHaveLength(0);

    expect(args.onClick).not.toHaveBeenCalled();
  },
};
