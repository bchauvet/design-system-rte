import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/IconMap";
import Button from "../Button.vue";

import ButtonVariantGrid from "./ButtonVariantGrid.vue";

const iconIds = [...Object.keys(RegularIconsList), ...Object.keys(TogglableIconsList)].sort((a, b) =>
  a.localeCompare(b),
);

const rowStyle = { display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" };
const inverseSurfaceStyle = {
  ...rowStyle,
  background: "var(--background-inverse)",
  padding: "16px",
  borderRadius: "8px",
};

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { Button },
    setup: () => ({ args, rowStyle, inverseSurfaceStyle }),
    template,
  });

const meta = {
  title: "Composants/Button/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    appearance: {
      control: "select",
      options: ["brand", "neutral"],
    },
    hierarchy: {
      control: "select",
      options: ["primary", "secondary", "text", "transparent"],
    },
    isCritical: {
      control: "boolean",
    },
    isReversed: {
      control: "boolean",
    },
    size: {
      control: "select",
      options: ["s", "m", "l"],
    },
    iconPosition: {
      control: "select",
      options: ["left", "right"],
    },
    disabled: {
      control: "boolean",
    },
    badgeContent: {
      control: "select",
      options: ["number", "icon", "empty"],
      description: "Type de contenu du badge",
    },
    badgeIcon: {
      control: "select",
      options: iconIds,
      description: "Nom de l’icône à afficher sur le badge",
    },
    badgeCount: {
      control: "number",
      description: "Nombre à afficher dans le badge",
    },
    badgeType: {
      control: "select",
      options: ["brand", "neutral", "indicator"],
      description: "Type de badge",
    },
    icon: {
      control: "select",
      options: iconIds,
      description: "Nom de l’icône à afficher sur le bouton",
    },
    iconAppearance: {
      control: "select",
      options: ["filled", "outlined"],
      description: "Apparence de l’icône du bouton",
    },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const mockFn = fn();

export const Default: Story = {
  args: {
    appearance: "brand",
    hierarchy: "primary",
    label: "Button",
    onClick: mockFn,
  },
  play: async ({ canvas }) => {
    mockFn.mockClear();
    const button = canvas.getByRole("button", { name: "Button" });
    await userEvent.click(button);
    expect(mockFn).toHaveBeenCalledTimes(1);
    button.blur();
  },
};

export const Sizing: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div :style="rowStyle">
      <Button v-bind="args" size="s" label="Small" data-testid="small-button" />
      <Button v-bind="args" label="Medium" data-testid="medium-button" />
      <Button v-bind="args" size="l" label="Large" data-testid="large-button" />
    </div>
  `),
  play: async ({ canvas }) => {
    expect(canvas.getByTestId("small-button").clientHeight).toBe(24);
    expect(canvas.getByTestId("medium-button").clientHeight).toBe(32);
    expect(canvas.getByTestId("large-button").clientHeight).toBe(40);
  },
};

export const WithIcon: Story = {
  args: {
    ...Default.args,
    icon: "add-circle",
    label: "Button with Icon",
  },
  render: renderTemplate(`
    <div :style="rowStyle">
      <Button v-bind="args" icon-position="left" icon-appearance="filled" />
      <Button v-bind="args" icon-position="right" icon-appearance="outlined" />
    </div>
  `),
  play: async ({ canvas }) => {
    const [leftIconButton, rightIconButton] = canvas.getAllByRole("button", { name: "Button with Icon" });
    expect(leftIconButton.firstElementChild?.tagName).toBe("svg");
    expect(rightIconButton.lastElementChild?.tagName).toBe("svg");
  },
};

export const FigmaVariantGrid: Story = {
  args: {
    label: "Button",
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  render: () => ({
    components: { ButtonVariantGrid },
    template: `<ButtonVariantGrid />`,
  }),
};

export const BrandHierarchies: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="brand" hierarchy="primary" label="Primary" />
      <Button v-bind="args" appearance="brand" hierarchy="secondary" label="Secondary" />
      <Button v-bind="args" appearance="brand" hierarchy="text" label="Text" />
      <Button v-bind="args" appearance="brand" hierarchy="transparent" label="Transparent" />
    </div>
  `),
};

