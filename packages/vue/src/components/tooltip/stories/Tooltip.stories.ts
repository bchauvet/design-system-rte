import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Tooltip from "../Tooltip.vue";

const HoverMe = {
  template: `
    <span
      style="text-decoration: underline; text-decoration-color: #BF4C00; text-decoration-thickness: 2px; text-underline-offset: 4px; color: #BF4C00; font-weight: bold"
      >Hover Me!</span
    >
  `,
};

const meta = {
  title: "Composants/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  argTypes: {
    position: {
      control: "select",
      options: ["auto", "top", "bottom", "left", "right"],
    },
    alignment: {
      control: "select",
      options: ["start", "center", "end"],
    },
    label: { control: "text" },
    arrow: { control: "boolean" },
  },
  args: {
    label: "Tooltip Text",
    position: "top",
    alignment: "center",
    arrow: true,
  },
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderTooltips =
  (template: string): Story["render"] =>
  (args) => ({
    components: { Tooltip, HoverMe },
    setup: () => ({ args }),
    template,
  });

export const Default: Story = {
  args: { label: "Tooltip" },
  render: renderTooltips(`<Tooltip v-bind="args"><HoverMe /></Tooltip>`),
};

export const Position: Story = {
  args: Default.args,
  render: renderTooltips(`
    <div style="display: flex; flex-direction: column; align-items: center; gap: 16px">
      <Tooltip v-bind="args" position="top"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="bottom"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="left"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" position="right"><HoverMe /></Tooltip>
    </div>
  `),
};

export const Alignment: Story = {
  args: Default.args,
  render: renderTooltips(`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" alignment="start"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" alignment="center"><HoverMe /></Tooltip>
      <Tooltip v-bind="args" alignment="end"><HoverMe /></Tooltip>
    </div>
  `),
};

export const Arrow: Story = {
  args: Default.args,
  render: renderTooltips(`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" arrow><HoverMe /></Tooltip>
      <Tooltip v-bind="args" :arrow="false"><HoverMe /></Tooltip>
    </div>
  `),
};

export const AutoPlacement: Story = {
  args: Default.args,
  render: renderTooltips(`
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">
      <div
        style="display: flex; align-items: flex-start; justify-content: flex-start; gap: 8px; border: 1px solid red; width: 75px; height: 250px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: center; justify-content: flex-start; gap: 8px; border: 1px solid red; width: 250px; height: 50px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: flex-end; justify-content: flex-end; gap: 8px; border: 1px solid red; width: 75px; height: 250px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
      <div
        style="display: flex; align-items: center; justify-content: flex-end; gap: 8px; border: 1px solid red; width: 250px; height: 50px"
      >
        <Tooltip v-bind="args" position="auto"><HoverMe /></Tooltip>
      </div>
    </div>
  `),
};

export const KeyboardInteraction: Story = {
  args: Default.args,
  render: renderTooltips(`<div style="display: flex; gap: 8px"><Tooltip v-bind="args"><HoverMe /></Tooltip></div>`),
  play: async ({ canvasElement }) => {
    const tooltipTrigger = within(canvasElement).getByText("Hover Me!").parentElement;
    focusElementBeforeComponent();
    await userEvent.tab();
    const tooltip = await within(document.body).findByRole("tooltip");
    await expect(tooltipTrigger).toHaveFocus();
    await waitFor(() => expect(tooltip).toBeVisible());
    await expect(tooltipTrigger).toHaveAccessibleDescription("Tooltip");

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tooltip).not.toBeInTheDocument());
    await expect(tooltipTrigger).toHaveFocus();
    await expect(tooltipTrigger).not.toHaveAttribute("aria-describedby");
  },
};

export const FocusableContent: Story = {
  tags: ["!autodocs"],
  args: Default.args,
  render: renderTooltips(`
    <Tooltip v-bind="args" :should-focus-trigger="false"><button type="button">Enregistrer</button></Tooltip>
  `),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button");
    await userEvent.hover(button);
    await waitFor(() => expect(button).toHaveAccessibleDescription("Tooltip"));
    await userEvent.unhover(button);
    await waitFor(() => expect(within(document.body).queryByRole("tooltip")).not.toBeInTheDocument());
    await expect(button).not.toHaveAttribute("aria-describedby");
  },
};

export const ShowOnEllipsis: Story = {
  tags: ["!autodocs"],
  args: Default.args,
  render: renderTooltips(`
    <div style="display: flex; gap: 8px">
      <Tooltip v-bind="args" show-on-ellipsis><div>Court</div></Tooltip>
      <Tooltip v-bind="args" show-on-ellipsis>
        <div style="width: 80px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">Un texte trop long</div>
      </Tooltip>
    </div>
  `),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await userEvent.hover(canvas.getByText("Court"));
    await expect(body.queryByRole("tooltip")).not.toBeInTheDocument();
    await userEvent.hover(canvas.getByText("Un texte trop long"));
    await expect(await body.findByRole("tooltip")).toBeInTheDocument();
  },
};
