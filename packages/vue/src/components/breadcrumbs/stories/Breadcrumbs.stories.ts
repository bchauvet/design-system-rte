import {
  TESTING_DOWN_KEY,
  TESTING_ENTER_KEY,
  TESTING_UP_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { createMockRouter } from "../../../../.storybook/testing/mock-router";
import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import NavigationProvider from "../../../provider/NavigationProvider.vue";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import Breadcrumbs from "../Breadcrumbs.vue";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const meta = {
  title: "Composants/Breadcrumbs/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
  argTypes: {
    items: { control: "object" },
    ariaLabel: { control: "text" },
    breadcrumbItemMaxWidth: { control: "number" },
    badgeContent: { control: "select", options: ["number", "icon", "empty"] },
    badgeType: { control: "select", options: ["brand", "neutral", "indicator"] },
    badgeIcon: {
      control: "select",
      options: ["", ...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
    },
    showBadge: { control: "boolean" },
    badgeCount: { control: "number" },
    badgeSize: { control: "select", options: ["xs", "s", "m", "l"] },
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

const MORE_BUTTON = { name: "Afficher les pages masquées" };

const mockItems = [
  { label: "Home", link: "/" },
  { label: "Products", link: "/products" },
  { label: "Electronics", link: "/products/electronics" },
  { label: "Smartphones", link: "/products/electronics/smartphones" },
];

export const Default: Story = {
  args: { items: mockItems },
};

const renderWithRouter =
  (initialPath: string): Story["render"] =>
  (args) => ({
    components: { Breadcrumbs, NavigationProvider },
    setup: () => ({ args, ...createMockRouter(initialPath) }),
    template: `
      <NavigationProvider :link-component="RouterLink"><Breadcrumbs v-bind="args" /></NavigationProvider>
      <p v-if="path" data-testid="current-path">{{ path }}</p>
    `,
  });

export const WithCustomRouter: Story = {
  args: { items: mockItems },
  render: renderWithRouter(""),
};

export const SpaNavigation: Story = {
  tags: ["!autodocs"],
  args: { items: mockItems },
  render: renderWithRouter("/products/electronics/smartphones"),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const currentPath = canvas.getByTestId("current-path");

    await userEvent.click(canvas.getByRole("link", { name: "Electronics" }));
    await expect(currentPath).toHaveTextContent("/products/electronics");

    await userEvent.click(canvas.getByRole("button", MORE_BUTTON));
    await userEvent.click(await within(document.body).findByRole("menuitem", { name: "Products" }));
    await expect(currentPath.textContent).toBe("/products");
    await waitFor(() => expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument());
  },
};

export const KeyboardNavigation: Story = {
  args: { ...Default.args },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const lastLink = canvas.getByRole("link", { name: "Smartphones" });
    await expect(lastLink).toHaveAttribute("aria-current", "page");

    canvas.getByRole("link", { name: "Home" }).focus();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(lastLink).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(canvas.getByRole("link", { name: "Electronics" })).toHaveFocus();
  },
};

export const Truncated: Story = {
  args: { items: mockItems.slice(0, 2) },
  render: (args) => ({
    components: { Breadcrumbs },
    setup: () => ({ args, mockItems }),
    template: `
      <Breadcrumbs v-bind="args" aria-label="Court" />
      <Breadcrumbs :items="mockItems" aria-label="Long" />
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const getNavigation = (name: string) => within(canvas.getByRole("navigation", { name }));
    await expect(getNavigation("Court").queryByRole("button", MORE_BUTTON)).not.toBeInTheDocument();
    await expect(getNavigation("Long").getByRole("button", MORE_BUTTON)).toBeInTheDocument();
  },
};

export const MaxWidthBreadcrumbItem: Story = {
  args: { ...Default.args, breadcrumbItemMaxWidth: 50 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await userEvent.hover(canvas.getByRole("link", { name: "Smartphones" }));
    await expect(await body.findByRole("tooltip")).toHaveTextContent("Smartphones");
    await userEvent.unhover(canvas.getByRole("link", { name: "Smartphones" }));
    await waitFor(() => expect(body.queryByRole("tooltip")).not.toBeInTheDocument());
  },
};

export const MultipleElements: Story = {
  args: { ...Default.args },
  render: (args) => ({
    components: { Breadcrumbs },
    setup: () => ({ args }),
    template: `<Breadcrumbs v-for="count in 4" :key="count" v-bind="args" :items="args.items.slice(0, count)" />`,
  }),
};

export const WithBadge: Story = {
  args: {
    items: [
      mockItems[0],
      { ...mockItems[1], badgeContent: "number", badgeCount: 5, badgeType: "indicator", showBadge: true },
      ...mockItems.slice(2),
    ],
    badgeContent: "empty",
    badgeCount: 5,
    badgeType: "indicator",
    showBadge: true,
    badgeSize: "xs",
  },
};

export const KeyboardNavigationWithDropdown: Story = {
  args: {
    items: [...mockItems, { label: "FancyBrand Phone", link: "/products/electronics/smartphones/fancybrand-phone" }],
  },
  play: async ({ canvasElement }) => {
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.tab();
    const moreButton = within(canvasElement).getByRole("button", MORE_BUTTON);
    await expect(moreButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(moreButton).toHaveAttribute("aria-expanded", "true");

    const items = await within(document.body).findAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    await expect(items[0]).toHaveFocus();
  },
};
