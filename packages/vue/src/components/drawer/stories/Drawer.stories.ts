import { DRAWER_MISSING_ACCESSIBLE_NAME_ERROR } from "@design-system-rte/core/components/drawer/drawer.constants";
import { getDrawerConfigurationIssues } from "@design-system-rte/core/components/drawer/drawer.utils";
import { TESTING_ESCAPE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import { formatContextMessage } from "@design-system-rte/core/utils/log-handlers";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import { acceptLogError, expectConsoleErrorDuring } from "../../../../.storybook/testing/testing.utils";
import Button from "../../button/Button.vue";
import IconButton from "../../iconButton/IconButton.vue";
import Drawer from "../Drawer.vue";

const meta = {
  title: "Composants/Drawer/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  argTypes: {
    id: { control: "text" },
    title: { control: "text" },
    icon: { control: "text" },
    iconAppearance: { control: "select", options: ["outlined", "filled"] },
    closeOnOverlayClick: { control: "boolean" },
    closeOnEscape: { control: "boolean" },
    primaryButtonLabel: { control: "text" },
    secondaryButtonLabel: { control: "text" },
    isCollapsible: { control: "boolean" },
    position: { control: "select", options: ["modal", "responsive"] },
    fixedHeader: { control: "boolean" },
    showHeader: { control: "boolean" },
    showFooter: { control: "boolean" },
  },
} satisfies Meta<typeof Drawer>;

export default meta;
// The slots are given by the templates.
type Story = Omit<StoryObj<typeof meta>, "args"> & { args: Omit<StoryObj<typeof meta>["args"], "content"> };

const textStyle = "font-family: arial; font-size: 14px; line-height: 20px";

const renderDrawer =
  (content = `<template #content><span style="${textStyle}">Body content.</span></template>`) =>
  (args: object) => ({
    components: { Button, Drawer, IconButton },
    setup: () => ({ args, isOpen: ref(false) }),
    template: `
      <Button label="Open drawer" @click="isOpen = true" />
      <Drawer v-bind="args" v-model:is-open="isOpen" @click-primary-button="isOpen = false">${content}</Drawer>
    `,
  });

async function openDrawer(canvasElement: HTMLElement) {
  await userEvent.click(within(canvasElement).getByRole("button", { name: "Open drawer" }));
  return within(document.body).findByRole("dialog");
}

function getDefaultArgs() {
  return {
    isOpen: false,
    id: "example-drawer",
    title: "Example Drawer",
    icon: "settings",
    iconAppearance: "outlined",
    primaryButtonLabel: "Confirm",
    secondaryButtonLabel: "Cancel",
    isCollapsible: false,
    position: "modal",
    fixedHeader: true,
    showHeader: true,
    width: "400px",
    isClosable: true,
    onClickPrimaryButton: fn(),
    onClickSecondaryButton: fn(),
  } satisfies Story["args"];
}

export const Default: Story = {
  tags: ["skip-ci"],
  args: getDefaultArgs(),
  render: renderDrawer(),
};

