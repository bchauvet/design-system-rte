import type { TabItemProps } from "@design-system-rte/core/components/tab/tab.interface";
import {
  TESTING_ARROW_DOWN_KEY,
  TESTING_ARROW_LEFT_KEY,
  TESTING_ARROW_RIGHT_KEY,
  TESTING_ARROW_UP_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import {
  acceptLogError,
  expectConsoleErrorDuring,
  focusElementBeforeComponent,
} from "../../../../.storybook/testing/testing.utils";
import Tab from "../Tab.vue";

const meta = {
  title: "Composants/Tab",
  component: Tab,
  argTypes: {
    options: { control: "object" },
    alignment: { control: "select", options: ["start", "center"] },
    direction: { control: "select", options: ["horizontal", "vertical"] },
    selectedTabId: { control: "text" },
    compactSpacing: { control: "boolean" },
    inverted: { control: "boolean" },
    overflowType: { control: "select", options: ["scrollable", "dropdown"] },
    ariaLabel: { control: "text", description: "Accessible name for the tab list" },
  },
} satisfies Meta<typeof Tab>;

export default meta;
type Story = StoryObj<typeof meta>;

const threeTabs: TabItemProps[] = [
  { id: "tab-1", label: "First Tab", panelId: "panel-1" },
  { id: "tab-2", label: "Second Tab", panelId: "panel-2" },
  { id: "tab-3", label: "Third Tab", panelId: "panel-3" },
];

const textStyle = "color: var(--content-secondary); font-family: Arial";

/** Panels of the tabs, which Tab does not render. */
const Panels = {
  props: { options: { type: Array, required: true }, selectedTabId: { type: String, default: undefined } },
  template: `
    <div style="height: 100px; border: 1px solid var(--border-secondary); padding: 8px; margin-top: 16px; ${textStyle}">
      <div
        v-for="tab in options"
        :id="tab.panelId"
        :key="tab.id"
        role="tabpanel"
        :aria-labelledby="tab.id"
        :hidden="selectedTabId !== tab.id"
      >
        Contenu onglet {{ tab.label ?? tab.id }}
      </div>
    </div>
  `,
};

const renderWithPanels = (style = ""): Story["render"] => {
  return (args) => ({
    components: { Panels, Tab },
    setup: () => ({ args, selectedTabId: ref(args.selectedTabId) }),
    template: `
      <div style="${style}">
        <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
        <Panels :options="args.options" :selected-tab-id="selectedTabId" />
      </div>
    `,
  });
};

export const Default: Story = {
  args: {
    options: threeTabs,
    selectedTabId: "tab-2",
    alignment: "start",
    overflowType: "scrollable",
    ariaLabel: "Sample tabs",
  },
  render: (args) => ({
    components: { Tab },
    setup: () => ({ args, selectedTabId: ref(args.selectedTabId) }),
    template: `
      <div>
        <div style="height: 100%; padding: 16px; font-family: Arial">
          <span>Normal</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
        </div>
        <div
          style="background-color: var(--background-inverse); margin-top: 16px; padding: 10px; font-family: Arial"
        >
          <span style="color: var(--content-primary-inverse)">Inverted</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" inverted />
        </div>
      </div>
      <div style="height: 100px; border: 1px solid #ccc; padding: 8px; margin-top: 64px; ${textStyle}">
        <div
          v-for="tab in args.options"
          :id="tab.panelId"
          :key="tab.id"
          role="tabpanel"
          :aria-labelledby="tab.id"
          :hidden="selectedTabId !== tab.id"
        >
          Contenu onglet {{ tab.label }}
        </div>
      </div>
    `,
  }),
};

export const Vertical: Story = {
  args: { ...Default.args, selectedTabId: "tab-1", direction: "vertical" },
  render: renderWithPanels("display: flex; gap: 16px"),
};

export const CompactSpacing: Story = {
  args: { ...Default.args, selectedTabId: "tab-1", compactSpacing: true },
  render: (args) => ({
    components: { Panels, Tab },
    setup: () => ({ args, selectedTabId: ref(args.selectedTabId) }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px">
        <div>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
        <div style="display: flex; gap: 16px; height: 200px">
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" direction="vertical" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
      </div>
    `,
  }),
};

const mediaTabs: TabItemProps[] = [
  { id: "photos", label: "Photos", panelId: "panel-1", icon: "photo-camera" },
  { id: "videos", label: "Vidéos", panelId: "panel-2", icon: "video-camera" },
  { id: "musique", label: "Musique", panelId: "panel-3", icon: "headphones" },
];

export const WithIcons: Story = {
  args: {
    ...Default.args,
    selectedTabId: "photos",
    options: mediaTabs.map((tab) => ({ ...tab, disabled: tab.id === "videos" })),
  },
  render: renderWithPanels(),
};

export const IconsOnly: Story = {
  args: {
    ...Default.args,
    selectedTabId: "home",
    options: [
      { id: "home", panelId: "panel-1", icon: "home", ariaLabel: "Home" },
      { id: "bookmarks", panelId: "panel-2", icon: "bookmarks", ariaLabel: "Bookmarks" },
      { id: "chat", panelId: "panel-3", icon: "chat", ariaLabel: "Chat" },
      { id: "settings", panelId: "panel-4", icon: "settings", ariaLabel: "Settings" },
    ],
  },
  render: renderWithPanels(),
};

export const WithBadge: Story = {
  args: {
    ...Default.args,
    selectedTabId: "photos",
    options: [
      { ...mediaTabs[0], badgeCount: 5, badgeContent: "number", badgeType: "indicator", showBadge: true },
      ...mediaTabs.slice(1),
    ],
  },
  render: renderWithPanels(),
};

export const BadgeVisibility: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    options: (
      [
        { id: "none", label: "No badge" },
        { id: "indicator", label: "Indicator", showBadge: true },
        { id: "number", label: "Number", badgeContent: "number", badgeCount: 5 },
        { id: "icon", label: "Icon", badgeContent: "icon", badgeIcon: "notification" },
        { id: "neutral", label: "Neutral", showBadge: true, badgeType: "neutral" },
        { id: "type-only", label: "Type only", badgeType: "neutral" },
        { id: "count-only", label: "Count only", badgeCount: 5 },
        { id: "zero", label: "Zero", badgeContent: "number", badgeCount: 0 },
        { id: "missing-icon", label: "Missing icon", badgeContent: "icon" },
        { id: "disabled-number", label: "Disabled", disabled: true, badgeContent: "number", badgeCount: 5 },
      ] satisfies Omit<TabItemProps, "panelId">[]
    ).map((tab) => ({ ...tab, panelId: `panel-${tab.id}` })),
    selectedTabId: "none",
    direction: "vertical",
    ariaLabel: "Badge visibility",
  },
  render: renderWithPanels(),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabsWithBadge = ["indicator", "number", "icon", "neutral"];
    for (const tab of canvas.getAllByRole("tab")) {
      const badge = within(tab).queryByTestId("badge");
      if (tabsWithBadge.includes(tab.id)) {
        await expect(badge).toBeVisible();
        await expect(badge).toHaveAttribute("data-badge-type", tab.id === "neutral" ? "neutral" : "indicator");
      } else {
        await expect(badge).not.toBeInTheDocument();
      }
    }
    await expect(canvas.getByRole("tab", { name: "Number, 5" })).toBeInTheDocument();
    await expect(canvas.getByRole("tab", { name: "Icon. Notification" })).toBeInTheDocument();
  },
};

const longTabs: TabItemProps[] = [
  { ...threeTabs[0], label: "First Tab very long and descriptive" },
  ...threeTabs.slice(1),
  { id: "tab-4", label: "Fourth Tab", panelId: "panel-4", disabled: true },
  { id: "tab-5", label: "Fifth Tab", panelId: "panel-5" },
];

export const OverflowType: Story = {
  args: { ...Default.args, options: longTabs, selectedTabId: "tab-1" },
  render: (args) => ({
    components: { Panels, Tab },
    setup: () => ({ args, selectedTabId: ref(args.selectedTabId) }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; ${textStyle}">
        <div style="width: 400px">
          <span>Scrollable</span>
          <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
        <div style="width: 400px">
          <span>Dropdown</span>
          <Tab
            v-bind="args"
            v-model:selected-tab-id="selectedTabId"
            overflow-type="dropdown"
            aria-label="Dropdown tabs"
          />
          <Panels :options="args.options" :selected-tab-id="selectedTabId" />
        </div>
      </div>
    `,
  }),
};

export const OverflowTypeInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...OverflowType.args },
  render: OverflowType.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);

    // The arrows appear when the tabs overflow, and scroll them.
    const nextButton = await canvas.findByRole("button", { name: "Voir les onglets suivants" });
    const scrollableTabs = canvas.getByRole("tablist", { name: "Sample tabs" });
    await userEvent.click(nextButton);
    await waitFor(() => expect(scrollableTabs.scrollLeft).toBeGreaterThan(0));

    const dropdownButton = await canvas.findByRole("button", { name: "Afficher les onglets" });
    const tabList = within(canvas.getByRole("tablist", { name: "Dropdown tabs" }));
    await expect(dropdownButton).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(dropdownButton);
    await expect(dropdownButton).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(await page.findByRole("menuitem", { name: "Second Tab" }));
    await waitFor(() => expect(page.queryByRole("menu")).not.toBeInTheDocument());
    await expect(tabList.getByRole("tab", { name: "Second Tab", selected: true })).toBeVisible();
    await expect(dropdownButton).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(page.getByRole("menuitem", { name: "First Tab very long and descriptive" })).toHaveFocus(),
    );
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(page.queryByRole("menu")).not.toBeInTheDocument());
    await expect(tabList.getByRole("tab", { name: "Third Tab", selected: true })).toBeVisible();
    await expect(dropdownButton).toHaveFocus();
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, options: longTabs, selectedTabId: "tab-1" },
  render: renderWithPanels("height: 150px"),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [first, second, third, fourth, fifth] = canvas.getAllByRole("tab");
    const expectSelected = async (tab: HTMLElement) => {
      await expect(tab).toHaveAttribute("aria-selected", "true");
      await expect(tab).toHaveFocus();
      await expect(document.getElementById(tab.getAttribute("aria-controls")!)).toBeVisible();
    };

    focusElementBeforeComponent();
    await userEvent.tab();
    await expectSelected(first);
    for (const nextTab of [second, third, fifth, first]) {
      await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
      await expectSelected(nextTab);
    }
    await expect(fourth).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await expectSelected(fifth);
  },
};

