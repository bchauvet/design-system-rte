import { TAG_ERROR_NO_LABEL } from "@design-system-rte/core/components/tag/tag.constants";
import type { TagColor } from "@design-system-rte/core/components/tag/tag.interface";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import { acceptLogError, expectLogWarn } from "../../../../.storybook/testing/testing.utils";
import { RegularIcons, TogglableIcons } from "../../icon/IconMap";
import Tag from "../Tag.vue";

import { tagThemingDecorativeRows, tagThemingStatusColumns } from "./tag-theming.constants";

const RegularIconIds = Object.keys(RegularIcons);
const TogglableIconIds = Object.keys(TogglableIcons);

const colors: TagColor[] = [
  "brand",
  "neutral",
  "neutral-bold",
  "bleu-iceberg",
  "bleu-iceberg-bold",
  "vert-foret",
  "vert-foret-bold",
  "violet",
  "violet-bold",
  "bleu-rte",
  "bleu-rte-bold",
  "bleu-digital",
  "bleu-digital-bold",
  "marine",
  "marine-bold",
  "bleu-petrole",
  "bleu-petrole-bold",
  "bleu-cyan",
  "bleu-cyan-bold",
  "vert",
  "vert-bold",
  "vert-indications",
  "vert-indications-bold",
  "vert-digital",
  "vert-digital-bold",
  "jaune",
  "jaune-bold",
  "jaune-ocre",
  "jaune-ocre-bold",
  "jaune-indications",
  "jaune-indications-bold",
  "saumon",
  "saumon-bold",
  "rose",
  "rose-bold",
  "fuschia",
  "fuschia-bold",
  "rouge-indication",
  "rouge-indication-bold",
  "taupe",
  "taupe-bold",
];

const meta = {
  title: "Composants/Tag/Tag",
  component: Tag,
  tags: ["autodocs"],
  argTypes: {
    tagType: {
      control: "select",
      options: ["status", "decorative"],
    },
    status: {
      control: "select",
      options: ["success", "information", "warning", "alert"],
    },
    color: {
      control: "select",
      options: colors,
    },
    compactSpacing: {
      control: "boolean",
    },
    iconName: {
      control: "select",
      options: [undefined, ...RegularIconIds, ...TogglableIconIds],
      description: "Icon to display on the tag",
    },
  },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    tagType: "status",
    status: "success",
    color: "brand",
    compactSpacing: false,
    label: "Tag Label",
    iconName: undefined,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("Tag Label").previousElementSibling?.tagName).toBe("svg");
  },
};

export const WithoutLabel: Story = {
  args: {
    ...Default.args,
    label: "",
  },
  beforeEach: acceptLogError(TAG_ERROR_NO_LABEL),
  play: async ({ canvasElement }) => {
    expect(canvasElement.querySelector('[data-tag-type="status"]')).not.toBeInTheDocument();
  },
};

export const InvalidIcon: Story = {
  tags: ["!autodocs"],
  args: {
    tagType: "decorative",
    label: "Tag Label",
    iconName: "not-an-icon",
  },
  beforeEach: expectLogWarn('Tag: Invalid icon name "not-an-icon"'),
  play: async ({ canvas }) => {
    expect(canvas.queryByText("Tag Label")).not.toBeInTheDocument();
  },
};

export const Decorative: Story = {
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    label: "Decorative Tag",
  },
};

export const WithIcon: Story = {
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    label: "Decorative Tag with Icon",
    iconName: "check",
  },
};

export const Compact: Story = {
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    compactSpacing: true,
    label: "Compact Tag",
  },
};

export const Theming: Story = {
  args: {
    ...Default.args,
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  render: () => ({
    components: { Tag },
    setup: () => ({ tagThemingDecorativeRows, tagThemingStatusColumns }),
    template: `
      <div class="tag-theming">
        <section class="tag-theming__status" aria-label="Status tags">
          <div v-for="{ key, examples } in tagThemingStatusColumns" :key="key" class="tag-theming__status-column">
            <Tag
              v-for="example in examples"
              :key="example.label"
              tag-type="status"
              :status="example.status"
              :label="example.label"
              :compact-spacing="example.compactSpacing"
            />
          </div>
        </section>
        <section
          v-for="(row, rowIndex) in tagThemingDecorativeRows"
          :key="rowIndex"
          class="tag-theming__decorative"
          :aria-label="'Decorative tags row ' + (rowIndex + 1)"
        >
          <Tag
            v-for="example in row"
            :key="example.label"
            tag-type="decorative"
            :color="example.color"
            :label="example.label"
            :icon-name="example.iconName"
          />
        </section>
      </div>
    `,
  }),
};
