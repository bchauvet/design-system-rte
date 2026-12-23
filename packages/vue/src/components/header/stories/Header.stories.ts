import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import headerStoryRteLogoUrl from "../../../../../core/assets/img/rte.png";
import { createMockRouter } from "../../../../.storybook/testing/mock-router";
import NavigationProvider from "../../../provider/NavigationProvider.vue";
import Header from "../Header.vue";

const meta = {
  title: "Composants/Header/Header",
  component: Header,
  tags: ["autodocs"],
  argTypes: {
    versionNumber: { control: "text" },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    logoSrc: headerStoryRteLogoUrl,
    applicationName: "Nom de l'application",
    compactSpacing: false,
    appearance: "brand",
    hasDivider: false,
    hasAvatar: true,
    hasSearchbar: true,
    actionButton: { label: "Partager", iconName: "share" },
    iconButtons: [
      {
        iconName: "notification",
        ariaLabel: "Notification",
        badge: { count: 3, badgeType: "indicator", size: "s", content: "number" },
      },
      { iconName: "map", ariaLabel: "Map" },
      { iconName: "info", ariaLabel: "Help" },
      { iconName: "settings", ariaLabel: "Settings" },
    ],
    navigationItems: [
      { label: "Accueil", href: "/" },
      { label: "Tableau de bord", href: "/dashboard", active: true },
      { label: "Documentation", href: "/documentation", disabled: true },
    ],
    avatarProps: { alt: "Profil", initials: "JD", layout: "initials", colorType: "brand", status: "available" },
    subHeaderConfig: {
      items: [
        { label: "Accueil", link: "/" },
        { label: "Section", link: "/section" },
        { label: "Page active", link: "/active-page" },
      ],
      ariaLabel: "Breadcrumbs",
    },
  },
};

export const ExternalLinkScreenReader: Story = {
  args: {
    ...Default.args,
    subHeaderConfig: undefined,
    navigationItems: [
      { label: "Accueil", href: "/" },
      { label: "Tableau de bord", href: "/dashboard", active: true },
      { label: "Documentation externe", href: "https://vuejs.org", externalLink: true },
    ],
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", {
      name: "Documentation externe, ouvre dans un nouvel onglet",
    });
    await expect(link).toHaveAttribute("target", "_blank");
  },
};

export const WithCustomRouter: Story = {
  args: { ...Default.args },
  render: (args) => ({
    components: { Header, NavigationProvider },
    setup: () => ({ args, ...createMockRouter("") }),
    template: `
      <NavigationProvider :link-component="RouterLink"><Header v-bind="args" /></NavigationProvider>
      <div v-if="path">Lien router vers {{ path }}</div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("link", { name: "Tableau de bord" }));
    await expect(canvas.getByText("Lien router vers /dashboard")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("link", { name: "Section" }));
    await expect(canvas.getByText("Lien router vers /section")).toBeInTheDocument();
  },
};

export const Neutral: Story = {
  args: { ...Default.args, appearance: "neutral" },
};

export const Compact: Story = {
  args: { ...Default.args, compactSpacing: true },
  render: (args) => ({
    components: { Header },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem">
        <Header v-bind="args" />
        <Header v-bind="args" appearance="neutral" />
      </div>
    `,
  }),
};

export const WithVersionNumber: Story = {
  args: { ...Default.args, applicationName: "Nom de l'appli/page", versionNumber: "V1.1.3" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("V1.1.3")).toBeInTheDocument();
  },
};

export const WithVersionNumberCompact: Story = {
  args: { ...WithVersionNumber.args, compactSpacing: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByText("V1.1.3")).not.toBeInTheDocument();
  },
};

export const NoMidSection: Story = {
  args: { ...Default.args, navigationItems: undefined },
};

const renderWithPage =
  (title: string, text: string): Story["render"] =>
  (args) => ({
    components: { Header },
    setup: () => ({ args }),
    template: `
      <Header v-bind="args" />
      <div style="margin: 1rem 12rem">
        <h2 style="margin: 0">${title}</h2>
        <p>${text}</p>
        <div style="border-radius: 12px; height: 200vh; background: rgba(0, 0, 0, 0.04)" />
      </div>
    `,
  });

export const Sticky: Story = {
  args: { ...Default.args, isSticky: true, showAtScrollUp: false },
  render: renderWithPage("Sticky Header", "Scroll down to see the sticky header in action."),
};

export const ShowAtScrollUp: Story = {
  args: { ...Default.args, isSticky: true, showAtScrollUp: true },
  render: renderWithPage("Show at Scroll Up", "Scroll down and then scroll up to see the header reappear."),
  play: async ({ canvasElement }) => {
    const header = within(canvasElement).getByRole("banner");
    window.scrollTo(0, 400);
    await waitFor(() => expect(header).toHaveAttribute("data-visible", "false"));
    window.scrollTo(0, 300);
    await waitFor(() => expect(header).toHaveAttribute("data-visible", "true"));
    window.scrollTo(0, 0);
  },
};

const placeholder = `
  <div style="width: 36px; height: 36px; background-color: rgba(255, 0, 0, 0.1); border-radius: 4px" />
`;

const renderWithSlots =
  (slots: string): Story["render"] =>
  (args) => ({
    components: { Header },
    setup: () => ({ args }),
    template: `<Header v-bind="args">${slots}</Header>`,
  });

