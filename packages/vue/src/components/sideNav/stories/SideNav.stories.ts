import type { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import type { NavMenuProps } from "@design-system-rte/core/components/side-nav/nav-menu/nav-menu.interface";
import { sideNavPanelSize } from "@design-system-rte/core/components/side-nav/side-nav.constants";
import {
  TESTING_ENTER_KEY,
  TESTING_ESCAPE_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { computed, ref } from "vue";

import { createMockRouter } from "../../../../.storybook/testing/mock-router";
import { expectLogWarn } from "../../../../.storybook/testing/testing.utils";
import NavigationProvider from "../../../provider/NavigationProvider.vue";
import SideNav from "../SideNav.vue";

const pageParagraphs = [
  "Welcome to the dashboard. Use the navigation on the left to explore different sections.",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
];

const PageContent = {
  setup: () => ({ pageParagraphs }),
  template: `
    <div style="padding: 2rem">
      <h1 style="margin: 0 0 1rem 0">Dashboard</h1>
      <p
        v-for="paragraph in pageParagraphs"
        :key="paragraph"
        style="line-height: 1.6; color: #555; margin-bottom: 1rem"
      >
        {{ paragraph }}
      </p>
    </div>
  `,
};

const renderSideNav =
  (slots = ""): Story["render"] =>
  (args) => ({
    components: { PageContent, SideNav },
    setup: () => ({ args }),
    template: `
      <div style="height: 600px; width: 100%; display: flex">
        <SideNav v-bind="args">${slots}<PageContent /></SideNav>
      </div>
    `,
  });

const meta = {
  title: "Composants/SideNav/SideNav",
  id: "SideNav",
  component: SideNav,
  tags: ["autodocs"],
  argTypes: {
    collapsible: { control: "boolean" },
    size: { control: "select", options: ["s", "m", "l"] },
    appearance: { control: "select", options: ["neutral", "brand"] },
    contrast: { control: "select", options: ["low", "high"] },
    isCollapsed: { control: "boolean" },
    activeItem: { control: "text" },
  },
  render: (args: object) => renderSideNav()!(args as never, {} as never),
} satisfies Meta<typeof SideNav>;

export default meta;
type Story = StoryObj<typeof SideNav> & { args: InstanceType<typeof SideNav>["$props"] };

const navigationItems: NavItemProps[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "analytics", label: "Analytics", icon: "analytics" },
  { id: "settings", label: "Settings", icon: "settings" },
  { id: "profile", label: "Profile", icon: "user" },
];
const [home, dashboard, analytics, settings, profile] = navigationItems;

const nestedItems: NavItemProps[] = [
  home,
  {
    ...dashboard,
    items: [{ label: "Overview" }, { label: "Reports" }, { label: "Analytics", icon: "analytics" }],
  },
  {
    ...settings,
    items: [
      { label: "General" },
      { label: "Privacy" },
      { label: "Advanced", icon: "settings", items: [{ label: "Security" }, { label: "API Keys" }] },
    ],
  },
  profile,
];

const footerItems: NavItemProps[] = [
  { id: "footer-settings", label: "Settings", icon: "settings" },
  { id: "footer-help", label: "Help & Support", icon: "help", href: "/help" },
  {
    id: "footer-account",
    label: "Account",
    icon: "user",
    items: [
      { id: "footer-profile", label: "Profile", href: "/profile", icon: "user" },
      { id: "footer-preferences", label: "Preferences", icon: "preferences" },
      { id: "footer-logout", label: "Logout", icon: "logout" },
    ],
  },
];

const headerConfig = { identifier: "MA", title: "My Application", version: "V1.2.3", icon: "home", link: "/" };

export const Default: Story = {
  args: {
    headerConfig: { title: "My Header", icon: "home", identifier: "MA", link: "/my-application" },
    items: navigationItems,
  },
};

export const Collapsible: Story = {
  args: { ...Default.args, collapsible: true },
};

export const CustomCollapseButtonLabels: Story = {
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    openCollapseText: "Ouvrir la navigation",
    closeCollapseText: "Fermer la navigation",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Fermer la navigation" }));
    await expect(canvas.getByRole("button", { name: "Ouvrir la navigation" })).toBeInTheDocument();
  },
};

