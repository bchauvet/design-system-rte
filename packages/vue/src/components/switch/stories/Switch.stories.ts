import { SWITCH_MISSING_ACCESSIBLE_NAME_ERROR } from "@design-system-rte/core/components/switch/switch.constants";
import { ENTER_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ref } from "vue";

import { acceptLogError, focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Switch from "../Switch.vue";

const meta = {
  title: "Composants/Switch/Switch",
  component: Switch,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Label for the switch",
    },
    appearance: {
      control: "select",
      options: ["brand", "neutral"],
      description: "Appearance of the switch",
    },
    showIcon: {
      control: "boolean",
      description: "Whether to show the icon",
    },
    disabled: {
      control: "boolean",
      description: "Whether the switch is disabled",
    },
    readOnly: {
      control: "boolean",
      description: "Whether the switch is read-only",
    },
    checked: {
      control: "boolean",
      description: "Checked state (controlled)",
    },
    defaultChecked: {
      control: "boolean",
      description: "Default checked state (uncontrolled)",
    },
  },
  args: { "onUpdate:checked": fn() },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { Switch },
    setup: () => ({ args, checked: ref(false) }),
    template,
  });

export const Default: Story = {
  args: {
    label: "Label",
    disabled: false,
    readOnly: false,
    appearance: "brand",
    showIcon: true,
  },
  render: renderTemplate(`<Switch v-bind="args" v-model:checked="checked" />`),
  play: async ({ canvas }) => {
    const switchElement = canvas.getByRole("switch", { name: "Label" });
    await focusElementBeforeComponent();

    await userEvent.tab();
    expect(switchElement).toHaveFocus();

    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).toBeChecked();

    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).not.toBeChecked();

    await userEvent.keyboard(ENTER_KEY);
    expect(switchElement).not.toBeChecked();
    switchElement.blur();
  },
};

export const Appearances: Story = {
  render: renderTemplate(`
    <div style="display: flex; gap: 16px">
      <Switch label="Brand Switch" appearance="brand" />
      <Switch label="Neutral Switch" appearance="neutral" />
    </div>
  `),
};

export const IconVisibility: Story = {
  render: renderTemplate(`
    <div style="display: flex; gap: 16px">
      <Switch label="Avec label et icône" show-icon />
      <Switch label="Sans icône" :show-icon="false" />
    </div>
  `),
};

export const Uncontrolled: Story = {
  args: {
    label: "Uncontrolled Switch",
    defaultChecked: true,
  },
  play: async ({ canvas, canvasElement, args }) => {
    const switchElement = canvas.getByRole("switch");
    expect(switchElement).toBeChecked();

    // The visible thumb is next to the native input.
    canvasElement.querySelector<HTMLElement>("input + [data-checked]")!.click();
    expect(args["onUpdate:checked"]).toHaveBeenCalledWith(false);
  },
};

export const AccessibleName: Story = {
  tags: ["!autodocs"],
  render: renderTemplate(`<Switch aria-label="Accessible switch" class="custom-class" name="field" />`),
  play: async ({ canvas, canvasElement }) => {
    const switchElement = canvas.getByRole("switch", { name: "Accessible switch" });
    expect(switchElement).toHaveAttribute("name", "field");
    expect(canvasElement.querySelector(".custom-class")).toContainElement(switchElement);
  },
};

export const WithoutAccessibleName: Story = {
  tags: ["!autodocs"],
  beforeEach: acceptLogError(SWITCH_MISSING_ACCESSIBLE_NAME_ERROR),
  play: async ({ canvas }) => {
    expect(canvas.queryByRole("switch")).not.toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled Switch",
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    label: "Read-Only Switch",
    readOnly: true,
  },
  play: async ({ canvas, args }) => {
    const switchElement = canvas.getByRole("switch");

    expect(switchElement).toHaveAttribute("aria-readonly", "true");
    expect(switchElement).not.toBeDisabled();

    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(switchElement).toHaveFocus();

    await userEvent.keyboard(SPACE_KEY);
    expect(switchElement).not.toBeChecked();

    await userEvent.click(switchElement);
    expect(switchElement).not.toBeChecked();
    expect(args["onUpdate:checked"]).not.toHaveBeenCalled();
    switchElement.blur();
  },
};
