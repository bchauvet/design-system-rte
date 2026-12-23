import {
  TESTING_ENTER_KEY,
  TESTING_ESCAPE_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Button from "../../button/Button.vue";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import Popover from "../../popover/Popover.vue";
import Select from "../../select/Select.vue";
import SplitButton from "../../splitButton/SplitButton.vue";
import Textarea from "../../textarea/Textarea.vue";
import Tooltip from "../../tooltip/Tooltip.vue";
import Modal from "../Modal.vue";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const meta = {
  title: "Composants/Modal",
  component: Modal,
  tags: ["autodocs"],
  argTypes: {
    id: { control: "text" },
    title: { control: "text" },
    icon: {
      control: "select",
      options: ["", ...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
      description: "Nom de l’icône à afficher",
    },
    iconAppearance: { control: "select", options: ["outlined", "filled"] },
    description: { control: "text" },
    size: { control: "select", options: ["xs", "s", "m", "l", "xl"] },
    closeOnOverlayClick: { control: "boolean" },
  },
} satisfies Meta<typeof Modal>;

export default meta;
// The slots are given by the templates.
type Story = Omit<StoryObj<typeof meta>, "args"> & { args: Omit<StoryObj<typeof meta>["args"], "primaryButton"> };

const renderModal =
  ({ primaryButton, secondaryButton = "Cancel", isCritical = false }: Record<string, string | boolean>) =>
  (args: object) => ({
    components: { Button, Modal },
    setup: () => ({ args, isOpen: ref(false), primaryButton, secondaryButton, isCritical }),
    template: `
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" :label="secondaryButton" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <Button hierarchy="primary" :label="primaryButton" :is-critical="isCritical" @click="isOpen = false" />
        </template>
      </Modal>
    `,
  });

export const Default: Story = {
  args: {
    id: "modal-1",
    isOpen: false,
    title: "Connect to Wi-Fi",
    icon: "wifi",
    iconAppearance: "outlined",
    description: "Please connect to wifi to synchronise your projects or go to Settings to change your preferences.",
    size: "xs",
    closeOnOverlayClick: true,
  },
  render: renderModal({ primaryButton: "Continue" }),
};

export const Sizes: Story = {
  args: {
    ...Default.args,
    title: "Modal Title",
    icon: "settings",
    description:
      "La Modal (ou fenêtre modale) est un composant de superposition (overlay) qui interrompt le flux principal pour afficher un contenu ou solliciter une action de l’utilisateur. Elle nécessite une interaction explicite pour être fermée. Elle se superpose au contenu existant avec un fond atténué (overlay) et capte le focus tant qu’elle est ouverte.",
  },
  render: (args) => ({
    components: { Button, Modal },
    setup: () => ({ args, openSize: ref<string>(), sizes: ["xs", "s", "m", "l", "xl"] }),
    template: `
      <div style="display: flex; gap: 12px; margin-bottom: 16px">
        <Button
          v-for="size in sizes"
          :key="size"
          hierarchy="primary"
          :label="'Open modal ' + size"
          @click="openSize = size"
        />
      </div>
      <Modal
        v-for="(size, index) in sizes"
        :id="'modal-' + (index + 1)"
        :key="size"
        v-bind="args"
        :size="size"
        :is-open="openSize === size"
        @close="openSize = undefined"
      >
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" />
        </template>
        <template #primaryButton><Button hierarchy="primary" label="Continue" /></template>
      </Modal>
    `,
  }),
};

export const WithCustomContent: Story = {
  args: {
    ...Default.args,
    id: "modal-2",
    title: "Préciser le motif du refus",
    description:
      "En motivant votre refus, vous aidez votre collaborateur à mieux identifier comment corriger sa demande.",
    size: "m",
  },
  render: (args) => ({
    components: { Button, Modal, Popover, Select, Textarea },
    setup: () => ({
      args,
      isOpen: ref(false),
      selectedOption: ref(""),
      options: [1, 2, 3].map((index) => ({ value: `label-${index}`, label: `Label ${index}` })),
    }),
    template: `
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <Textarea label="Motif" resizeable />
        <Select v-model:value="selectedOption" label="Select an option" :options="options" />
        <Popover content="Contenu du popover" title="Titre du popover" primary-button-label="Accepter">
          <Button hierarchy="primary" label="Custom Action" />
        </Popover>
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Annuler" />
        </template>
        <template #primaryButton><Button hierarchy="primary" label="Envoyer" /></template>
      </Modal>
    `,
  }),
  play: async ({ canvasElement }) => {
    const body = within(document.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open Modal" }));
    const modal = await body.findByRole("dialog", { name: "Préciser le motif du refus" });

    await userEvent.click(within(modal).getByRole("button", { name: "Custom Action" }));
    const popover = await body.findByRole("dialog", { name: "Titre du popover" });
    await expect(popover).toHaveAttribute("data-overlay-level", "high");

    // Escape closes the layers one by one.
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(popover).not.toBeInTheDocument());
    await expect(modal).toHaveAttribute("data-open", "true");
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(modal).not.toBeInTheDocument());
  },
};

export const PrimaryDanger: Story = {
  args: {
    id: "modal-danger",
    isOpen: false,
    title: "Delete 3 documents",
    description: "The selected documents will be deleted.",
    size: "s",
    icon: "delete",
    iconAppearance: "filled",
    closeOnOverlayClick: true,
  },
  render: renderModal({ primaryButton: "Delete", isCritical: true }),
};

export const PrimarySplitButton: Story = {
  args: { id: "modal-split", isOpen: false, title: "Save document", description: "Choose how to save your changes." },
  render: (args) => ({
    components: { Button, Modal, SplitButton },
    setup: () => ({
      args,
      isOpen: ref(false),
      options: [
        { id: "save-draft", label: "Save as draft" },
        { id: "save-template", label: "Save as template" },
      ],
    }),
    template: `
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <SplitButton label="Save" aria-label-right="More save options" :options="options" @click="isOpen = false" />
        </template>
      </Modal>
    `,
  }),
};

const handleContinue = fn();

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    id: "modal-3",
    title: "Delete 3 documents",
    description: "The selected documents will be deleted.",
    size: "s",
    icon: "delete",
  },
  render: (args) => ({
    components: { Button, Modal },
    setup: () => ({ args, isOpen: ref(false), handleContinue }),
    template: `
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #secondaryButton>
          <Button appearance="neutral" hierarchy="transparent" label="Cancel" @click="isOpen = false" />
        </template>
        <template #primaryButton>
          <Button hierarchy="primary" is-critical label="Continue" @click="handleContinue" />
        </template>
      </Modal>
    `,
  }),
  play: async ({ canvasElement }) => {
    const openButton = within(canvasElement).getByRole("button", { name: "Open Modal" });
    document.body.style.overflow = "auto";
    focusElementBeforeComponent();

    await userEvent.tab();
    await userEvent.keyboard(TESTING_SPACE_KEY);

    const modal = await within(document.body).findByRole("dialog");
    await expect(modal).toHaveAccessibleDescription("The selected documents will be deleted.");
    await expect(document.body.style.overflow).toBe("hidden");

    await userEvent.tab();
    await expect(within(modal).getByRole("button", { name: /cancel/i })).toHaveFocus();

    await userEvent.tab();
    await expect(within(modal).getByRole("button", { name: /continue/i })).toHaveFocus();

    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(handleContinue).toHaveBeenCalled();

    await userEvent.tab();
    await expect(within(modal).getByTestId("modal-close-button")).toHaveFocus();

    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(modal).not.toBeInTheDocument());
    await waitFor(() => expect(openButton).toHaveFocus());
    await expect(document.body.style.overflow).toBe("auto");
    document.body.style.overflow = "";
  },
};

export const TooltipInModal: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: (args) => ({
    components: { Button, Modal, Tooltip },
    setup: () => ({ args, isOpen: ref(false) }),
    template: `
      <Button hierarchy="primary" label="Open Modal" @click="isOpen = true" />
      <Modal v-bind="args" v-model:is-open="isOpen">
        <template #primaryButton>
          <Tooltip label="Se connecter au réseau" :should-focus-trigger="false">
            <Button hierarchy="primary" label="Continue" />
          </Tooltip>
        </template>
      </Modal>
    `,
  }),
  play: async ({ canvasElement }) => {
    const body = within(document.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open Modal" }));
    const modal = await body.findByRole("dialog");
    await userEvent.tab();
    const tooltip = await body.findByRole("tooltip");
    await expect(tooltip.parentElement).toHaveAttribute("data-overlay-level", "high");

    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(tooltip).not.toBeInTheDocument());
    await expect(modal).toHaveAttribute("data-open", "true");
  },
};