export const ModalBackgroundScreenReaderManualCheck: Story = {
  tags: ["!autodocs"],
  args: { ...getDefaultArgs(), id: "modal-background-screen-reader-check", title: "Modal drawer" },
  render: (args) => ({
    components: { Button, Drawer },
    setup: () => ({ args, isOpen: ref(false) }),
    template: `
      <main style="${textStyle}; color: var(--content-primary)" aria-label="Page principale derrière l'overlay">
        <h1 style="font-size: 20px; margin: 0 0 12px">Page d'accueil — contenu masqué visuellement</h1>
        <p style="margin: 0 0 12px">Ce paragraphe ne doit pas être lu lorsque le drawer modal est ouvert.</p>
        <button type="button" style="margin: 0 12px 12px 0">Action page — ne pas atteindre en modal</button>
        <a href="#background-page-marker">Lien page arrière-plan — repère a11y</a>
        <div style="margin-top: 16px"><Button label="Open drawer" @click="isOpen = true" /></div>
      </main>
      <Drawer v-bind="args" v-model:is-open="isOpen" @click-primary-button="isOpen = false">
        <template #content><span style="${textStyle}">Body content.</span></template>
      </Drawer>
    `,
  }),
  play: async ({ canvasElement }) => {
    const pageMain = canvasElement.querySelector("main");
    await openDrawer(canvasElement);

    const body = within(document.body);
    await expect(body.getByRole("dialog", { name: "Modal drawer" })).toBeInTheDocument();
    await expect(pageMain?.closest('[aria-hidden="true"]')).toBeTruthy();
    await expect(pageMain?.closest("[inert]")).toBeTruthy();
    await expect(body.queryByRole("heading", { name: /Page d'accueil/ })).not.toBeInTheDocument();
    await expect(body.queryByRole("link", { name: /Lien page arrière-plan/ })).not.toBeInTheDocument();
  },
};

const longText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum quis urna lacus. Praesent tempor
  nisl non arcu molestie gravida. Nam nec tincidunt sapien. Vestibulum a malesuada nisl. Maecenas nec magna nisi. Etiam
  tempus massa lobortis massa blandit ultricies. Ut in odio ex. Quisque a feugiat tellus. Proin vehicula risus non
  magna hendrerit mollis. `.repeat(8);

export const ModalInteractive: Story = {
  tags: ["!autodocs"],
  args: getDefaultArgs(),
  render: renderDrawer(`<template #content><span style="${textStyle}">${longText}</span></template>`),
  play: async ({ canvasElement, args }) => {
    const drawer = await openDrawer(canvasElement);

    await userEvent.click(within(drawer).getByRole("button", { name: "Cancel" }));
    await expect(args.onClickSecondaryButton).toHaveBeenCalled();
    await expect(drawer).toBeInTheDocument();

    await userEvent.click(within(drawer).getByRole("button", { name: "Confirm" }));
    await expect(args.onClickPrimaryButton).toHaveBeenCalled();
    await waitFor(() => expect(drawer).not.toBeInTheDocument());
    await waitFor(() => expect(within(canvasElement).getByRole("button", { name: "Open drawer" })).toHaveFocus());
  },
};

export const ModalDecorativeIconsInteractive: Story = {
  tags: ["!autodocs"],
  args: { ...getDefaultArgs(), isCollapsible: true },
  render: renderDrawer(),
  play: async ({ canvasElement }) => {
    const drawer = await openDrawer(canvasElement);
    const icons = [
      drawer.querySelector('[class*="base-header-text"] > svg'),
      within(drawer).getByRole("button", { name: "Fermer" }).querySelector("svg"),
      within(drawer).getByRole("button", { name: "Close drawer example-drawer" }).querySelector("svg"),
      canvasElement.querySelector('[class*="drawer-toggle"] svg'),
    ];
    for (const icon of icons) {
      await expect(icon).toHaveAttribute("aria-hidden", "true");
    }
  },
};

const responsiveArgs = {
  ...getDefaultArgs(),
  id: "responsive-drawer",
  title: "Responsive Drawer",
  position: "responsive",
  icon: undefined,
} satisfies Story["args"];

const renderResponsiveDrawer = (mainText: string, drawerText: string) => (args: object) => ({
  components: { Button, Drawer },
  setup: () => ({ args, isOpen: ref(false) }),
  template: `
    <div style="border: 1px solid #ccc; width: 600px; height: 500px">
      <Drawer v-bind="args" v-model:is-open="isOpen" @click-primary-button="isOpen = false">
        <div style="height: 100%; display: flex; flex-direction: column; gap: 16px; padding: 16px">
          <Button label="Open drawer" @click="isOpen = true" />
          <span style="${textStyle}">${mainText}</span>
        </div>
        <template #content><span style="${textStyle}">${drawerText}</span></template>
      </Drawer>
    </div>
  `,
});

export const Responsive: Story = {
  args: responsiveArgs,
  render: renderResponsiveDrawer("Main area next to the panel.", "Drawer panel."),
};

export const ResponsiveInteractive: Story = {
  tags: ["!autodocs"],
  args: { ...responsiveArgs, onClickPrimaryButton: fn(), onClickSecondaryButton: fn() },
  render: renderResponsiveDrawer(longText.slice(0, 900), longText.slice(0, 1200)),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const drawer = await canvas.findByRole("region", { name: "Responsive Drawer" });
    await expect(drawer).toHaveAttribute("data-position", "responsive");
    await expect(drawer).toHaveAttribute("data-open", "true");

    await userEvent.click(within(drawer).getByRole("button", { name: "Cancel" }));
    await expect(args.onClickSecondaryButton).toHaveBeenCalled();
    await expect(drawer).toHaveAttribute("data-open", "true");

    await userEvent.click(within(drawer).getByRole("button", { name: "Confirm" }));
    await expect(args.onClickPrimaryButton).toHaveBeenCalled();
    await waitFor(() => expect(drawer).toHaveAttribute("data-open", "false"));
  },
};

export const ResponsiveCollapsible: Story = {
  tags: ["!autodocs"],
  args: { ...responsiveArgs, isCollapsible: true, onClickToggle: fn() },
  render: Responsive.render,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer responsive-drawer" }));
    await waitFor(() => expect(canvas.getByRole("button", { name: "Close drawer responsive-drawer" })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(canvas.getByRole("button", { name: "Open drawer responsive-drawer" })).toHaveFocus());
    await expect(args.onClickToggle).toHaveBeenCalledTimes(2);
  },
};

export const CloseOnEscape: Story = {
  args: { ...getDefaultArgs(), id: "drawer-close-on-escape", title: "Close on Escape", closeOnEscape: true },
  render: Default.render,
  parameters: {
    docs: {
      description: {
        story:
          "Modal drawer with **closeOnEscape** enabled (spec: close on Esc). Press Escape to dismiss without using the header close control.",
      },
    },
  },
};

export const CloseOnEscapeInteractive: Story = {
  ...CloseOnEscape,
  tags: ["autodocs"],
  play: async ({ canvasElement }) => {
    const drawer = await openDrawer(canvasElement);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(drawer).not.toBeInTheDocument());
  },
};