export const WithoutSelectedTab: Story = {
  tags: ["!autodocs"],
  args: { options: threeTabs, ariaLabel: "Fallback tabs", "onUpdate:selectedTabId": fn() },
  render: (args) => ({
    components: { Tab },
    setup: () => ({ args, selectedTabId: ref(args.selectedTabId) }),
    template: `
      <button type="button">Before tabs</button>
      <Tab v-bind="args" v-model:selected-tab-id="selectedTabId" />
      <button type="button">After tabs</button>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    const enabledTabs = tabs.filter((tab) => tab.getAttribute("aria-disabled") !== "true");
    const initialTab = enabledTabs.find((tab) => tab.id === args.selectedTabId) ?? enabledTabs[0];
    const isVertical = args.direction === "vertical";

    canvas.getByRole("button", { name: "Before tabs" }).focus();
    await userEvent.tab();
    await expect(initialTab).toHaveFocus();
    await expect(initialTab).toHaveAttribute("aria-selected", "true");
    await expect(tabs.filter((tab) => tab.tabIndex === 0)).toEqual([initialTab]);
    const isSelectionValid = args.options.some((option) => option.id === args.selectedTabId);
    await expect(args["onUpdate:selectedTabId"]).toHaveBeenCalledTimes(isSelectionValid ? 0 : 1);

    const previousTab = enabledTabs[(enabledTabs.indexOf(initialTab) - 1 + enabledTabs.length) % enabledTabs.length];
    await userEvent.keyboard(isVertical ? TESTING_ARROW_UP_KEY : TESTING_ARROW_LEFT_KEY);
    await expect(previousTab).toHaveFocus();
    await expect(args["onUpdate:selectedTabId"]).toHaveBeenLastCalledWith(previousTab.id);
    await userEvent.keyboard(isVertical ? TESTING_ARROW_DOWN_KEY : TESTING_ARROW_RIGHT_KEY);
    await expect(initialTab).toHaveFocus();
    await expect(initialTab).toHaveAttribute("aria-selected", "true");

    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After tabs" })).toHaveFocus();
  },
};

const firstDisabledTabs = threeTabs.map((tab, index) => ({ ...tab, disabled: index === 0 }));

export const InvalidSelectedTab: Story = {
  ...WithoutSelectedTab,
  args: { ...WithoutSelectedTab.args, selectedTabId: "missing-tab" },
};

export const FirstTabDisabled: Story = {
  ...WithoutSelectedTab,
  args: { ...WithoutSelectedTab.args, options: firstDisabledTabs },
};

export const InvalidSelectedTabWithFirstDisabled: Story = {
  ...WithoutSelectedTab,
  args: { ...WithoutSelectedTab.args, options: firstDisabledTabs, selectedTabId: "missing-tab" },
};

export const VerticalWithoutSelectedTab: Story = {
  ...WithoutSelectedTab,
  args: { ...WithoutSelectedTab.args, direction: "vertical" },
};

export const SelectedTabIsPreserved: Story = {
  ...WithoutSelectedTab,
  args: { ...WithoutSelectedTab.args, selectedTabId: "tab-2" },
};

export const AllTabsDisabled: Story = {
  ...WithoutSelectedTab,
  args: { ...WithoutSelectedTab.args, options: threeTabs.map((tab) => ({ ...tab, disabled: true })) },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    for (const tab of canvas.queryAllByRole("tab")) {
      await expect(tab).toHaveAttribute("tabindex", "-1");
      await expect(tab).toHaveAttribute("aria-selected", "false");
    }
    await expect(args["onUpdate:selectedTabId"]).not.toHaveBeenCalled();
    canvas.getByRole("button", { name: "Before tabs" }).focus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After tabs" })).toHaveFocus();
  },
};

export const EmptyOptions: Story = {
  ...AllTabsDisabled,
  args: { ...WithoutSelectedTab.args, options: [] },
};

const missingNameError = '[Tab] Option with id "home" must have either a label or an ariaLabel if it\'s icon only.';

export const AccessibleNameValidation: Story = {
  tags: ["!autodocs"],
  args: { options: threeTabs, ariaLabel: "Accessible names" },
  beforeEach: acceptLogError(missingNameError),
  render: (args) => ({
    components: { Tab },
    setup: () => ({
      args,
      options: ref<TabItemProps[]>([
        { id: "label", label: "Libellé seul", panelId: "p1" },
        { id: "aria-label", label: "Visible", ariaLabel: "3 nouvelles alertes", panelId: "p2" },
        { id: "badge", label: "Alertes", badgeContent: "number", badgeCount: 3, panelId: "p3" },
        {
          id: "icon",
          icon: "view-column",
          ariaLabel: "Colonnes",
          badgeContent: "number",
          badgeCount: 3,
          panelId: "p4",
        },
      ]),
      invalidOption: { id: "home", icon: "home", panelId: "p5" },
    }),
    template: `
      <Tab v-bind="args" :options="options" />
      <button type="button" @click="options = [...options, invalidOption]">Add a tab without name</button>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const expectedNames = ["Libellé seul", "3 nouvelles alertes", "Alertes, 3", "Colonnes. Notifications, 3"];
    const names = canvas.getAllByRole("tab").map((tab) => tab.getAttribute("aria-label"));
    await expect(names).toEqual(expectedNames);

    await expectConsoleErrorDuring(missingNameError, () => userEvent.click(canvas.getByRole("button")));
    await expect(canvas.getAllByRole("tab")).toHaveLength(expectedNames.length);
  },
};
