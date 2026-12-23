import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ref } from "vue";

import Pagination from "../Pagination.vue";

const meta = {
  title: "Composants/Pagination/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  argTypes: {
    activePage: {
      control: "number",
      description: "Current active page (1-based)",
    },
    totalPages: {
      control: "number",
      description: "Total number of pages",
    },
    appearance: {
      control: "select",
      options: ["brand", "neutral"],
    },
    hasGoToFirst: {
      control: "boolean",
    },
    hasGoToPrev: {
      control: "boolean",
    },
    hasGoToNext: {
      control: "boolean",
    },
    hasGoToLast: {
      control: "boolean",
    },
    ariaLabel: {
      control: "text",
    },
  },
  args: { "onUpdate:activePage": fn() },
  render: (args) => ({
    components: { Pagination },
    setup: () => ({ args, activePage: ref(args.activePage) }),
    template: `<Pagination v-bind="args" v-model:active-page="activePage" />`,
  }),
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    activePage: 1,
    totalPages: 10,
    appearance: "neutral",
    hasGoToFirst: true,
    hasGoToPrev: true,
    hasGoToNext: true,
    hasGoToLast: true,
  },
};

export const Brand: Story = {
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10,
  },
};

export const Neutral: Story = {
  args: {
    ...Default.args,
    appearance: "neutral",
    activePage: 5,
    totalPages: 10,
  },
};

export const StartPosition: Story = {
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10,
  },
};

export const MidPosition: Story = {
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 5,
    totalPages: 10,
  },
};

export const EndPosition: Story = {
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 10,
    totalPages: 10,
  },
};

export const WithoutEllipsis: Story = {
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 4,
    totalPages: 7,
  },
  play: async ({ canvas }) => {
    expect(canvas.getAllByRole("button", { name: /^Page \d+$/ })).toHaveLength(7);
    expect(canvas.queryByText("...")).not.toBeInTheDocument();
  },
};

export const HiddenEndControls: Story = {
  args: {
    ...Default.args,
    activePage: 3,
    totalPages: 10,
    hasGoToFirst: false,
    hasGoToPrev: false,
    hasGoToNext: false,
    hasGoToLast: false,
  },
};

export const SinglePage: Story = {
  args: {
    ...Default.args,
    activePage: 1,
    totalPages: 1,
  },
  play: async ({ canvas }) => {
    expect(canvas.queryByTestId("pagination")).not.toBeInTheDocument();
  },
};

export const Interactions: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10,
  },
  play: async ({ canvas, args }) => {
    const onPageChange = args["onUpdate:activePage"];
    const nav = within(canvas.getByRole("navigation", { name: "Pagination" }));

    expect(nav.getByTestId("pagination-page-1")).toHaveAttribute("aria-current", "page");

    expect(nav.getByLabelText("Première page")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page précédente")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page suivante")).not.toHaveAttribute("aria-disabled");
    expect(nav.getByLabelText("Dernière page")).not.toHaveAttribute("aria-disabled");

    await userEvent.click(nav.getByLabelText("Page précédente"));
    expect(onPageChange).not.toHaveBeenCalled();

    await userEvent.click(nav.getByTestId("pagination-page-3"));
    expect(onPageChange).toHaveBeenLastCalledWith(3);

    await userEvent.click(nav.getByLabelText("Page suivante"));
    expect(onPageChange).toHaveBeenLastCalledWith(4);
    expect(nav.getByTestId("pagination-page-4")).toHaveAttribute("aria-current", "page");

    await userEvent.click(nav.getByLabelText("Dernière page"));
    expect(onPageChange).toHaveBeenLastCalledWith(10);
    expect(nav.getByLabelText("Dernière page")).toHaveFocus();
    expect(nav.getByLabelText("Dernière page")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page suivante")).toHaveAttribute("aria-disabled", "true");

    nav.getByLabelText("Première page").focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(onPageChange).toHaveBeenLastCalledWith(1);
  },
};

export const KeyboardNavigation: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "neutral",
    activePage: 5,
    totalPages: 10,
  },
  play: async ({ canvas, args }) => {
    expect(canvas.getByLabelText("Page 5")).toHaveAttribute("aria-current", "page");

    canvas.getByLabelText("Première page").focus();
    for (const label of ["Page précédente", "Page 1", "Page 4", "Page 5", "Page 6"]) {
      await userEvent.tab();
      expect(canvas.getByLabelText(label)).toHaveFocus();
    }

    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(args["onUpdate:activePage"]).toHaveBeenLastCalledWith(6);
  },
};