export const CloseOnOverlayClick: Story = {
  tags: ["skip-ci"],
  args: {
    ...getDefaultArgs(),
    id: "drawer-close-on-overlay-click",
    title: "Close on overlay click",
    closeOnOverlayClick: true,
  },
  render: Default.render,
  parameters: {
    docs: {
      description: {
        story:
          "Modal drawer with **closeOnOverlayClick** enabled. Clicking the backdrop (outside the panel) dismisses the drawer. Only applies when **position** is `modal`.",
      },
    },
  },
};

export const CloseOnOverlayClickInteractive: Story = {
  ...CloseOnOverlayClick,
  tags: ["!autodocs"],
  play: async ({ canvasElement }) => {
    const drawer = await openDrawer(canvasElement);
    await userEvent.click(drawer.previousElementSibling as HTMLElement);
    await waitFor(() => expect(drawer).not.toBeInTheDocument());
  },
};

export const WithoutFooter: Story = {
  args: {
    ...getDefaultArgs(),
    id: "drawer-without-footer",
    primaryButtonLabel: undefined,
    secondaryButtonLabel: undefined,
    showFooter: false,
  },
  render: Default.render,
  parameters: {
    docs: {
      description: {
        story:
          "Modal drawer with **showFooter** set to `false`. The footer (primary/secondary buttons or custom footer) is not rendered, and neither a primary button label nor a custom footer is required.",
      },
    },
  },
};

export const WithoutFooterInteractive: Story = {
  ...WithoutFooter,
  tags: ["!autodocs"],
  play: async ({ canvasElement }) => {
    const drawer = await openDrawer(canvasElement);
    await expect(within(drawer).queryByRole("button", { name: "Confirm" })).not.toBeInTheDocument();
    await expect(within(drawer).queryByRole("button", { name: "Cancel" })).not.toBeInTheDocument();
  },
};

