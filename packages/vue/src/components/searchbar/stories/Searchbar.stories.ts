import { DROPDOWN_OFFSET } from "@design-system-rte/core/components/searchbar/searchbar.constants";
import {
  TESTING_DOWN_KEY,
  TESTING_ENTER_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { computed, onMounted, ref } from "vue";

import Dropdown from "../../dropdown/Dropdown.vue";
import DropdownItem from "../../dropdown/dropdownItem/DropdownItem.vue";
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

/** Search field completed by a dropdown of the same width. */
const renderWithDropdown =
  ({ allOptions, minLength }: { allOptions: string[]; minLength: number }): Story["render"] =>
  (args) => ({
    components: { Dropdown, DropdownItem, Searchbar },
    setup: () => {
      const query = ref("");
      const isOpen = ref(false);
      const options = computed(() => {
        if (query.value.length < minLength) {
          return [];
        }
        return minLength === 0
          ? allOptions
          : allOptions.filter((option) => option.toLowerCase().includes(query.value.toLowerCase()));
      });

      const wrapper = ref<HTMLElement>();
      const width = ref<string>();
      onMounted(() => {
        width.value = `${wrapper.value?.offsetWidth}px`;
      });

      const update = (value: string) => {
        query.value = value;
        isOpen.value = options.value.length > 0;
      };
      const open = () => {
        isOpen.value = options.value.length > 0;
      };
      const select = (option: string) => {
        query.value = option;
      };
      return { args, query, isOpen, options, wrapper, width, update, open, select, DROPDOWN_OFFSET };
    },
    template: `
      <div ref="wrapper" style="width: fit-content">
        <Dropdown
          v-model:is-open="isOpen"
          :dropdown-id="args.id + '-dropdown'"
          :offset="DROPDOWN_OFFSET"
          :autofocus="false"
          :style="{ width }"
        >
          <template #trigger>
            <Searchbar v-bind="args" :value="query" @focus="open" @update:value="update" />
          </template>
          <DropdownItem v-for="option in options" :key="option" :label="option" @click="select(option)" />
        </Dropdown>
      </div>
    `,
  });

export const WithDropdown: Story = {
  args: {
    ...Default.args,
    id: "searchbar-with-dropdown",
    assistiveText: "Select a filter option before typing",
  },
  render: renderWithDropdown({ allOptions: ["option1", "option2", "option3"], minLength: 0 }),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox");
    await userEvent.click(input);
    const menu = await within(document.body).findByRole("menu");
    await expect(input).toHaveFocus();
    await userEvent.click(within(menu).getByRole("menuitem", { name: "option2" }));
    await expect(input).toHaveValue("option2");
    await waitFor(() => expect(menu).not.toBeInTheDocument());
  },
};

export const WithFilteredOptions: Story = {
  args: { ...Default.args, id: "searchbar-filtered" },
  render: renderWithDropdown({
    allOptions: [
      "Apple",
      "Apple2",
      "Banana",
      "Banana2",
      "Cherry",
      "Date",
      "Elderberry",
      "Fig",
      "Grape",
      "Honeydew",
      "Kiwi",
      "Lemon",
    ],
    minLength: 3,
  }),
};

export const KeyboardNavigationWithFilteredOptions: Story = {
  args: {
    id: "searchbar-keyboard-navigation",
    appearance: "primary",
    assistiveText: "Type at least 3 characters to filter options",
    onSearch: fn(),
  },
  render: renderWithDropdown({ allOptions: ["Apple", "Apple2"], minLength: 3 }),
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox");
    await userEvent.type(input, "app");
    const menu = await within(document.body).findByRole("menu");
    const items = within(menu).getAllByRole("menuitem");
    await expect(input).toHaveFocus();

    await userEvent.tab();
    await expect(items[0]).toHaveFocus();
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(input).toHaveValue("Apple2");
    await waitFor(() => expect(menu).not.toBeInTheDocument());

    await userEvent.type(input, TESTING_ENTER_KEY);
    await expect(args.onSearch).toHaveBeenCalledWith("Apple2");
  },
};
