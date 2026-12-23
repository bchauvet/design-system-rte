import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import { expectLogWarn } from "../../../../.storybook/testing/testing.utils";
import Button from "../../button/Button.vue";
import Drawer from "../../drawer/Drawer.vue";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import Modal from "../../modal/Modal.vue";
import Toast from "../Toast.vue";
import ToastQueueProvider from "../toastQueue/ToastQueueProvider.vue";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const meta = {
  title: "Composants/Toast",
  tags: ["autodocs"],
  component: Toast,
  argTypes: {
    message: { control: "text" },
    type: { control: "select", options: ["info", "success", "warning", "error", "neutral"] },
    placement: {
      control: "select",
      options: ["top-right", "top-left", "top-center", "bottom-right", "bottom-left", "bottom-center"],
    },
    closable: { control: "boolean" },
    isOpen: { control: "boolean" },
    autoDismiss: { control: "boolean" },
    duration: { control: "select", options: ["short", "medium", "long"] },
    iconName: {
      control: "select",
      options: [...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
      description: "Nom de l’icône à afficher sur le badge",
    },
    showLeftIcon: { control: "boolean" },
    showActionButton: { control: "boolean" },
    actionButtonLabel: { control: "text" },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

const AUTO_DISMISS_SHORT_MS = 3000;
const CLOSE_BUTTON = { name: "Fermer le toast" };
const ANNOUNCEMENT = "Information : Une mise à jour est disponible";

const wait = (delay: number) => new Promise((resolve) => setTimeout(resolve, delay));

const renderToast =
  (props = ""): Story["render"] =>
  (args) => ({
    components: { Button, Toast, ToastQueueProvider },
    setup: () => ({ args, isOpen: ref(false) }),
    template: `
      <Button label="Toggle toast" style="margin-bottom: 16px" @click="isOpen = !isOpen" />
      <ToastQueueProvider>
        <Toast v-bind="args" v-model:is-open="isOpen" ${props} />
      </ToastQueueProvider>
    `,
  });

export const Default: Story = {
  args: {
    message: "Une mise à jour est disponible",
    type: "info",
    autoDismiss: false,
    closable: true,
  },
  render: renderToast(`action-button-label="Mettre à jour"`),
};

export const ManualDismissByDefault: Story = {
  tags: ["!autodocs"],
  args: { message: "Notification", duration: "short", showActionButton: false },
  render: Default.render,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Toggle toast" }));
    const body = within(document.body);
    const message = await body.findByText("Notification");
    const closeButton = body.getByRole("button", CLOSE_BUTTON);
    await wait(AUTO_DISMISS_SHORT_MS + 500);
    await expect(message).toBeVisible();
    await userEvent.click(closeButton);
    await waitFor(() => expect(message).not.toBeInTheDocument());
    await expect(body.getByRole("status")).toBeInTheDocument();
  },
};

export const CloseButtonWithoutAutoDismiss: Story = {
  tags: ["!autodocs"],
  args: { message: "Notification", autoDismiss: false, closable: false, showActionButton: false },
  render: Default.render,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Toggle toast" }));
    const body = within(document.body);
    const message = await body.findByText("Notification");
    await userEvent.click(body.getByRole("button", CLOSE_BUTTON));
    await waitFor(() => expect(message).not.toBeInTheDocument());
  },
};

export const Multiple: Story = {
  args: {
    ...Default.args,
    autoDismiss: true,
    duration: "short",
    placement: "bottom-center",
  },
  render: (args) => ({
    components: { Button, Toast, ToastQueueProvider },
    setup: () => ({
      args,
      open: ref<Record<string, boolean>>({ error: false, warning: false, success: false, info: false, neutral: false }),
      toasts: [
        { type: "error", button: { hierarchy: "primary", isCritical: true } },
        { type: "warning", button: { hierarchy: "secondary" } },
        { type: "success", button: { hierarchy: "primary" } },
        { type: "info", button: { hierarchy: "secondary" } },
        { type: "neutral", button: { appearance: "neutral", hierarchy: "transparent" }, iconName: "settings" },
      ],
      getMessage: (type: string) => `${type[0].toUpperCase()}${type.slice(1)} toast`,
    }),
    template: `
      <div style="display: flex; gap: 12px">
        <Button
          v-for="{ type, button } in toasts"
          :key="type"
          v-bind="button"
          :label="'Toggle ' + type + ' toast'"
          @click="open[type] = !open[type]"
        />
      </div>
      <ToastQueueProvider>
        <Toast
          v-for="{ type, iconName } in toasts"
          :key="type"
          v-bind="args"
          v-model:is-open="open[type]"
          :type="type"
          :message="getMessage(type)"
          :icon-name="iconName"
          action-button-label="Mettre à jour"
        />
      </ToastQueueProvider>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await userEvent.click(canvas.getByRole("button", { name: "Toggle info toast" }));
    const infoToast = await body.findByText("Info toast");

    // An error goes first, then the other toast comes back.
    await userEvent.click(canvas.getByRole("button", { name: "Toggle error toast" }));
    const errorToast = await body.findByText("Error toast");
    await waitFor(() => expect(infoToast).not.toBeInTheDocument());
    await userEvent.click(body.getByRole("button", CLOSE_BUTTON));
    await waitFor(() => expect(errorToast).not.toBeInTheDocument());
    await expect(await body.findByText("Info toast")).toBeInTheDocument();
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, onClose: fn() },
  render: Default.render,
  play: async ({ canvasElement, args }) => {
    const body = within(document.body);
    const toggleButton = within(canvasElement).getByRole("button", { name: "Toggle toast" });
    const announcement = body.getByRole("status");
    await expect(announcement).toBeEmptyDOMElement();
    // A toast that is closed from the start has nothing to say.
    await expect(args.onClose).not.toHaveBeenCalled();

    await userEvent.click(toggleButton);
    await waitFor(() => expect(announcement).toHaveTextContent(ANNOUNCEMENT));
    await expect(body.getAllByRole("status")).toHaveLength(1);

    const actionButton = body.getByRole("button", { name: "Mettre à jour" });
    const closeButton = body.getByRole("button", CLOSE_BUTTON);
    await userEvent.tab();
    await expect(actionButton).toHaveFocus();
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(actionButton).toHaveFocus();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(closeButton).not.toBeInTheDocument());
    await expect(toggleButton).toHaveFocus();
    await expect(args.onClose).toHaveBeenCalledOnce();

    // The same message is announced again.
    await userEvent.click(toggleButton);
    await waitFor(() => expect(announcement).toBeEmptyDOMElement());
    await waitFor(() => expect(announcement).toHaveTextContent(ANNOUNCEMENT));
  },
};

export const AnnouncementsWithModalOverlays: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: (args) => ({
    components: { Button, Drawer, Modal, Toast, ToastQueueProvider },
    setup: () => ({ args, isModalOpen: ref(false), isDrawerOpen: ref(false), isToastOpen: ref(false) }),
    template: `
      <ToastQueueProvider>
        <Button label="Ouvrir Modal" @click="isModalOpen = true" />
        <Button label="Ouvrir Drawer" @click="isDrawerOpen = true" />
        <Modal id="toast-announcement-modal" v-model:is-open="isModalOpen" title="Modal avec toast">
          <Button label="Afficher le toast" @click="isToastOpen = true" />
          <template #primaryButton><Button label="Annuler" @click="isModalOpen = false" /></template>
        </Modal>
        <Drawer
          id="toast-announcement-drawer"
          v-model:is-open="isDrawerOpen"
          title="Drawer avec toast"
          primary-button-label="Annuler"
          @click-primary-button="isDrawerOpen = false"
        >
          <template #content><Button label="Afficher le toast" @click="isToastOpen = true" /></template>
        </Drawer>
        <Toast v-bind="args" v-model:is-open="isToastOpen" />
      </ToastQueueProvider>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const announcement = body.getByRole("status");
    await expect(announcement).toBeEmptyDOMElement();

    for (const overlay of ["Modal", "Drawer"]) {
      await userEvent.click(canvas.getByRole("button", { name: `Ouvrir ${overlay}` }));
      const dialog = await body.findByRole("dialog", { name: `${overlay} avec toast` });
      await waitFor(() => expect(canvasElement.closest('[aria-hidden="true"][inert]')).not.toBeNull());
      await expect(body.getByRole("status")).toBe(announcement);

      await userEvent.click(within(dialog).getByRole("button", { name: "Afficher le toast" }));
      await waitFor(() => expect(announcement).toHaveTextContent(ANNOUNCEMENT));
      await expect(announcement.closest('[aria-hidden="true"], [inert]')).toBeNull();

      const closeToastButton = body.getByRole("button", CLOSE_BUTTON);
      closeToastButton.focus();
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(closeToastButton).not.toBeInTheDocument());
      await expect(dialog).toHaveAttribute("data-open", "true");

      await userEvent.click(within(dialog).getByRole("button", { name: "Fermer" }));
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
      await waitFor(() => expect(canvasElement.closest('[aria-hidden="true"], [inert]')).toBeNull());
    }
  },
};

export const EscapeDoesNotCloseNonClosableToast: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, closable: false },
  render: Default.render,
  beforeEach: expectLogWarn("Toast is not closable but has an action button"),
  play: async ({ canvasElement }) => {
    const toggleButton = within(canvasElement).getByRole("button", { name: "Toggle toast" });
    await userEvent.click(toggleButton);
    const body = within(document.body);
    const actionButton = await body.findByRole("button", { name: "Mettre à jour" });
    await userEvent.tab();
    await expect(actionButton).toHaveFocus();

    await userEvent.keyboard("{Escape}");
    await wait(350);
    await expect(actionButton).toBeVisible();
    await expect(actionButton).toHaveFocus();

    await userEvent.click(body.getByRole("button", CLOSE_BUTTON));
    await waitFor(() => expect(actionButton).not.toBeInTheDocument());
    await expect(toggleButton).toHaveFocus();
  },
};

