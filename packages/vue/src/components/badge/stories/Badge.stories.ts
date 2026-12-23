import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import { expectLogWarn } from "../../../../.storybook/testing/testing.utils";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import Badge from "../Badge.vue";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const MockChild = {
  template: `
    <span
      style="display: inline-block; width: 48px; height: 48px; background: orange; border-radius: 12px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)"
    />
  `,
};

const rowStyle = { display: "flex", gap: "16px", alignItems: "center" };

const meta = {
  title: "Composants/Badge/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    badgeType: {
      control: "select",
      options: ["brand", "neutral", "indicator"],
      description: "Type of badge",
    },
    size: {
      control: "select",
      options: ["xs", "s", "m", "l"],
      description: "Size of the badge",
    },
    content: {
      control: "select",
      options: ["number", "icon", "empty"],
      description: "Content type of the badge",
    },
    count: {
      control: "number",
      description: "Count to display when content is 'number'",
    },
    icon: {
      control: "select",
      options: [...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
      description: "Icon to display when content is 'icon'",
    },
  },
  render: (args) => ({
    components: { Badge, MockChild },
    setup: () => ({ args }),
    template: `<Badge v-bind="args"><MockChild /></Badge>`,
  }),
} satisfies Meta<typeof Badge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    badgeType: "brand",
    size: "m",
    content: "number",
    count: 1,
  },
};

export const StandaloneBadge: Story = {
  args: {
    badgeType: "brand",
    size: "m",
    content: "number",
    count: 1,
  },
  render: (args) => ({
    components: { Badge },
    setup: () => ({ args }),
    template: `<Badge v-bind="args" />`,
  }),
  play: async ({ canvas }) => {
    expect(canvas.getByTestId("badge")).toHaveAttribute("data-simple-badge", "true");
  },
};

export const IconBadge: Story = {
  args: {
    badgeType: "brand",
    size: "m",
    content: "icon",
    icon: "notification",
  },
};

