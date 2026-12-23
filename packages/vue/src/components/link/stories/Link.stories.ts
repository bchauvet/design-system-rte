import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, userEvent } from "storybook/test";
import { defineComponent, h } from "vue";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import NavigationProvider from "../../../provider/NavigationProvider.vue";
import Link from "../Link.vue";

const meta = {
  title: "Composants/Link/Link",
  component: Link,
  tags: ["autodocs"],
  argTypes: {
    subtle: {
      control: "boolean",
    },
    externalLink: {
      control: "boolean",
    },
    reverse: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

const longLabel =
  "This is a very long link label that should remain fully readable when the container is narrow or the page is zoomed to 400%";

// Same contract as RouterLink: the address comes in the `to` prop.
const MockRouterLink = defineComponent({
  props: { to: { type: String, required: true } },
  setup:
    (props, { slots }) =>
    () =>
      h("a", { href: `#${props.to}`, "data-router-link": props.to }, slots.default?.()),
});

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { Link, NavigationProvider },
    setup: () => ({ args, MockRouterLink }),
    template,
  });

export const Default: Story = {
  args: {
    label: "Link",
    href: "#",
    reverse: false,
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Link" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "#");
    expect(link).not.toHaveAttribute("target");
  },
};

export const Subtle: Story = {
  args: {
    label: "Subtle Link",
    href: "#",
    subtle: true,
  },
  render: renderTemplate(`
    <div style="display: flex; gap: 8px">
      <Link v-bind="args" />
      <Link v-bind="args" external-link />
    </div>
  `),
};

export const NotSubtle: Story = {
  args: {
    label: "External Link",
    href: "#",
  },
  render: Subtle.render,
  play: async ({ canvas }) => {
    const externalLink = canvas.getByRole("link", { name: /^External Link ?, ouvre dans un nouvel onglet$/ });
    expect(externalLink).toHaveAttribute("target", "_blank");
    expect(externalLink).toHaveAttribute("rel", "noopener noreferrer");
  },
};

export const ExternalWithAriaLabel: Story = {
  tags: ["!autodocs"],
  args: {
    label: "Link",
    href: "#",
    externalLink: true,
    ariaLabel: "Documentation",
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("link")).toHaveAccessibleName("Documentation, ouvre dans un nouvel onglet");
  },
};

export const Reverse: Story = {
  args: {
    label: "External Link",
    href: "#",
    reverse: true,
    subtle: true,
  },
  render: renderTemplate(`
    <div style="display: flex; gap: 8px; background-color: black; padding: 16px">
      <Link v-bind="args" />
      <Link v-bind="args" external-link />
    </div>
  `),
};

export const LabelWrappingInText: Story = {
  args: {
    label: longLabel,
    href: "#",
  },
  render: renderTemplate(`
    <div style="max-width: 200px; padding: 8px; border: 1px dashed var(--border-secondary)">
      <p style="margin: 0">Before the link, <Link v-bind="args" /> after the link in running text.</p>
    </div>
  `),
};

export const LabelTruncationWithMaxWidth: Story = {
  args: {
    label: longLabel,
    href: "#",
  },
  render: renderTemplate(`<Link v-bind="args" style="max-width: 120px" />`),
  play: async ({ canvas }) => {
    expect(canvas.getByRole("link").getBoundingClientRect().width).toBeLessThanOrEqual(120);
    expect(canvas.getByText(longLabel)).toHaveStyle({ maxWidth: "120px", textOverflow: "ellipsis" });
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: {
    label: "Link",
    href: "#",
  },
  play: async ({ canvas }) => {
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(canvas.getByRole("link")).toHaveFocus();
  },
};

export const WithCustomRouter: Story = {
  args: {
    label: "SPA Link",
    href: "/dashboard",
  },
  render: renderTemplate(`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <Link :custom-link-component="MockRouterLink" href="/home" label="SPA Link via customLinkComponent" />
      <NavigationProvider :link-component="MockRouterLink">
        <Link v-bind="args" label="SPA Link via NavigationProvider" />
        <Link href="https://example.com" label="External address" />
      </NavigationProvider>
    </div>
  `),
  play: async ({ canvas }) => {
    const getLink = (name: string) => canvas.getByRole("link", { name });

    expect(getLink("SPA Link via customLinkComponent")).toHaveAttribute("data-router-link", "/home");
    expect(getLink("SPA Link via NavigationProvider")).toHaveAttribute("data-router-link", "/dashboard");
    expect(getLink("External address")).not.toHaveAttribute("data-router-link");
    expect(getLink("External address")).toHaveAttribute("href", "https://example.com");
  },
};
