import type { DynamicTabItemOption } from "@design-system-rte/core/components/dynamic-tab/dynamic-tab.interface";
import {
  TESTING_ARROW_LEFT_KEY,
  TESTING_ARROW_RIGHT_KEY,
  TESTING_ENTER_KEY,
  TESTING_ESCAPE_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fireEvent, userEvent, waitFor, within } from "storybook/test";
import { computed, ref } from "vue";

import DynamicTab from "../DynamicTab.vue";

const meta = {
  title: "Composants/DynamicTab/DynamicTab",
  component: DynamicTab,
  tags: ["autodocs"],
  argTypes: {
    appearance: { control: { type: "select" }, options: ["neutral", "brand"] },
  },
} satisfies Meta<typeof DynamicTab>;

export default meta;
type Story = StoryObj<typeof meta>;

const createTabs = (count: number): DynamicTabItemOption[] =>
  Array.from({ length: count }, (_, index) => ({ id: `tab${index + 1}`, title: `Tab ${index + 1}` }));

const renderDynamicTab =
  (width = "1000px"): Story["render"] =>
  (args) => ({
    components: { DynamicTab },
    setup: () => {
      const options = ref(args.options);
      const newTabConfig = computed(() => ({ id: `tab${options.value.length + 1}`, title: "New Tab" }));
      return { args, options, newTabConfig, selectedTabId: ref(args.selectedTabId) };
    },
    template: `
      <div style="width: ${width}">
        <DynamicTab
          v-bind="args"
          v-model:options="options"
          v-model:selected-tab-id="selectedTabId"
          :new-tab-config="newTabConfig"
        />
        <div style="font-family: Arial"><p>Selected Tab ID: {{ selectedTabId }}</p></div>
      </div>
    `,
  });

const getTitles = (canvasElement: HTMLElement) =>
  within(canvasElement)
    .getAllByRole("tab")
    .map((tab) => tab.getAttribute("aria-label"));

export const Default: Story = {
  args: {
    id: "dynamic-tab",
    appearance: "neutral",
    selectedTabId: "tab3",
    isClosable: true,
    isEditable: true,
    iconName: "star",
    options: [
      { id: "tab1", title: "Tab 1", badgeContent: "number", badgeCount: 5, badgeType: "indicator" },
      ...createTabs(5).slice(1),
    ],
    compactSpacing: false,
  },
  render: renderDynamicTab(),
};

export const AppearanceBrand: Story = {
  args: { ...Default.args, appearance: "brand" },
  render: Default.render,
};

export const CompactSpacing: Story = {
  args: { ...Default.args, compactSpacing: true },
  render: Default.render,
};

const plainArgs = { options: createTabs(4), selectedTabId: "tab1", isClosable: false, isEditable: false };

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: plainArgs,
  render: renderDynamicTab(),
  play: async ({ canvasElement }) => {
    const [tab1, tab2, tab3, tab4] = within(canvasElement).getAllByRole("tab");
    // The component does not take the focus by itself.
    await expect(canvasElement).not.toContainElement(document.activeElement as HTMLElement);
    tab1.focus();

    for (const tab of [tab2, tab3, tab4, tab1]) {
      await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
      await expect(tab).toHaveFocus();
      await expect(tab).toHaveAttribute("aria-selected", "true");
    }
    for (const tab of [tab4, tab3]) {
      await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
      await expect(tab).toHaveFocus();
      await expect(tab).toHaveAttribute("aria-selected", "true");
    }
    await expect(tab1).toHaveAttribute("aria-selected", "false");
  },
};

export const TabManagement: Story = {
  args: { ...plainArgs, isClosable: true },
  render: renderDynamicTab(),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Ajouter un onglet" }));
    const newTab = canvas.getByRole("tab", { name: "New Tab" });
    await expect(newTab).toHaveAttribute("aria-selected", "true");
    await expect(newTab).toHaveFocus();

    await userEvent.click(canvas.getByRole("button", { name: "Fermer l'onglet Tab 2", hidden: true }));
    await waitFor(() => expect(getTitles(canvasElement)).toEqual(["Tab 1", "Tab 3", "Tab 4", "New Tab"]));
    await expect(newTab).toHaveAttribute("aria-selected", "true");

    await userEvent.click(canvas.getByRole("button", { name: "Fermer l'onglet New Tab", hidden: true }));
    await waitFor(() => expect(getTitles(canvasElement)).toEqual(["Tab 1", "Tab 3", "Tab 4"]));
    await waitFor(() => expect(canvas.getByRole("tab", { name: "Tab 4" })).toHaveFocus());
  },
};