export const ExternalLinkScreenReader: Story = {
  args: {
    ...Collapsible.args,
    items: [
      { ...home, href: "/" },
      { ...dashboard, href: "/dashboard" },
      { id: "docs", label: "Vue docs", icon: "link", href: "https://vuejs.org", externalLink: true },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: /^Vue docs\s*, ouvre dans un nouvel onglet$/ });
    await expect(link).toHaveAttribute("target", "_blank");
  },
};

export const WithCustomRouter: Story = {
  args: {
    ...Default.args,
    items: navigationItems.map((item) => ({ ...item, href: `/${item.id}` })),
    activeItem: "home",
  },
  render: (args) => ({
    components: { NavigationProvider, SideNav },
    setup: () => ({ args, activeItem: ref(args.activeItem), ...createMockRouter("/home") }),
    template: `
      <div style="height: 600px; width: 100%; display: flex">
        <NavigationProvider :link-component="RouterLink">
          <SideNav v-bind="args" v-model:active-item="activeItem">
            <div style="padding: 2rem"><h1 style="margin: 0 0 1rem 0">{{ path }}</h1></div>
          </SideNav>
        </NavigationProvider>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(canvas.getByRole("link", { name: "Settings" }));
    await expect(canvas.getByRole("heading", { name: "/settings" })).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Settings" })).toHaveAttribute("data-active", "true");
    await expect(canvas.getByRole("link", { name: "Home" })).toHaveAttribute("data-active", "false");
  },
};

export const HeaderWithVersion: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, headerConfig },
};

export const HeaderCompact: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, headerConfig: { ...headerConfig, isCompact: true } },
};

export const HeaderWithLongTitle: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...headerConfig,
      title: "My Application With An Extremely Long Name That Should Not Expand The Side Navigation Panel",
    },
  },
  play: async ({ canvasElement }) => {
    const navigation = within(canvasElement).getByRole("navigation");
    await expect(navigation.offsetWidth).toBe(sideNavPanelSize.m);
    const title = within(navigation).getByRole("heading");
    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
  },
};

export const WithLongItemLabel: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig,
    items: [
      { id: "supervision", label: "Supervision des processus et des opérations en temps réel", icon: "dashboard" },
      ...navigationItems.slice(1),
    ],
  },
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText(/^Supervision/);
    await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
  },
};

export const WithNestedMenus: Story = {
  args: { ...Collapsible.args, headerConfig, items: nestedItems },
};

export const KeyboardNavigation: Story = {
  tags: ["!autodocs"],
  args: { ...WithNestedMenus.args },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const getItem = (name: string) => canvas.getByRole("button", { name });
    const expectTabOrder = async (names: string[]) => {
      for (const name of names) {
        await userEvent.tab();
        await expect(getItem(name)).toHaveFocus();
      }
    };

    // The items of a closed menu are inert, which userEvent.tab() does not take into account.
    for (const name of ["Overview", "General", "Security"]) {
      await expect(canvas.getByText(name).closest("[inert]")).not.toBeNull();
    }

    const dashboardMenu = getItem("Dashboard");
    await expect(dashboardMenu).toHaveAttribute("aria-expanded", "false");
    dashboardMenu.focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(dashboardMenu).toHaveAttribute("aria-expanded", "true");
    await expect(document.getElementById(dashboardMenu.getAttribute("aria-controls")!)).toBeVisible();
    await expectTabOrder(["Overview", "Reports", "Analytics", "Settings"]);

    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expectTabOrder(["General", "Privacy", "Advanced"]);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expectTabOrder(["Security", "API Keys", "Profile"]);

    dashboardMenu.focus();
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await expect(dashboardMenu).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByText("Overview").closest("[inert]")).not.toBeNull();
  },
};

export const CollapseButtonAccessibility: Story = {
  tags: ["!autodocs"],
  args: { ...Collapsible.args, headerConfig },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const collapseButton = canvas.getByRole("button", { name: "Réduire le menu" });
    collapseButton.focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await waitFor(() => expect(canvas.getByRole("button", { name: "Ouvrir le menu" })).toBeInTheDocument());
    await expect(canvas.queryByText("Réduire le menu")).not.toBeInTheDocument();
  },
};

export const HeaderClickability: Story = {
  tags: ["!autodocs"],
  args: { ...Collapsible.args, headerConfig: { ...headerConfig, link: null } },
  play: async ({ canvasElement }) => {
    const container = within(canvasElement).getByText("MA").parentElement?.parentElement;
    await expect(container?.tagName).toBe("DIV");
    await expect(container).not.toHaveAttribute("role");
    await expect(container).not.toHaveAttribute("tabindex");
  },
};

export const HeaderWithLink: Story = {
  tags: ["!autodocs"],
  args: { ...Collapsible.args, headerConfig },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("link", { name: /My Application/ })).toHaveAttribute("href", "/");
  },
};

const handleHeaderClick = fn();

export const HeaderWithOnClick: Story = {
  tags: ["!autodocs"],
  args: { ...Collapsible.args, headerConfig: { ...headerConfig, link: null, onClick: handleHeaderClick } },
  play: async ({ canvasElement }) => {
    handleHeaderClick.mockClear();
    const header = within(canvasElement).getByRole("button", { name: /My Application/ });
    await userEvent.click(header);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    await expect(handleHeaderClick).toHaveBeenCalledTimes(3);
  },
};

async function expectTooltip(element: HTMLElement, text: string) {
  element.focus();
  await waitFor(() => expect(within(document.body).getByText(text, { selector: "[role='tooltip']" })).toBeVisible());
}

export const CollapsedTooltip: Story = {
  tags: ["!autodocs"],
  args: { ...Collapsible.args, headerConfig, isCollapsed: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectTooltip(canvas.getByRole("link"), "My Application");
    await expectTooltip(canvas.getByRole("button", { name: "Home" }), "Home");
    await expectTooltip(canvas.getByRole("button", { name: "Profile" }), "Profile");
  },
};

export const CollapsedHeaderTooltipCustom: Story = {
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig: { ...headerConfig, tooltip: "Custom header tooltip" },
    isCollapsed: true,
  },
  play: async ({ canvasElement }) => {
    await expectTooltip(within(canvasElement).getByRole("link"), "Custom header tooltip");
  },
};

export const CollapsedTooltipWithNested: Story = {
  tags: ["!autodocs"],
  args: { ...WithNestedMenus.args, isCollapsed: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const menu = canvas.getByRole("button", { name: "Dashboard" });
    await expectTooltip(menu, "Dashboard");
    await expect(menu).not.toHaveAttribute("aria-expanded");
    await expect(canvas.queryByText("Overview")).not.toBeInTheDocument();
  },
};

export const NestedItemActivePreselected: Story = {
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig,
    items: [
      home,
      { ...dashboard, open: true, items: [{ label: "Overview", active: true }, { label: "Reports" }] } as NavMenuProps,
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Overview" }).parentElement).toHaveAttribute("data-active", "true");
    await expect(canvas.getByRole("button", { name: "Reports" }).parentElement).toHaveAttribute("data-active", "false");
  },
};

export const ActiveItemState: Story = {
  tags: ["!autodocs"],
  args: { ...Collapsible.args, headerConfig },
  render: (args) => ({
    components: { PageContent, SideNav },
    setup: () => {
      const activeItem = ref("home");
      const items = computed(() =>
        navigationItems.map((item) => ({
          ...item,
          onClick: () => {
            activeItem.value = item.id!;
          },
        })),
      );
      return { args, activeItem, items };
    },
    template: `
      <div style="height: 600px; width: 100%; display: flex">
        <SideNav v-bind="args" :items="items" :active-item="activeItem"><PageContent /></SideNav>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const getActiveIds = () =>
      Array.from(canvas.getByRole("navigation").querySelectorAll("[data-active='true']")).map(({ id }) => id);
    await expect(getActiveIds()).toEqual(["home"]);
    await userEvent.click(canvas.getByRole("button", { name: "Dashboard" }));
    await expect(getActiveIds()).toEqual(["dashboard"]);
  },
};

export const WithFooterItems: Story = {
  args: { ...Collapsible.args, headerConfig, footerItems },
};

export const FooterItemsOnly: Story = {
  tags: ["!autodocs"],
  args: { ...WithFooterItems.args, collapsible: false },
};

export const FooterItemsWithNested: Story = {
  tags: ["!autodocs"],
  args: { ...WithFooterItems.args, items: nestedItems },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Help & Support" })).toHaveAttribute("href", "/help");
    await userEvent.click(canvas.getByRole("button", { name: "Account" }));
    await expect(canvas.getByRole("button", { name: "Logout" })).toBeInTheDocument();
  },
};

