import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Button from "../../button/Button.vue";
import Switch from "../../switch/Switch.vue";
import Banner from "../Banner.vue";

const meta = {
  title: "Composants/Banner/Banner",
  component: Banner,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    message: { control: "text" },
    type: {
      control: "select",
      options: ["info", "error", "success", "warning"],
    },
    position: { control: "select", options: ["push", "overlay"] },
    isCompact: { control: "boolean" },
    closable: { control: "boolean" },
    actionLabel: { control: "text" },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "La mise à jour est disponible !",
    message:
      "Une nouvelle mise à jour a été déployée sur l’environnement de production. Pour découvrir toutes les fonctionnalités et corrections d’anomalies, veuillez cliquer sur le bouton ci-contre.",
    type: "info",
    actionLabel: "Voir les détails",
    closable: true,
  },
};

export const Type: Story = {
  args: { ...Default.args },
  render: () => ({
    components: { Banner },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; width: 700px">
        <Banner title="Information" message="Votre demande a été prise en compte." type="info" />
        <Banner title="Erreur" message="L’application est indisponible." type="error" />
        <Banner title="Succès" message="Le fichier a été enregistré." type="success" />
        <Banner title="Attention" message="Une action est requise." type="warning" />
      </div>
    `,
  }),
};

export const Compact: Story = {
  args: {
    ...Default.args,
    isCompact: true,
    message: "Consultez les nouveautés.",
    actionLabel: "Visualiser",
    closable: true,
  },
  render: (args) => ({
    components: { Banner },
    setup: () => ({ args }),
    template: `<div style="display: flex; flex-direction: column; gap: 16px"><Banner v-bind="args" /></div>`,
  }),
};

export const Closable: Story = {
  args: { ...Default.args, closable: true },
  render: (args) => ({
    components: { Banner, Button },
    setup: () => ({ args, isOpen: ref(false) }),
    template: `
      <div>
        <Banner v-bind="args" v-model:is-open="isOpen" />
        <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
      </div>
    `,
  }),
};

export const WithAction: Story = {
  args: { ...Default.args, actionLabel: "Voir les détails", onAction: fn() },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Voir les détails" }));
    await expect(args.onAction).toHaveBeenCalledOnce();
  },
};

export const Overlay: Story = {
  args: { ...Default.args, closable: true },
  render: (args) => ({
    components: { Banner, Button, Switch },
    setup: () => ({
      args,
      isOpen: ref(false),
      isOverlay: ref(true),
      widths: ["200px", "400px", "200px", "400px", "200px", "200px", "200px", "200px", "400px"],
    }),
    template: `
      <Banner v-bind="args" v-model:is-open="isOpen" :position="isOverlay ? 'overlay' : 'push'" />
      <div style="gap: 16px; display: flex; flex-direction: column; align-items: flex-start; margin-top: 10px">
        <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
        <Switch v-model:checked="isOverlay" :label="(isOverlay ? 'Overlay' : 'Push') + ' mode'" />
        <div style="width: 100%; display: flex; gap: 16px; flex-wrap: wrap">
          <div
            v-for="(width, index) in widths"
            :key="index"
            :style="{ width, height: '300px', backgroundColor: '#e1e1e0' }"
          />
        </div>
      </div>
    `,
  }),
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, closable: true, actionLabel: "Voir les détails", onClose: fn() },
  render: (args) => ({
    components: { Banner, Button },
    setup: () => ({ args, isOpen: ref(true) }),
    template: `
      <Banner v-bind="args" v-model:is-open="isOpen" />
      <Button :label="isOpen ? 'Hide banner' : 'Show banner'" style="margin-top: 16px" @click="isOpen = !isOpen" />
    `,
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    focusElementBeforeComponent();
    const banner = canvas.getByRole("status");
    const closeButton = within(banner).getAllByRole("button")[1];
    await userEvent.tab();
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(banner).not.toBeInTheDocument());
    await expect(args.onClose).toHaveBeenCalledOnce();
    await expect(canvas.getByRole("button", { name: "Show banner" })).toBeInTheDocument();
  },
};