export const BadgeDisplay: Story = {
  args: {
    icon: "notification",
    count: 1,
  },
  render: (args) => ({
    components: { Badge, MockChild },
    setup: () => ({ args, contents: ["number", "icon", "empty"], sizes: ["xs", "s", "m", "l"] }),
    template: `
      <div style="display: flex; flex-direction: column; align-items: center; font-family: 'Nunito Sans', sans-serif">
        <template v-for="content in contents" :key="content">
          <h4>content: {{ content }}</h4>
          <div style="display: flex; gap: 16px">
            <Badge
              v-for="size in sizes"
              :key="size"
              v-bind="args"
              :size="size"
              :content="content"
              :data-testid="'badge-' + content + '-' + size"
            >
              <MockChild />
            </Badge>
          </div>
        </template>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    const getBadge = (testId: string) => within(canvas.getByTestId(testId)).getByTestId("badge");

    expect(getBadge("badge-number-s")).not.toBeVisible();
    expect(getBadge("badge-icon-s")).not.toBeVisible();
    expect(getBadge("badge-empty-s")).toBeVisible();
    expect(getBadge("badge-number-m")).toBeVisible();
    expect(getBadge("badge-icon-m")).toBeVisible();
  },
};

export const Sizes: Story = {
  args: {
    content: "empty",
    count: 1,
  },
  render: (args) => ({
    components: { Badge, MockChild },
    setup: () => ({ args, rowStyle }),
    template: `
      <div :style="rowStyle">
        <Badge v-bind="args" size="xs"><MockChild /></Badge>
        <Badge v-bind="args" size="s"><MockChild /></Badge>
        <Badge v-bind="args" size="m"><MockChild /></Badge>
        <Badge v-bind="args" size="l"><MockChild /></Badge>
      </div>
    `,
  }),
};

export const CountLimit: Story = {
  args: {
    badgeType: "indicator",
    content: "number",
    size: "m",
  },
  render: (args) => ({
    components: { Badge, MockChild },
    setup: () => ({ args, rowStyle }),
    template: `
      <div :style="rowStyle">
        <Badge v-bind="args" :count="5"><MockChild /></Badge>
        <Badge v-bind="args" :count="99"><MockChild /></Badge>
        <Badge v-bind="args" :count="100"><MockChild /></Badge>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    const labels = canvas.getAllByTestId("badge").map((badge) => badge.textContent);
    expect(labels).toEqual(["5", "99", "99+"]);
  },
};

export const WithPlusSign: Story = {
  args: {
    badgeType: "brand",
    content: "number",
    size: "m",
    count: 5,
    withPlusSign: true,
  },
  render: (args) => ({
    components: { Badge, MockChild },
    setup: () => ({ args, rowStyle }),
    template: `
      <div :style="rowStyle">
        <Badge v-bind="args" />
        <Badge v-bind="args"><MockChild /></Badge>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    for (const badge of canvas.getAllByTestId("badge")) {
      expect(badge).toHaveTextContent("+5");
    }
  },
};

export const Icons: Story = {
  args: {
    badgeType: "brand",
    content: "icon",
    size: "m",
  },
  render: (args) => ({
    components: { Badge, MockChild },
    setup: () => ({ args, rowStyle, icons: ["notification", "home", "user", "search", "heart", "star"] }),
    template: `
      <div :style="rowStyle">
        <Badge v-for="icon in icons" :key="icon" v-bind="args" :icon="icon"><MockChild /></Badge>
      </div>
    `,
  }),
};

export const InvalidIcon: Story = {
  tags: ["!autodocs"],
  args: {
    content: "icon",
    icon: "not-an-icon",
  },
  render: (args) => ({
    components: { Badge },
    setup: () => ({ args }),
    template: `<Badge v-bind="args"><span>Content</span></Badge>`,
  }),
  beforeEach: expectLogWarn('Badge: Invalid icon name "not-an-icon"'),
  play: async ({ canvas }) => {
    expect(canvas.queryByTestId("badge")).not.toBeInTheDocument();
    expect(canvas.getByText("Content")).toBeVisible();
  },
};

export const BadgeVisibility: Story = {
  args: {
    badgeType: "brand",
    content: "number",
    size: "m",
  },
  render: (args) => ({
    components: { Badge, MockChild },
    setup: () => ({ args, count: ref(1) }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 8px">
        <div>
          <Badge v-bind="args" :count="count"><MockChild /></Badge>
        </div>
        <hr />
        <label for="badge-count-input">Badge Count</label>
        <input id="badge-count-input" v-model.number="count" type="number" data-testid="badge-count-input" />
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    const badgeCountInput = canvas.getByTestId("badge-count-input");
    const badge = canvas.getByTestId("badge");
    expect(badge).toBeVisible();
    await userEvent.clear(badgeCountInput);
    await userEvent.type(badgeCountInput, "0");
    await waitFor(() => expect(badge).not.toBeVisible());
    await userEvent.clear(badgeCountInput);
    await userEvent.type(badgeCountInput, "1");
    await waitFor(() => expect(badge).toBeVisible());
  },
};

export const KeyboardInteraction: Story = {
  args: Default.args,
  play: async ({ canvas }) => {
    const badge = canvas.getByTestId("badge");
    await userEvent.tab();
    expect(badge).not.toHaveFocus();
  },
};

export const BadgeType: Story = {
  args: Default.args,
  render: (args) => ({
    components: { Badge, MockChild },
    setup: () => ({ args, badgeTypes: ["brand", "neutral", "indicator"] }),
    template: `
      <div style="display: flex; gap: 24px; align-items: center; font-family: 'Nunito Sans', sans-serif">
        <div v-for="badgeType in badgeTypes" :key="badgeType">
          <h4 style="text-transform: capitalize">{{ badgeType }}</h4>
          <Badge v-bind="args" :badge-type="badgeType"><MockChild /></Badge>
        </div>
      </div>
    `,
  }),
};