export const Rename: Story = {
  tags: ["!autodocs"],
  args: { ...plainArgs, isEditable: true },
  render: renderDynamicTab(),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByRole("tab", { name: "Tab 1" });

    await userEvent.dblClick(within(tab).getByText("Tab 1"));
    const input = await within(tab).findByRole("textbox", { hidden: true });
    await waitFor(() => expect(input).toHaveFocus());
    await userEvent.clear(input);
    await userEvent.type(input, "Production d'été{Enter}");
    await expect(tab).toHaveAccessibleName("Production d'été");
    await expect(tab).toHaveFocus();

    // From the keyboard, then cancelled.
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    const secondInput = await within(tab).findByRole("textbox", { hidden: true });
    await waitFor(() => expect(secondInput).toHaveFocus());
    await userEvent.type(secondInput, " annulé");
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await expect(tab).toHaveAccessibleName("Production d'été");
  },
};

export const KeyboardReorder: Story = {
  tags: ["!autodocs"],
  args: plainArgs,
  render: renderDynamicTab(),
  play: async ({ canvasElement }) => {
    const tab = within(canvasElement).getByRole("tab", { name: "Tab 1" });
    tab.focus();

    await userEvent.keyboard(TESTING_SPACE_KEY);
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await expect(getTitles(canvasElement)).toEqual(["Tab 2", "Tab 3", "Tab 1", "Tab 4"]);
    await expect(tab).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);

    // Escape puts the tab back where it was.
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await expect(getTitles(canvasElement)).toEqual(["Tab 2", "Tab 1", "Tab 3", "Tab 4"]);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await expect(getTitles(canvasElement)).toEqual(["Tab 2", "Tab 3", "Tab 1", "Tab 4"]);

    // The arrow keys select again.
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await expect(within(canvasElement).getByRole("tab", { name: "Tab 4" })).toHaveAttribute("aria-selected", "true");
  },
};

export const PointerReorder: Story = {
  tags: ["!autodocs"],
  args: plainArgs,
  render: renderDynamicTab(),
  play: async ({ canvasElement }) => {
    const [firstTab, , thirdTab] = within(canvasElement).getAllByRole("tab");
    const getCenter = (element: HTMLElement) => {
      const { left, top, width, height } = element.getBoundingClientRect();
      return { clientX: left + width / 2, clientY: top + height / 2 };
    };
    const pointer = { pointerId: 1, isPrimary: true, button: 0, buttons: 1, pointerType: "mouse" };
    const start = getCenter(firstTab);
    const end = { ...getCenter(thirdTab), clientY: start.clientY };

    fireEvent.pointerDown(firstTab, { ...pointer, ...start });
    for (let step = 1; step <= 10; step++) {
      const clientX = start.clientX + ((end.clientX - start.clientX) * step) / 10;
      fireEvent.pointerMove(document, { ...pointer, clientX, clientY: start.clientY });
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    fireEvent.pointerUp(document, { ...pointer, ...end, buttons: 0 });
    await waitFor(() => expect(getTitles(canvasElement)).toEqual(["Tab 2", "Tab 3", "Tab 1", "Tab 4"]));
  },
};

export const HiddenTabs: Story = {
  tags: ["!autodocs"],
  args: { ...plainArgs, options: createTabs(8) },
  render: renderDynamicTab("400px"),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const moreButton = canvas.getByRole("button", { name: "+ 4 onglets" });
    await expect(getTitles(canvasElement)).toHaveLength(4);

    await userEvent.click(moreButton);
    await userEvent.click(await within(document.body).findByRole("menuitem", { name: "Tab 7" }));
    const tab = canvas.getByRole("tab", { name: "Tab 7" });
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(tab).toHaveFocus());
    await expect(getTitles(canvasElement)).toEqual(["Tab 1", "Tab 2", "Tab 3", "Tab 7"]);
  },
};