const indicatorBadge = { size: "m", content: "number", badgeType: "indicator" } as const;
const brandBadge = { ...indicatorBadge, badgeType: "brand" } as const;

export const WithBadges: Story = {
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig,
    items: [
      { ...home, badge: { ...indicatorBadge, count: 5 } },
      {
        ...dashboard,
        badge: { ...indicatorBadge, count: 3 },
        items: [
          { label: "Overview", badge: { ...brandBadge, count: 2 } },
          { label: "Reports" },
          { label: "Analytics", icon: "analytics", badge: { ...indicatorBadge, count: 12 } },
        ],
      },
      {
        ...settings,
        items: [
          { label: "General" },
          { label: "Privacy", badge: { ...brandBadge, count: 1 } },
          {
            label: "Advanced",
            icon: "settings",
            badge: { ...indicatorBadge, count: 7 },
            items: [{ label: "Security", badge: { ...indicatorBadge, count: 99 } }, { label: "API Keys" }],
          },
        ],
      },
      { ...profile, badge: { ...brandBadge, count: 8 } },
    ],
  },
};

export const CollapsedWithBadges: Story = {
  tags: ["!autodocs"],
  args: { ...WithBadges.args, isCollapsed: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const name of ["Home", "Dashboard"]) {
      const badge = within(canvas.getByRole("button", { name })).getByTestId("badge");
      await expect(badge).toHaveAttribute("data-size", "xs");
      await expect(badge).toBeEmptyDOMElement();
    }
  },
};