export const FocusRestorationWhenQueued: Story = {
  tags: ["!autodocs", "toast-focus"],
  args: { ...Default.args, onClose: fn() },
  render: (args) => ({
    components: { Button, Toast, ToastQueueProvider },
    setup: () => ({ args, isOpen: ref(false), isPriorityOpen: ref(false) }),
    template: `
      <Button label="Afficher le toast" @click="isOpen = true" />
      <ToastQueueProvider>
        <Toast
          v-bind="args"
          v-model:is-open="isOpen"
          action-button-label="Afficher une erreur"
          @action-button-click="isPriorityOpen = true"
        />
        <Toast v-model:is-open="isPriorityOpen" message="Erreur prioritaire" type="error" />
      </ToastQueueProvider>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const showButton = within(canvasElement).getByRole("button", { name: "Afficher le toast" });
    const body = within(document.body);
    await userEvent.click(showButton);
    const actionButton = await body.findByRole("button", { name: "Afficher une erreur" });

    await userEvent.tab();
    await expect(actionButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(actionButton).not.toBeInTheDocument());
    await expect(showButton).toHaveFocus();

    await userEvent.click(body.getByRole("button", CLOSE_BUTTON));
    await expect(await body.findByRole("button", { name: "Afficher une erreur" })).toBeInTheDocument();
    await expect(args.onClose).not.toHaveBeenCalled();
  },
};

export const ConsumerControlsFocusOnClose: Story = {
  tags: ["!autodocs", "toast-focus"],
  args: { ...Default.args, onClose: fn(() => document.activeElement) },
  render: (args) => ({
    components: { Button, Toast, ToastQueueProvider },
    setup: () => {
      const isOpen = ref(false);
      const target = ref<HTMLInputElement>();
      return { args, isOpen, target, focusTarget: () => target.value?.focus() };
    },
    template: `
      <Button label="Afficher le toast" @click="isOpen = true" />
      <input ref="target" aria-label="Cible du callback" />
      <ToastQueueProvider>
        <Toast v-bind="args" v-model:is-open="isOpen" @close="focusTarget" />
      </ToastQueueProvider>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const showButton = canvas.getByRole("button", { name: "Afficher le toast" });
    const target = canvas.getByRole("textbox", { name: "Cible du callback" });
    await userEvent.click(showButton);
    const closeButton = await within(document.body).findByRole("button", CLOSE_BUTTON);
    closeButton.focus();

    await userEvent.keyboard("{Enter}");
    await expect(args.onClose).toHaveReturnedWith(showButton);
    await expect(target).toHaveFocus();
    await waitFor(() => expect(closeButton).not.toBeInTheDocument());
    await expect(target).toHaveFocus();
  },
};

export const FocusRestorationAfterLeavingToast: Story = {
  tags: ["!autodocs", "toast-focus"],
  args: { ...Default.args, autoDismiss: true, duration: "short" },
  render: (args) => ({
    components: { Button, Toast, ToastQueueProvider },
    setup: () => ({ args, isOpen: ref(false) }),
    template: `
      <Button label="Afficher le toast" @click="isOpen = true" />
      <Button label="Autre élément" />
      <ToastQueueProvider><Toast v-bind="args" v-model:is-open="isOpen" /></ToastQueueProvider>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const showButton = canvas.getByRole("button", { name: "Afficher le toast" });
    const otherButton = canvas.getByRole("button", { name: "Autre élément" });

    await userEvent.click(showButton);
    let closeButton = await body.findByRole("button", CLOSE_BUTTON);
    closeButton.focus();
    await userEvent.tab({ shift: true });
    await expect(otherButton).toHaveFocus();
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await userEvent.click(closeButton);
    await waitFor(() => expect(closeButton).not.toBeInTheDocument());
    await expect(otherButton).toHaveFocus();

    await userEvent.click(showButton);
    closeButton = await body.findByRole("button", CLOSE_BUTTON);
    closeButton.focus();
    await userEvent.tab({ shift: true });
    await expect(otherButton).toHaveFocus();
    await waitFor(() => expect(closeButton).not.toBeInTheDocument(), { timeout: AUTO_DISMISS_SHORT_MS + 1000 });
    await expect(otherButton).toHaveFocus();
  },
};

export const AutoDismissPausesOnKeyboardFocus: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, autoDismiss: true, duration: "short" },
  render: renderToast(),
  play: async ({ canvasElement }) => {
    const toggleButton = within(canvasElement).getByRole("button", { name: "Toggle toast" });
    await userEvent.click(toggleButton);
    const closeButton = await within(document.body).findByRole("button", CLOSE_BUTTON);
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();

    await wait(AUTO_DISMISS_SHORT_MS + 500);
    await expect(closeButton).toBeInTheDocument();
    await expect(closeButton).toHaveFocus();

    await userEvent.tab({ shift: true });
    await expect(toggleButton).toHaveFocus();
    await waitFor(() => expect(closeButton).not.toBeInTheDocument(), { timeout: AUTO_DISMISS_SHORT_MS + 1000 });
  },
};

export const AutoDismissPausesOnHover: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, autoDismiss: true, duration: "short" },
  render: renderToast(),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Toggle toast" }));
    const closeButton = await within(document.body).findByRole("button", CLOSE_BUTTON);
    await userEvent.hover(closeButton);

    await wait(AUTO_DISMISS_SHORT_MS + 500);
    await expect(closeButton).toBeInTheDocument();

    await userEvent.unhover(closeButton);
    await waitFor(() => expect(closeButton).not.toBeInTheDocument(), { timeout: AUTO_DISMISS_SHORT_MS + 1000 });
  },
};
