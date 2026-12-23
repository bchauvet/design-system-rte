import {
  disabledItemsScenarioData,
  disabledItemsScenarioSelectedId,
} from "@design-system-rte/core/components/treeview/treeview-disabled-items.story-data";
import type {
  TreeviewActionMenuItem,
  TreeviewItemProps,
} from "@design-system-rte/core/components/treeview/treeview-item.interface";
import {
  largeExpansionNestedScenarioData,
  largeExpansionScenarioData,
} from "@design-system-rte/core/components/treeview/treeview-large-expansion.story-data";
import {
  TESTING_ARROW_LEFT_KEY,
  TESTING_ARROW_RIGHT_KEY,
  TESTING_DOWN_KEY,
  TESTING_SPACE_KEY,
  TESTING_UP_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import Treeview from "../Treeview.vue";

const renderTreeview =
  (style: string) =>
  (args: object): object => ({
    components: { Treeview },
    setup: () => ({ args }),
    template: `<div style="${style}"><Treeview v-bind="args" aria-label="Arborescence" /></div>`,
  });

const meta = {
  title: "Composants/Treeview/Treeview",
  component: Treeview,
  render: renderTreeview("min-width: 200px"),
} satisfies Meta<typeof Treeview>;

export default meta;
type Story = StoryObj<typeof meta>;

const documents: TreeviewItemProps[] = [
  {
    id: "documents",
    labelText: "Documents",
    icon: "folder",
    isOpen: true,
    items: [
      {
        id: "work",
        labelText: "Work",
        icon: "folder",
        items: [
          { id: "project-a", labelText: "Project A" },
          { id: "project-b", labelText: "Project B" },
        ],
      },
      { id: "personal", labelText: "Personal", icon: "folder" },
    ],
  },
];
const navigationData = [{ id: "home", labelText: "Home", icon: "home" }, ...documents];

const actionMenuItems: TreeviewActionMenuItem[] = [
  { label: "Edit", leftIcon: "edit", hasSeparator: true, onClick: fn() },
  { label: "Duplicate", leftIcon: "copy" },
  { label: "Delete", leftIcon: "delete", hasSeparator: true },
  { label: "Rename", leftIcon: "edit" },
];

const withAction = (items: TreeviewItemProps[], action: Partial<TreeviewItemProps>): TreeviewItemProps[] =>
  items.map((item) => ({ ...item, ...action, ...(item.items && { items: withAction(item.items, action) }) }));

const getItem = (canvasElement: HTMLElement, id: string) =>
  canvasElement.querySelector<HTMLElement>(`[data-item-id="${id}"]`)!;
const getPart = (canvasElement: HTMLElement, id: string, part: "checkbox" | "chevron" | "content" | "action") =>
  getItem(canvasElement, id).querySelector<HTMLElement>(`[data-treeview-focusable="${part}"]`)!;

export const Default: Story = {
  args: {
    items: [
      { id: "home", labelText: "Accueil", icon: "home" },
      { id: "settings", labelText: "Paramètres", icon: "settings" },
    ],
  },
};

const createConnectorLinesData = (isMiddleOpen: boolean): TreeviewItemProps[] => [
  {
    id: "root",
    labelText: "Root",
    icon: "folder",
    isOpen: true,
    items: [
      {
        id: "first",
        labelText: "First (branch/T-shape)",
        icon: "folder",
        isOpen: true,
        items: [
          { id: "first-1", labelText: "First-1 (branch)", icon: "folder", isOpen: true },
          {
            id: "first-2",
            labelText: "First-2 (corner/L-shape)",
            icon: "folder",
            isOpen: true,
            items: [{ id: "first-2-a", labelText: "First-2-a (level 4)", icon: "folder" }],
          },
        ],
      },
      {
        id: "middle",
        labelText: "Middle (branch/T-shape)",
        icon: "folder",
        isOpen: isMiddleOpen,
        items: [{ id: "middle-1", labelText: "Middle-1 (corner/L-shape)", icon: "folder" }],
      },
      { id: "last", labelText: "Last (corner/L-shape)", icon: "folder" },
    ],
  },
];

export const NestedItems: Story = {
  args: { items: createConnectorLinesData(true) },
};

export const Compact: Story = {
  args: { items: navigationData, isCompact: true },
};

export const PreselectedState: Story = {
  args: { items: createConnectorLinesData(false), selectedId: "first-2" },
};

export const PreselectedPath: Story = {
  tags: ["!autodocs"],
  args: { items: createConnectorLinesData(false), selectedPath: "0-0-1" },
  play: async ({ canvasElement }) => {
    await expect(getItem(canvasElement, "first-2")).toHaveAttribute("aria-selected", "true");
  },
};

export const SelectionExclusive: Story = {
  args: { items: navigationData, "onUpdate:selectedId": fn() },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(getPart(canvasElement, "home", "content"));
    await expect(getItem(canvasElement, "home")).toHaveAttribute("aria-selected", "true");
    await userEvent.click(getPart(canvasElement, "documents", "content"));
    await expect(getItem(canvasElement, "home")).toHaveAttribute("aria-selected", "false");
    await expect(getItem(canvasElement, "documents")).toHaveAttribute("aria-selected", "true");
    await expect(args["onUpdate:selectedId"]).toHaveBeenLastCalledWith("documents");
  },
};