export const NeutralHierarchies: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="neutral" hierarchy="primary" label="Neutral primary" />
      <Button v-bind="args" appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
      <Button v-bind="args" appearance="neutral" hierarchy="text" label="Neutral text" />
      <Button v-bind="args" appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
    </div>
  `),
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
  render: renderTemplate(`
    <div style="display: flex; flex-direction: column; gap: 16px">
      <div :style="rowStyle">
        <Button v-bind="args" appearance="brand" hierarchy="primary" label="Primary" />
        <Button v-bind="args" appearance="brand" hierarchy="secondary" label="Secondary" />
        <Button v-bind="args" appearance="brand" hierarchy="text" label="Text" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" label="Transparent" />
        <Button v-bind="args" appearance="brand" hierarchy="primary" is-critical label="Critical" />
      </div>
      <div :style="rowStyle">
        <Button v-bind="args" appearance="neutral" hierarchy="primary" label="Neutral primary" />
        <Button v-bind="args" appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
        <Button v-bind="args" appearance="neutral" hierarchy="text" label="Neutral text" />
        <Button v-bind="args" appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
      </div>
      <div :style="inverseSurfaceStyle">
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed" />
        <Button v-bind="args" appearance="neutral" hierarchy="primary" is-reversed label="Neutral reversed" />
      </div>
    </div>
  `),
  play: async ({ canvas }) => {
    mockFn.mockClear();
    const buttons = canvas.getAllByRole("button");

    for (const button of buttons) {
      expect(button).toBeDisabled();
    }

    await userEvent.click(buttons[0]);
    expect(mockFn).not.toHaveBeenCalled();
  },
};

export const CriticalAndReversed: Story = {
  args: {
    ...Default.args,
  },
  render: renderTemplate(`
    <div :style="rowStyle">
      <Button v-bind="args" appearance="brand" hierarchy="primary" is-critical label="Critical" />
      <div :style="inverseSurfaceStyle">
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed S" size="s" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed M" />
        <Button v-bind="args" appearance="brand" hierarchy="transparent" is-reversed label="Reversed L" size="l" />
        <Button v-bind="args" appearance="neutral" hierarchy="primary" is-reversed label="Neutral reversed" />
      </div>
    </div>
  `),
};

export const WithBadge: Story = {
  args: {
    ...Default.args,
    label: "Button with Badge",
    badgeContent: "number",
    badgeCount: 5,
    badgeType: "indicator",
  },
  render: renderTemplate(`<Button v-bind="args" class="custom-class" data-testid="button" />`),
  play: async ({ canvas }) => {
    mockFn.mockClear();
    const button = canvas.getByTestId("button");

    expect(canvas.getByTestId("badge")).toHaveTextContent("5");
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveClass("custom-class");
    await userEvent.click(button);
    expect(mockFn).toHaveBeenCalledTimes(1);
    button.blur();
  },
};

export const IconAppearanceWithBadge: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    icon: "add-circle",
    iconPosition: "left",
  },
  render: renderTemplate(`
    <div style="display: flex; flex-direction: column; gap: 24px; padding: 8px">
      <div v-for="appearance in ['filled', 'outlined']" :key="appearance" style="display: flex; gap: 24px">
        <Button v-bind="args" :icon-appearance="appearance" :label="appearance" :data-testid="appearance" />
        <Button
          v-bind="args"
          :icon-appearance="appearance"
          :label="appearance + ' + badge'"
          :data-testid="appearance + '-badge'"
          badge-content="number"
          :badge-count="3"
          badge-type="indicator"
        />
      </div>
    </div>
  `),
  play: async ({ canvas, step }) => {
    const getIcon = (testId: string) => canvas.getByTestId(testId).querySelector("svg")?.innerHTML;

    for (const appearance of ["filled", "outlined"]) {
      await step(`${appearance} icon is the same with and without badge`, async () => {
        await waitFor(() => expect(getIcon(appearance)).toBeTruthy());
        expect(getIcon(`${appearance}-badge`)).toBe(getIcon(appearance));
      });
    }
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  play: async ({ canvas }) => {
    mockFn.mockClear();
    await focusElementBeforeComponent();
    const button = canvas.getByRole("button", { name: "Button" });
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(mockFn).toHaveBeenCalledTimes(2);
    button.blur();
  },
};