export const WithDividers: Story = {
  tags: ["!autodocs"],
  args: {
    ...Collapsible.args,
    headerConfig,
    items: [
      home,
      {
        ...dashboard,
        open: true,
        items: [{ label: "Overview" }, { label: "Reports", hasDivider: true }, { label: "Exports" }],
      } as NavMenuProps,
      { ...analytics, hasDivider: true },
      { ...settings, hasDivider: true, items: [{ label: "General" }] },
      profile,
    ],
  },
};

const customHeader = `
  <template #header>
    <div style="display: flex; align-items: center; gap: 0.5rem; padding: 0 1rem; color: white; font-weight: 600">
      <span style="font-size: 1.25rem">⬡</span><span>My App</span>
    </div>
  </template>
`;
const customFooter = `
  <template #footer>
    <div style="padding: 1rem; color: white; font-size: 0.875rem">Custom footer content</div>
  </template>
`;

export const WithCustomHeader: Story = {
  args: { items: navigationItems, appearance: "brand" },
  render: renderSideNav(customHeader),
};

export const WithCustomFooter: Story = {
  args: { items: navigationItems, appearance: "brand" },
  render: renderSideNav(customFooter),
};

export const WithCustomHeaderAndFooter: Story = {
  args: { items: navigationItems, appearance: "brand" },
  render: renderSideNav(customHeader + customFooter),
};

export const WithoutHeaderOrFooter: Story = {
  args: { items: navigationItems, appearance: "brand", collapsible: false },
};

export const AmbiguousConfiguration: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: renderSideNav(customHeader),
  beforeEach: expectLogWarn("Both headerConfig and a custom header were provided."),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("My App")).toBeInTheDocument();
    await expect(within(canvasElement).queryByText("My Header")).not.toBeInTheDocument();
  },
};
