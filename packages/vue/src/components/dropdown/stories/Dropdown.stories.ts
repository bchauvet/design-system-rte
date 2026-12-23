import {
  TESTING_DOWN_KEY,
  TESTING_ESCAPE_KEY,
  TESTING_UP_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { computed, ref } from "vue";

import Button from "../../button/Button.vue";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import Modal from "../../modal/Modal.vue";
import Dropdown from "../Dropdown.vue";
import DropdownItem from "../dropdownItem/DropdownItem.vue";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const meta: Meta<typeof Dropdown> = {
  title: "Composants/Dropdown",
  id: "Dropdown",
  tags: ["autodocs"],
  component: Dropdown,
  argTypes: {
    position: {
      control: "select",
      options: ["auto", "top", "bottom", "left", "right"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

const containerStyle =
  "position: relative; width: 800px; height: 200px; display: flex; justify-content: space-between; gap: 500px";

/** Dropdown opened by a button, with the content given as a template. */
const renderDropdown =
  ({ triggerLabel = "Click Me!", content = "" }: { triggerLabel?: string; content: string }): Story["render"] =>
  (args) => ({
    components: { Dropdown, DropdownItem },
    setup: () => ({ args, isOpen: ref(false), triggerLabel, handleClick }),
    template: `
      <div style="${containerStyle}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger>
            <button style="color: black" @click="isOpen = true">{{ triggerLabel }}</button>
          </template>
          ${content}
        </Dropdown>
      </div>
    `,
  });

const handleClick = fn();

const getMenuContent = (criticalProp = "") => `
  <DropdownItem label="Messages" left-icon="mail" has-separator @click="handleClick" />
  <DropdownItem label="Actions" left-icon="settings" ${criticalProp}>
    <DropdownItem label="Edit" left-icon="edit">
      <DropdownItem label="Cut" left-icon="cut" trailing-text="⌘X" />
      <DropdownItem label="Copy" left-icon="copy" trailing-text="⌘X" @click="handleClick" />
      <DropdownItem label="Paste" left-icon="paste" trailing-text="⌘V" />
    </DropdownItem>
    <DropdownItem label="Archive" left-icon="archive" />
    <DropdownItem label="Delete" left-icon="delete" />
  </DropdownItem>
  <DropdownItem label="Help" left-icon="help" />
  <DropdownItem label="More information" left-icon="info" has-separator ${criticalProp} />
  <DropdownItem label="First option" has-indent />
  <DropdownItem label="Second option" has-indent />
  <DropdownItem label="Third option" has-separator has-indent />
  <DropdownItem label="Username" left-icon="user-circle" disabled ${criticalProp} />
`;

async function openDropdown(canvasElement: HTMLElement, name: string | RegExp = "Click Me!") {
  handleClick.mockClear();
  const trigger = within(canvasElement).getByRole("button", { name });
  await userEvent.click(trigger);
  const menu = await within(document.body).findByRole("menu");
  return { trigger, menu };
}

export const Default: Story = {
  args: { dropdownId: "storybook-dropdown" },
  render: renderDropdown({ content: getMenuContent() }),
};

export const WithBadge: StoryObj = {
  args: {
    badgeContent: "number",
    badgeType: "indicator",
    badgeIcon: "settings",
    showBadge: true,
    badgeCount: 5,
  },
  argTypes: {
    badgeContent: {
      control: "select",
      options: ["number", "icon", "empty"],
    },
    badgeType: {
      control: "select",
      options: ["brand", "neutral", "indicator"],
    },
    badgeIcon: {
      control: "select",
      options: ["", ...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
    },
    showBadge: { control: "boolean" },
    badgeCount: { control: "number" },
    badgeSize: {
      control: "select",
      options: ["xs", "s", "m", "l"],
    },
  },
  render: (args) => ({
    components: { Dropdown, DropdownItem },
    setup: () => ({ args, isOpen: ref(false) }),
    template: `
      <div style="${containerStyle}">
        <Dropdown v-model:is-open="isOpen" dropdown-id="storybook-dropdown-with-badge" style="width: 250px">
          <template #trigger><button style="color: black" @click="isOpen = true">Click Me!</button></template>
          <DropdownItem label="Messages" left-icon="mail" v-bind="args" />
          <DropdownItem label="Username" left-icon="user-circle" href="/username" />
        </Dropdown>
      </div>
    `,
  }),
};

export const KeyboardNavigation: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const { trigger, menu } = await openDropdown(canvasElement);
    const items = within(menu).getAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());

    await userEvent.keyboard(TESTING_DOWN_KEY);
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    await expect(items[0]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    await expect(items[items.length - 1]).toHaveFocus();

    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

export const SubmenuNavigation: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const { trigger, menu } = await openDropdown(canvasElement);
    const body = within(document.body);
    const actions = within(menu).getByRole("menuitem", { name: "Actions" });
    await waitFor(() => expect(within(menu).getAllByRole("menuitem")[0]).toHaveFocus());

    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard("{Enter}");
    await expect(actions).toHaveAttribute("aria-expanded", "true");
    const edit = await body.findByRole("menuitem", { name: "Edit" });
    await waitFor(() => expect(edit).toHaveFocus());

    await userEvent.tab({ shift: true });
    await expect(actions).toHaveFocus();
    await waitFor(() => expect(edit).not.toBeInTheDocument());

    // With the pointer, down to the last level.
    await userEvent.hover(actions);
    await userEvent.hover(await body.findByRole("menuitem", { name: "Edit" }));
    await userEvent.click(await body.findByRole("menuitem", { name: /Copy/ }));
    await expect(handleClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

export const DisabledItem: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: renderDropdown({
    content: `
      <DropdownItem label="Messages" disabled @click="handleClick" />
      <DropdownItem label="Lien" href="#disabled-link" disabled @click="handleClick" />
    `,
  }),
  play: async ({ canvasElement }) => {
    const { menu } = await openDropdown(canvasElement);
    for (const item of within(menu).getAllByRole("menuitem")) {
      await expect(item).toHaveAttribute("aria-disabled", "true");
      item.click();
      item.focus();
      await userEvent.keyboard("{Enter}");
    }
    within(menu).getByRole("link").click();
    await expect(handleClick).not.toHaveBeenCalled();
    await expect(window.location.hash).not.toBe("#disabled-link");
    await expect(menu).toBeInTheDocument();
  },
};

export const KeyboardNavigationWithLink: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: renderDropdown({
    content: `
      <DropdownItem label="Messages" left-icon="mail" href="#messages" @click="handleClick" />
      <DropdownItem label="Username" left-icon="user-circle" href="#username" />
    `,
  }),
  play: async ({ canvasElement }) => {
    const { menu } = await openDropdown(canvasElement);
    const items = within(menu).getAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    await expect(items[0]).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect(handleClick).toHaveBeenCalledOnce();
    await expect(window.location.hash).toBe("#messages");
    await waitFor(() => expect(menu).not.toBeInTheDocument());
  },
};

export const WithCheckbox: Story = {
  args: { ...Default.args, autoClose: false },
  render: (args) => ({
    components: { Dropdown, DropdownItem },
    setup: () => {
      const options = ["Vent", "Solaire", "Hydraulique"];
      const selected = ref(["Vent"]);
      const isAllSelected = computed(() => selected.value.length === options.length);
      const toggle = (option: string) => {
        selected.value = selected.value.includes(option)
          ? selected.value.filter((other) => other !== option)
          : [...selected.value, option];
      };
      const toggleAll = () => {
        selected.value = isAllSelected.value ? [] : options;
      };
      return { args, isOpen: ref(false), options, selected, isAllSelected, toggle, toggleAll };
    },
    template: `
      <div style="${containerStyle}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger><button style="color: black" @click="isOpen = true">Click Me!</button></template>
          <DropdownItem
            label="Toutes"
            has-checkbox
            has-separator
            :is-selected="isAllSelected"
            :is-indeterminate="selected.length > 0 && !isAllSelected"
            @click="toggleAll"
          />
          <DropdownItem
            v-for="option in options"
            :key="option"
            :label="option"
            has-checkbox
            :is-selected="selected.includes(option)"
            @click="toggle(option)"
          />
        </Dropdown>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const { menu } = await openDropdown(canvasElement);
    const items = within(menu).getAllByRole("menuitemcheckbox");
    await waitFor(() => expect(items[0]).toHaveFocus());
    await expect(items[0]).toHaveAttribute("aria-checked", "mixed");

    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard("{Enter}");
    await expect(items[2]).toHaveAttribute("aria-checked", "true");

    await userEvent.click(items[3]);
    await expect(items[0]).toHaveAttribute("aria-checked", "true");
    await userEvent.click(items[0]);
    await expect(items[1]).toHaveAttribute("aria-checked", "false");
    await expect(menu).toBeInTheDocument();
  },
};

const MOCKUP_ITEMS = [
  { label: "Messages", leftIcon: "mail", hasSeparator: true },
  { label: "Actions", leftIcon: "settings" },
  { label: "Help", leftIcon: "help" },
  { label: "More information", leftIcon: "info", hasSeparator: true },
  { label: "First option", hasIndent: true },
  { label: "Second option", hasIndent: true },
  { label: "Third option", hasSeparator: true, hasIndent: true },
  { label: "Username", leftIcon: "user-circle", disabled: true },
];

export const WithProjectedHeaderAndFooter: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: (args) => ({
    components: { Dropdown, DropdownItem },
    setup: () => ({ args, isOpen: ref(false), items: MOCKUP_ITEMS }),
    template: `
      <div style="${containerStyle}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger>
            <button style="color: black" @click="isOpen = true">Menu with Header/Footer ⬇</button>
          </template>
          <template #header><div style="padding: 8px 16px; font-weight: bold">Dropdown Header</div></template>
          <DropdownItem v-for="item in items" :key="item.label" v-bind="item" />
          <template #footer><div style="padding: 8px 16px; font-weight: bold">Dropdown Footer</div></template>
        </Dropdown>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const { menu } = await openDropdown(canvasElement, /menu with header\/footer/i);
    const dropdown = menu.closest("[data-dropdown-id]");
    await expect(dropdown?.querySelector(".rte-dropdown-menu-header")).toHaveTextContent("Dropdown Header");
    await expect(dropdown?.querySelector(".rte-dropdown-menu-footer")).toHaveTextContent("Dropdown Footer");
  },
};

export const WithFilterableHeader: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: (args) => ({
    components: { Dropdown, DropdownItem },
    setup: () => {
      const filter = ref("");
      const items = computed(() =>
        MOCKUP_ITEMS.slice(0, 3).filter(({ label }) => label.toLowerCase().includes(filter.value.toLowerCase())),
      );
      return { args, isOpen: ref(false), filter, items };
    },
    template: `
      <div style="${containerStyle}">
        <Dropdown v-bind="args" v-model:is-open="isOpen" style="width: 250px">
          <template #trigger>
            <button style="color: black" @click="isOpen = true">Filterable Menu ⬇</button>
          </template>
          <template #header>
            <div style="padding: 8px 16px">
              <input
                v-model="filter"
                type="text"
                placeholder="Filter items..."
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box"
              />
            </div>
          </template>
          <DropdownItem v-for="item in items" :key="item.label" v-bind="item" />
        </Dropdown>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const { menu } = await openDropdown(canvasElement, /filterable menu/i);
    const filterInput = within(document.body).getByPlaceholderText("Filter items...");
    await userEvent.type(filterInput, "Help");
    await waitFor(() => expect(within(menu).getAllByRole("menuitem")).toHaveLength(1));
    await expect(filterInput).toHaveFocus();
  },
};

export const WithCustomBody: Story = {
  args: { ...Default.args, isList: false },
  render: renderDropdown({
    triggerLabel: "Custom Body Menu ⬇",
    content: `
      <div style="padding: 16px; color: black">
        This is a custom body content. You can put anything you want here, like text, images, or even other components!
      </div>
    `,
  }),
};

export const WithCritical: Story = {
  args: { dropdownId: "storybook-dropdown-critical" },
  render: renderDropdown({ content: getMenuContent("is-critical") }),
};

export const DropdownInModal: Story = {
  tags: ["!autodocs"],
  render: () => ({
    components: { Button, Dropdown, DropdownItem, Modal },
    setup: () => ({ isModalOpen: ref(false), isOpen: ref(false) }),
    template: `
      <Button label="Open Modal" @click="isModalOpen = true" />
      <Modal v-model:is-open="isModalOpen" title="Modal avec menu">
        <Dropdown v-model:is-open="isOpen">
          <template #trigger><Button label="Click Me!" @click="isOpen = true" /></template>
          <DropdownItem label="Actions"><DropdownItem label="Archive" /></DropdownItem>
        </Dropdown>
        <template #primaryButton><Button label="Continue" /></template>
      </Modal>
    `,
  }),
  play: async ({ canvasElement }) => {
    const body = within(document.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open Modal" }));
    const modal = await body.findByRole("dialog");
    const { trigger, menu } = await openDropdown(modal);

    await userEvent.hover(within(menu).getByRole("menuitem"));
    const submenuItem = await body.findByRole("menuitem", { name: "Archive" });
    for (const element of [menu, submenuItem]) {
      await expect(element.closest("[data-dropdown-id]")).toHaveAttribute("data-overlay-level", "high");
    }

    await waitFor(() => expect(submenuItem).toHaveFocus());
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    await expect(modal).toHaveAttribute("data-open", "true");
  },
};