export const WithoutHeader: Story = {
  args: {
    ...getDefaultArgs(),
    id: "drawer-without-header",
    title: undefined,
    icon: undefined,
    showHeader: false,
    ariaLabel: "Example drawer",
  },
  render: Default.render,
  parameters: {
    docs: {
      description: {
        story:
          "Modal drawer with **showHeader** set to `false`. The header (title, icon, close control) is not rendered. Provide **ariaLabel** so the drawer keeps an accessible name.",
      },
    },
  },
};

export const WithoutHeaderInteractive: Story = {
  ...WithoutHeader,
  tags: ["!autodocs"],
  play: async ({ canvasElement }) => {
    const drawer = await openDrawer(canvasElement);
    await expect(drawer).toHaveAccessibleName("Example drawer");
    await expect(within(drawer).queryByRole("heading")).not.toBeInTheDocument();
    await expect(within(drawer).queryByTestId("modal-close-button")).not.toBeInTheDocument();
  },
};

const getConfigurationErrorStory = (
  args: Partial<Story["args"]>,
  expectedIssue: string | undefined,
  render = renderDrawer(),
): Story => {
  const expectedError = formatContextMessage("Drawer", expectedIssue ?? "");
  return {
    tags: ["!autodocs"],
    args: { ...getDefaultArgs(), ...args },
    render,
    beforeEach: acceptLogError(expectedError),
    play: async ({ canvasElement }) => {
      await expectConsoleErrorDuring(expectedError, () =>
        userEvent.click(within(canvasElement).getByRole("button", { name: "Open drawer" })),
      );
      await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
    },
  };
};

const validConfiguration: Parameters<typeof getDrawerConfigurationIssues>[0] = {
  hasCustomHeader: false,
  hasTitle: true,
  hasCustomFooter: false,
  hasPrimaryButtonLabel: true,
  position: "modal",
  hasMainContent: false,
  hasDrawerContent: true,
  showHeader: true,
  showFooter: true,
  hasAriaLabel: false,
};

export const WithoutHeaderMissingAccessibleName: Story = getConfigurationErrorStory(
  { id: "drawer-without-header-missing-aria", title: undefined, icon: undefined, showHeader: false },
  DRAWER_MISSING_ACCESSIBLE_NAME_ERROR,
);

export const WithoutHeaderOrTitle: Story = getConfigurationErrorStory(
  { id: "drawer-without-header-or-title", title: undefined, icon: undefined },
  getDrawerConfigurationIssues({ ...validConfiguration, hasTitle: false }),
);

export const WithoutFooterOrPrimaryButtonLabel: Story = getConfigurationErrorStory(
  { id: "drawer-without-footer-or-primary", primaryButtonLabel: undefined, secondaryButtonLabel: undefined },
  getDrawerConfigurationIssues({ ...validConfiguration, hasPrimaryButtonLabel: false }),
);

export const WithoutContent: Story = getConfigurationErrorStory(
  { id: "drawer-without-content" },
  getDrawerConfigurationIssues({ ...validConfiguration, hasDrawerContent: false }),
  renderDrawer(""),
);

export const CustomHeaderFooter: Story = {
  args: {
    ...getDefaultArgs(),
    closeOnEscape: true,
    id: "custom-header-footer-drawer",
    ariaLabel: "Custom header drawer",
  },
  render: renderDrawer(`
    <template #header>
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; width: 100%">
        <span style="font-size: 16px; font-weight: bold; font-family: arial">Custom Header</span>
        <IconButton name="close" size="m" aria-label="Close drawer" @click="isOpen = false" />
      </div>
    </template>
    <template #content><span style="${textStyle}">Body content.</span></template>
    <template #footer>
      <div style="display: flex; justify-content: flex-end; gap: 8px; box-sizing: border-box; width: 100%">
        <Button label="Custom Action" hierarchy="primary" />
      </div>
    </template>
  `),
};