export const ActionIconDropdown: Story = {
  args: { items: withAction(documents, { actionIcon: "more-horiz", actionMenuItems }) },
};

export const ActionMenuInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...ActionIconDropdown.args },
  play: async ({ canvasElement }) => {
    const body = within(document.body);
    const actionButton = getPart(canvasElement, "documents", "action");
    getPart(canvasElement, "documents", "content").focus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await expect(actionButton).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await waitFor(() => expect(body.getByRole("menuitem", { name: "Edit" })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await expect(actionMenuItems[0].onClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(actionButton).toHaveFocus();
    await expect(getItem(canvasElement, "documents")).toHaveAttribute("aria-selected", "false");
  },
};

export const ActionIconCustomBehavior: Story = {
  args: { items: withAction(documents, { actionIcon: "info-i" }) },
};

export const WithBadge: Story = {
  args: {
    items: [
      {
        id: "settings",
        labelText: "Label",
        icon: "settings",
        hasBadge: true,
        actionIcon: "more-horiz",
        actionMenuItems,
      },
    ],
  },
};

const createSelectionTree = (prefix: string): TreeviewItemProps[] => [
  {
    id: `${prefix}-a`,
    labelText: `${prefix} A`,
    icon: "folder",
    isOpen: true,
    items: [
      { id: `${prefix}-a1`, labelText: `${prefix} A1`, icon: "folder" },
      { id: `${prefix}-a2`, labelText: `${prefix} A2`, icon: "folder" },
    ],
  },
  {
    id: `${prefix}-b`,
    labelText: `${prefix} B`,
    icon: "folder",
    items: [{ id: `${prefix}-b1`, labelText: `${prefix} B1`, icon: "folder" }],
  },
];

export const SelectionIndependence: Story = {
  args: { items: [] },
  render: () => ({
    components: { Treeview },
    setup: () => ({ left: createSelectionTree("left"), right: createSelectionTree("right") }),
    template: `
      <div style="min-width: 200px">
        <div style="display: flex; gap: 2rem; flex-wrap: wrap">
          <div>
            <h3 style="margin: 0 0 0.5rem 0">Left tree</h3>
            <Treeview :items="left" />
          </div>
          <div>
            <h3 style="margin: 0 0 0.5rem 0">Right tree</h3>
            <Treeview :items="right" />
          </div>
        </div>
      </div>
    `,
  }),
};

const checkboxData: TreeviewItemProps[] = [
  {
    id: "nesting-1",
    labelText: "Nesting 1 (check toggles all descendants)",
    isOpen: true,
    items: [
      {
        id: "nesting-2a",
        labelText: "Nesting 2a",
        isOpen: true,
        items: [
          { id: "nesting-3a", labelText: "Nesting 3a" },
          { id: "nesting-3b", labelText: "Nesting 3b" },
        ],
      },
      {
        id: "nesting-2b",
        labelText: "Nesting 2b",
        isOpen: true,
        items: [{ id: "nesting-3c", labelText: "Nesting 3c" }],
      },
    ],
  },
];

async function clickCheckbox(canvasElement: HTMLElement, id: string) {
  await userEvent.click(getPart(canvasElement, id, "checkbox").querySelector("input")!);
}

/** State of the six checkboxes, in the order of the tree: checked, mixed or unchecked. */
function getCheckboxStates(canvasElement: HTMLElement): string {
  return ["nesting-1", "nesting-2a", "nesting-3a", "nesting-3b", "nesting-2b", "nesting-3c"]
    .map((id) => {
      const checkbox = getPart(canvasElement, id, "checkbox");
      const input = checkbox.querySelector("input")!;
      const state = checkbox.getAttribute("aria-checked");
      const nativeState = input.indeterminate ? "mixed" : String(input.checked);
      return state === nativeState ? { true: "x", mixed: "-", false: "." }[state] : "!";
    })
    .join("");
}

export const CheckboxNesting: Story = {
  args: { items: checkboxData, hasCheckbox: true },
};

export const CheckboxIndeterminate: Story = {
  args: { items: checkboxData, hasCheckbox: true },
  play: async ({ canvasElement }) => {
    await clickCheckbox(canvasElement, "nesting-3b");
    await expect(getCheckboxStates(canvasElement)).toBe("--.x..");
    await clickCheckbox(canvasElement, "nesting-3c");
    await expect(getCheckboxStates(canvasElement)).toBe("--.xxx");
  },
};

export const CheckboxCascadeChecked: Story = {
  args: { items: checkboxData, hasCheckbox: true, "onUpdate:checkedIds": fn() },
  play: async ({ args, canvasElement }) => {
    await clickCheckbox(canvasElement, "nesting-1");
    await expect(getCheckboxStates(canvasElement)).toBe("xxxxxx");
    await clickCheckbox(canvasElement, "nesting-1");
    await expect(getCheckboxStates(canvasElement)).toBe("......");
    await expect(args["onUpdate:checkedIds"]).toHaveBeenLastCalledWith([]);

    await clickCheckbox(canvasElement, "nesting-3c");
    await expect(getCheckboxStates(canvasElement)).toBe("-...xx");
    await clickCheckbox(canvasElement, "nesting-3a");
    await clickCheckbox(canvasElement, "nesting-3b");
    await expect(getCheckboxStates(canvasElement)).toBe("xxxxxx");
  },
};

export const CheckboxCascadeUnchecked: Story = {
  args: { items: checkboxData, hasCheckbox: true },
  play: async ({ canvasElement }) => {
    await clickCheckbox(canvasElement, "nesting-2a");
    await expect(getCheckboxStates(canvasElement)).toBe("-xxx..");
    await clickCheckbox(canvasElement, "nesting-3a");
    await clickCheckbox(canvasElement, "nesting-3b");
    await expect(getCheckboxStates(canvasElement)).toBe("......");
  },
};

const handleActionClick = fn();

export const KeyboardNavigation: Story = {
  args: {
    items: [
      {
        id: "folder",
        labelText: "Folder",
        icon: "folder",
        isOpen: true,
        actionIcon: "info-i",
        onActionIconClick: handleActionClick,
        items: [
          {
            id: "subfolder",
            labelText: "Subfolder",
            icon: "folder",
            isOpen: true,
            actionIcon: "info-i",
            hasBadge: true,
            items: [{ id: "file", labelText: "File", icon: "file-copy", actionIcon: "info-i" }],
          },
        ],
      },
    ],
    hasCheckbox: true,
    onOpenChange: fn(),
  },
  render: (args) => ({
    components: { Treeview },
    setup: () => ({ args }),
    template: `
      <div style="min-width: 200px">
        <div style="display: flex; gap: 1rem; min-width: 280px; flex-direction: column">
          <button>Before tree</button>
          <Treeview v-bind="args" />
          <button>After tree</button>
        </div>
      </div>
    `,
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const expectFocus = (id: string, part: Parameters<typeof getPart>[2]) =>
      expect(getPart(canvasElement, id, part)).toHaveFocus();
    const pressAndExpect = async (key: string, id: string, part: Parameters<typeof getPart>[2]) => {
      await userEvent.keyboard(key);
      await expectFocus(id, part);
    };

    canvas.getByRole("button", { name: "Before tree" }).focus();
    await userEvent.tab();
    await expectFocus("folder", "content");
    await pressAndExpect(TESTING_DOWN_KEY, "subfolder", "content");
    await pressAndExpect(TESTING_DOWN_KEY, "file", "content");
    await pressAndExpect(TESTING_DOWN_KEY, "file", "content");
    await pressAndExpect(TESTING_UP_KEY, "subfolder", "content");
    await pressAndExpect(TESTING_UP_KEY, "folder", "content");

    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getItem(canvasElement, "folder")).toHaveAttribute("aria-selected", "true");

    await pressAndExpect(TESTING_ARROW_LEFT_KEY, "folder", "chevron");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getItem(canvasElement, "folder")).toHaveAttribute("aria-expanded", "false");
    await expect(args.onOpenChange).toHaveBeenCalledWith({ id: "folder", open: false });
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getItem(canvasElement, "folder")).toHaveAttribute("aria-expanded", "true");

    await pressAndExpect(TESTING_ARROW_LEFT_KEY, "folder", "checkbox");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(getPart(canvasElement, "folder", "checkbox")).toHaveAttribute("aria-checked", "true");

    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await pressAndExpect(TESTING_ARROW_RIGHT_KEY, "folder", "action");
    handleActionClick.mockClear();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(handleActionClick).toHaveBeenCalledWith("folder");

    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After tree" })).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expectFocus("folder", "content");
  },
};

const scrollableStyle = "min-width: 420px; max-height: 520px; overflow: auto";

export const DisabledItemsScenario: Story = {
  args: {
    items: disabledItemsScenarioData,
    selectedId: disabledItemsScenarioSelectedId,
    hasCheckbox: true,
    id: "treeview-disabled-items-scenario",
  },
  render: renderTreeview(scrollableStyle),
};

export const LargeExpansionOverlap: Story = {
  tags: ["!autodocs"],
  args: { items: largeExpansionScenarioData, hasCheckbox: true },
  render: renderTreeview(scrollableStyle),
};

export const LargeExpansionNestedOverlap: Story = {
  tags: ["!autodocs"],
  args: { items: largeExpansionNestedScenarioData },
  render: renderTreeview(scrollableStyle),
};

export const ItemsUpdate: Story = {
  tags: ["!autodocs"],
  args: { items: documents },
  render: () => ({
    components: { Treeview },
    setup: () => ({ items: ref(documents), navigationData }),
    template: `
      <button @click="items = navigationData">Add an item</button>
      <Treeview :items="items" />
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Add an item" });
    await userEvent.click(button);
    await userEvent.tab();
    await expect(getPart(canvasElement, "home", "content")).toHaveFocus();
  },
};
