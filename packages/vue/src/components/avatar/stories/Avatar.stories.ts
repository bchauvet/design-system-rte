import type { AvatarSize } from "@design-system-rte/core/components/avatar/avatar.interface";
import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";

import { expectLogWarn, focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Avatar from "../Avatar.vue";

import logo from "./company.png";
import img from "./user.png";

const sizeOptions: AvatarSize[] = [120, 96, 72, 64, 56, 48, 40, 36, 32, 28, 24];

const meta = {
  title: "Composants/Avatar/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    decorativeColor: {
      control: "select",
      options: [
        "neutral",
        "bleu-iceberg",
        "vert-foret",
        "violet",
        "bleu-rte",
        "bleu-digital",
        "marine",
        "bleu-petrole",
        "bleu-cyan",
        "vert",
        "vert-indications",
        "vert-digital",
        "jaune",
        "jaune-ocre",
        "jaune-indications",
        "saumon",
        "rose-digital",
        "fuschia",
        "rouge-indication",
        "taupe",
      ],
    },
    colorType: {
      control: "select",
      options: ["neutral", "brand", "decorative"],
    },
    type: {
      control: "select",
      options: ["user", "entity"],
    },
    layout: {
      control: "select",
      options: ["image", "icon", "initials"],
    },
    status: {
      control: "select",
      options: ["available", "away", "busy", "offline", "unknown"],
    },
    size: {
      control: "select",
      options: sizeOptions,
    },
    initials: {
      control: "text",
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

const rowStyle = "display: flex; gap: 8px; flex-wrap: wrap; align-items: center";

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { Avatar },
    setup: () => ({ args, sizeOptions, img, logo }),
    template,
  });

const renderAllSizes = (...layouts: string[]) =>
  renderTemplate(`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <div v-for="layout in ${JSON.stringify(layouts).replace(/"/g, "'")}" :key="layout" style="${rowStyle}">
        <Avatar
          v-for="size in sizeOptions"
          :key="size"
          v-bind="args"
          :size="size"
          :layout="layout"
          initials="MB"
        />
      </div>
    </div>
  `);

export const Default: Story = {
  args: {
    imgSrc: img,
    alt: "Avatar of Jane Doe",
    size: 64,
    colorType: "neutral",
    type: "user",
    layout: "image",
    status: "available",
  },
  play: async ({ canvas, canvasElement }) => {
    const image = canvas.getByAltText("Avatar of Jane Doe");
    expect(image).toBeVisible();
    expect(canvasElement.querySelector("button")).not.toBeInTheDocument();
  },
};

export const Icon: Story = {
  args: {
    ...Default.args,
    layout: "icon",
  },
  render: renderTemplate(`
    <div style="${rowStyle}">
      <Avatar v-bind="args" type="user" />
      <Avatar v-bind="args" type="entity" />
    </div>
  `),
};

export const Initials: Story = {
  args: {
    ...Default.args,
    layout: "initials",
    initials: "MB",
  },
};

export const InvalidInitials: Story = {
  tags: ["!autodocs"],
  args: {
    layout: "initials",
    initials: "ABC",
  },
  render: renderTemplate(`<Avatar v-bind="args" data-testid="avatar" />`),
  beforeEach: expectLogWarn("Avatar with 'initials' layout"),
  play: async ({ canvas }) => {
    expect(canvas.queryByTestId("avatar")).not.toBeInTheDocument();
  },
};

export const Sizes: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="${rowStyle}">
      <Avatar v-for="size in sizeOptions" :key="size" v-bind="args" :size="size" />
    </div>
  `),
};

export const Entity: Story = {
  args: {
    ...Default.args,
    type: "entity",
    imgSrc: logo,
  },
};

export const User: Story = {
  args: {
    ...Initials.args,
    type: "user",
  },
};

export const Neutral: Story = {
  args: {
    ...Initials.args,
    colorType: "neutral",
  },
};

export const Brand: Story = {
  args: {
    ...Initials.args,
    colorType: "brand",
  },
};

export const Decorative: Story = {
  args: {
    ...Initials.args,
    colorType: "decorative",
    decorativeColor: "violet",
  },
};

export const UserNeutral: Story = {
  args: {
    ...Default.args,
    type: "user",
    colorType: "neutral",
  },
  render: renderAllSizes("image", "icon", "initials"),
};

export const UserBrand: Story = {
  args: {
    ...UserNeutral.args,
    colorType: "brand",
  },
  render: renderAllSizes("icon", "initials"),
};

export const UserDecorative: Story = {
  args: {
    ...UserNeutral.args,
    colorType: "decorative",
    decorativeColor: "violet",
  },
  render: renderAllSizes("icon", "initials"),
};

export const EntityNeutral: Story = {
  args: {
    ...Default.args,
    type: "entity",
    imgSrc: logo,
    alt: "Company Logo",
  },
  render: renderAllSizes("image", "icon", "initials"),
};

export const EntityBrand: Story = {
  args: {
    ...EntityNeutral.args,
    colorType: "brand",
  },
  render: renderAllSizes("icon", "initials"),
};

export const EntityDecorative: Story = {
  args: {
    ...EntityNeutral.args,
    colorType: "decorative",
    decorativeColor: "violet",
  },
  render: renderAllSizes("icon", "initials"),
};

export const Status: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div style="display: flex; flex-direction: row; gap: 16px">
      <Avatar v-bind="args" status="available" />
      <Avatar v-bind="args" layout="icon" status="busy" />
      <Avatar v-bind="args" layout="initials" initials="MB" status="away" />
      <Avatar v-bind="args" :img-src="logo" type="entity" status="offline" />
      <Avatar v-bind="args" layout="icon" type="entity" status="unknown" />
    </div>
  `),
};

export const Interactive: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    size: 120,
    onClick: fn(),
  },
  render: renderTemplate(`<Avatar v-bind="args" aria-label="Profile of Jane Doe" />`),
  play: async ({ canvas, args }) => {
    const avatar = canvas.getByRole("button", { name: "Profile of Jane Doe" });

    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(avatar).toHaveFocus();

    await userEvent.keyboard(TESTING_SPACE_KEY);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.click(avatar);
    expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};