export const WithRightSectionContent: Story = {
  args: { ...Default.args },
  render: renderWithSlots(`<template #rightSection>${placeholder}</template>`),
};

export const WithLeftSectionContent: Story = {
  args: { ...Default.args },
  render: renderWithSlots(`<template #leftSection>${placeholder}</template>`),
};

export const CustomHeader: Story = {
  args: { ...Default.args },
  render: renderWithSlots(`
    <template #leftSection><div>Contexte de navigation</div></template>
    <template #rightSection><div>Indicateur personnalisé</div></template>
    <template #mobileMenu><div>Menu personnalisé</div></template>
  `),
};

/** The header follows the width of the window: these stories change it for the time of the test. */
const useMobileWidth = () => {
  const initialWidth = window.innerWidth;
  const setWidth = (width: number) => {
    Object.defineProperty(window, "innerWidth", { configurable: true, value: width });
    window.dispatchEvent(new Event("resize"));
  };
  setWidth(414);
  return () => setWidth(initialWidth);
};

const mobileFrame = (content: string) => `<div style="max-width: 414px">${content}</div>`;

export const MobileSearch: Story = {
  beforeEach: useMobileWidth,
  args: { ...Default.args },
  render: (args) => ({
    components: { Header },
    setup: () => ({ args, isSearchActive: ref(false) }),
    template: mobileFrame(`
      <Header v-bind="args" @search-active-change="isSearchActive = $event" />
      <p style="font-family: monospace">isSearchActive: <strong>{{ isSearchActive }}</strong></p>
    `),
  }),
};

export const MobileSearchInteraction: Story = {
  ...MobileSearch,
  tags: ["!autodocs"],
  args: { ...Default.args, onSearch: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const applicationName = canvas.getByText("Nom de l'application");
    await expect(canvas.queryByRole("search")).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: "Rechercher" }));
    const input = await canvas.findByRole("textbox");
    await waitFor(() => expect(input).toHaveFocus());
    await expect(applicationName).toHaveAttribute("aria-hidden", "true");
    await userEvent.type(input, "abc{Enter}");
    await expect(args.onSearch).toHaveBeenCalledWith("abc");

    await userEvent.click(canvas.getByText("isSearchActive:"));
    await waitFor(() => expect(canvas.queryByRole("search")).not.toBeInTheDocument());
    await expect(applicationName).not.toHaveAttribute("aria-hidden");
  },
};

export const MobileLongApplicationName: Story = {
  beforeEach: useMobileWidth,
  args: { ...Default.args, applicationName: "Nom de l'application avec un nom très long" },
  render: (args) => ({
    components: { Header },
    setup: () => ({ args }),
    template: mobileFrame(`<Header v-bind="args" />`),
  }),
};

export const MobileMenuItems: Story = {
  beforeEach: useMobileWidth,
  args: { ...Default.args },
  render: (args) => ({
    components: { Header },
    setup: () => {
      const selectedItem = ref("none");
      const menuItems = ["Profil", "Paramètres", "Déconnexion"].map((label) => ({
        label,
        onClick: () => {
          selectedItem.value = label;
        },
      }));
      return { args, isMenuOpen: ref(false), menuItems, selectedItem };
    },
    template: mobileFrame(`
      <Header v-bind="args" v-model:is-mobile-menu-open="isMenuOpen" :mobile-menu-items="menuItems" />
      <p style="font-family: monospace">selectedMenuItem: <strong>{{ selectedItem }}</strong></p>
    `),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const menuButton = canvas.getByRole("button", { name: "Menu" });
    await userEvent.click(menuButton);
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(await within(document.body).findByRole("menuitem", { name: "Paramètres" }));
    await expect(canvas.getByText("Paramètres")).toBeInTheDocument();
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  },
};

export const MobileMenuContent: Story = {
  beforeEach: useMobileWidth,
  args: { ...Default.args },
  render: (args) => ({
    components: { Header },
    setup: () => ({ args, isMenuOpen: ref(false) }),
    template: mobileFrame(`
      <Header v-bind="args" v-model:is-mobile-menu-open="isMenuOpen">
        <template #mobileMenu>
          <div style="display: flex; flex-direction: column; gap: 8px; padding: 8px">
            <a href="/profile">Profil</a>
            <a href="/settings">Paramètres</a>
            <a href="/logout">Déconnexion</a>
          </div>
        </template>
      </Header>
    `),
  }),
};

export const DesktopInteraction: Story = {
  args: {
    ...Default.args,
    searchValue: "rte",
    searchbarProps: { label: "Rechercher", assistiveText: "Rechercher dans l'application" },
    avatarProps: { ...Default.args?.avatarProps, onClick: fn() },
    onSearch: fn(),
    onActionButtonClick: fn(),
    onIconButtonClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const header = within(within(canvasElement).getByRole("banner"));
    await userEvent.click(within(header.getByRole("search")).getByRole("button", { name: "Rechercher" }));
    await expect(args.onSearch).toHaveBeenCalledWith("rte");
    await userEvent.click(header.getByRole("button", { name: "Partager" }));
    await expect(args.onActionButtonClick).toHaveBeenCalledOnce();
    await userEvent.click(header.getByRole("button", { name: "Notification" }));
    await expect(args.onIconButtonClick).toHaveBeenCalledWith("notification");
    await userEvent.click(header.getByRole("button", { name: "Avatar button" }));
    await expect(args.avatarProps?.onClick).toHaveBeenCalledOnce();
  },
};
