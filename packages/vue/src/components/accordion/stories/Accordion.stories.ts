import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import Accordion from "../Accordion.vue";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const secondTitle = "Second accordion title";

const Paragraph = {
  template: `
    <p style="margin: 0; font-family: Arial">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
      tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
    </p>
  `,
};

/** Both sizes and both alignments of the accordion. */
const AccordionSet = {
  components: { Accordion, Paragraph },
  inheritAttrs: false,
  template: `
    <div style="background: #C7DBF0; padding: 16px; display: flex; flex-direction: column">
      <div style="width: 400px">
        <Accordion v-bind="$attrs"><Paragraph /></Accordion>
        <Accordion v-bind="$attrs" alignment="left"><Paragraph /></Accordion>
      </div>
      <div style="width: 400px">
        <Accordion v-bind="$attrs" alignment="left" size="l"><Paragraph /></Accordion>
        <Accordion v-bind="$attrs" alignment="right" size="l"><Paragraph /></Accordion>
      </div>
    </div>
  `,
};

const meta = {
  title: "Composants/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    icon: {
      control: "select",
      options: ["", ...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
    },
    alignment: { control: "select", options: ["left", "right"] },
    appearance: { control: "select", options: ["brand", "neutral"] },
    size: { control: "select", options: ["s", "l"] },
    isCompact: { control: "boolean" },
    disabled: { control: "boolean" },
    isOpen: { control: "boolean" },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: "power-wind",
    disabled: false,
    isOpen: false,
    appearance: "brand",
    size: "s",
    title: "Accordion title",
  },
  render: (args) => ({
    components: { Accordion, Paragraph },
    setup: () => ({ args, secondTitle }),
    template: `
      <div style="width: 400px; background: #C7DBF0; padding: 16px">
        <Accordion v-bind="args"><Paragraph /></Accordion>
        <Accordion v-bind="args" :title="secondTitle"><Paragraph /></Accordion>
      </div>
    `,
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const titles = [args.title, secondTitle];
    const buttons = await Promise.all(titles.map((name) => canvas.findByRole("button", { name })));
    await expect(canvas.queryByRole("region")).not.toBeInTheDocument();
    focusElementBeforeComponent();

    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");

    for (const [index, name] of titles.entries()) {
      const button = buttons[index];
      const panel = canvas.getByRole("region", { name });
      await expect(button).toHaveAttribute("aria-expanded", "true");
      await expect(button).toHaveAttribute("aria-controls", panel.id);
      const label = panel.ownerDocument.getElementById(panel.getAttribute("aria-labelledby") ?? "");
      await expect(button).toContainElement(label);
    }
  },
};

export const Brand: Story = {
  args: { ...Default.args },
  render: (args) => ({
    components: { AccordionSet },
    setup: () => ({ args }),
    template: `<AccordionSet v-bind="args" />`,
  }),
};

export const Neutral: Story = {
  args: { ...Default.args, appearance: "neutral" },
  render: Brand.render,
};

export const Compact: Story = {
  args: { ...Default.args, isCompact: true },
  render: (args) => ({
    components: { AccordionSet },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; flex-direction: column">
        <AccordionSet v-bind="args" />
        <AccordionSet v-bind="args" appearance="neutral" />
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
  render: (args) => ({
    components: { AccordionSet },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; flex-direction: column">
        <AccordionSet v-bind="args" />
        <AccordionSet v-bind="args" is-compact />
      </div>
    `,
  }),
};

export const Exclusive: Story = {
  args: { ...Default.args },
  render: (args) => ({
    components: { Accordion, Paragraph },
    setup: () => ({ args, openIndex: ref<number>() }),
    template: `
      <div style="width: 400px; background: #C7DBF0; padding: 16px; overflow: scroll; height: 200px">
        <Accordion
          v-for="index in [0, 1]"
          :key="index"
          v-bind="args"
          :is-open="openIndex === index"
          @update:is-open="(isOpen) => (openIndex = isOpen ? index : undefined)"
        >
          <Paragraph />
        </Accordion>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const [first, second] = within(canvasElement).getAllByRole("button");
    await userEvent.click(first);
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(second);
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(second).toHaveAttribute("aria-expanded", "true");
  },
};

export const GrowingContent: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, isOpen: true },
  render: (args) => ({
    components: { Accordion, Paragraph },
    setup: () => ({ args, count: ref(1) }),
    template: `
      <div style="width: 400px">
        <Accordion v-bind="args">
          <button type="button" @click="count++">Ajouter un paragraphe</button>
          <Paragraph v-for="index in count" :key="index" />
        </Accordion>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const panel = canvas.getByRole("region");
    const initialHeight = panel.clientHeight;

    await userEvent.click(canvas.getByRole("button", { name: "Ajouter un paragraphe" }));
    await waitFor(() => expect(panel.clientHeight).toBeGreaterThan(initialHeight));

    await userEvent.click(canvas.getByRole("button", { name: "Accordion title" }));
    await expect(panel).toHaveAttribute("inert");
  },
};
