import {
  CARD_DISABLED_WITHOUT_CLICKABLE_WARNING,
  CARD_MISSING_ACCESSIBLE_NAME_ERROR,
} from "@design-system-rte/core/components/card/card.constants";
import {
  cardStoryArgTypes,
  cardTypeExamples,
  clickableStoryArgs,
  defaultStoryArgs,
  disabledStoryArgs,
  widthExamples,
} from "@design-system-rte/core/components/card/card.stories.shared";
import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor } from "storybook/test";

import { acceptLogError, expectLogWarn } from "../../../../.storybook/testing/testing.utils";
import Button from "../../button/Button.vue";
import Card from "../Card.vue";

const meta = {
  title: "Composants/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: cardStoryArgTypes,
  args: { onClick: fn() },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const titleStyle = "margin: 0 0 12px 0; font-size: 20px; font-weight: 600";
const textStyle = "margin: 0 0 16px 0; color: #666; line-height: 1.5";
const columnStyle = "display: flex; flex-direction: column; gap: 16px";

const renderTemplate =
  (template: string): Story["render"] =>
  (args) => ({
    components: { Card, Button },
    setup: () => ({ args, cardTypeExamples, widthExamples, titleStyle, textStyle }),
    template,
  });

export const Default: Story = {
  args: {
    ...defaultStoryArgs,
    onClick: undefined,
  },
  render: renderTemplate(`
    <Card v-bind="args" data-testid="card">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Card Title</h2>
        <p :style="textStyle">
          This is a sample card with some content. You can add any content you want here, including text, images,
          buttons, or other components.
        </p>
      </div>
    </Card>
  `),
  play: async ({ canvas }) => {
    const card = canvas.getByTestId("card");
    expect(card).toHaveAttribute("data-clickable", "false");
    expect(card).not.toHaveAttribute("role");
    expect(card).not.toHaveAttribute("aria-disabled");
  },
};

export const Widths: Story = {
  args: defaultStoryArgs,
  render: renderTemplate(`
    <div style="${columnStyle}">
      <Card v-for="{ label, width } in widthExamples" :key="width" v-bind="args" :width="width">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600">{{ label }}</h3>
          <p style="margin: 0; color: #666; font-size: 14px">{{ width }}</p>
        </div>
      </Card>
    </div>
  `),
};

export const CardTypes: Story = {
  args: defaultStoryArgs,
  render: renderTemplate(`
    <div style="${columnStyle}">
      <Card v-for="example in cardTypeExamples" :key="example.cardType" v-bind="args" :card-type="example.cardType">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600">{{ example.title }}</h3>
          <p style="margin: 0; color: #666; line-height: 1.5">{{ example.description }}</p>
        </div>
      </Card>
    </div>
  `),
};

export const OnNeutralBackground: Story = {
  render: renderTemplate(`
    <div style="background: var(--background-neutral-regular-default); padding: 16px; ${columnStyle}">
      <template v-for="{ cardType, title } in cardTypeExamples" :key="cardType">
        <Card :card-type="cardType"><div style="padding: 16px">{{ title }} (static)</div></Card>
        <Card :card-type="cardType" @click="args.onClick">
          <div style="padding: 16px">{{ title }} (clickable)</div>
        </Card>
      </template>
    </div>
  `),
};

export const Clickable: Story = {
  tags: ["!autodocs"],
  args: defaultStoryArgs,
  render: renderTemplate(`
    <Card v-bind="args">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Clickable Card</h2>
        <p :style="textStyle">This card is clickable. Click anywhere on the card to trigger an action.</p>
        <p style="margin: 0; color: #999; font-size: 14px">Check the Actions panel to see the click event.</p>
      </div>
    </Card>
  `),
  play: async ({ canvas, args }) => {
    const card = canvas.getByRole("button");
    expect(card).toHaveAttribute("data-clickable", "true");

    await userEvent.click(canvas.getByText("Clickable Card"));
    expect(args.onClick).toHaveBeenCalledTimes(1);

    card.focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(args.onClick).toHaveBeenCalledTimes(3);
    card.blur();
  },
};

export const ClickableWithoutAccessibleName: Story = {
  tags: ["!autodocs"],
  args: clickableStoryArgs,
  beforeEach: acceptLogError(`[Card] ${CARD_MISSING_ACCESSIBLE_NAME_ERROR}`),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector("[data-clickable='true']")).not.toBeInTheDocument());
  },
};

export const ClickableWithAriaLabel: Story = {
  tags: ["!autodocs"],
  args: defaultStoryArgs,
  render: renderTemplate(`<Card v-bind="args" height="80px" aria-label="Accessible card" />`),
  play: async ({ canvas }) => {
    expect(canvas.getByRole("button", { name: "Accessible card" })).toBeVisible();
  },
};

export const Disabled: Story = {
  args: disabledStoryArgs,
  render: renderTemplate(`
    <div style="${columnStyle}">
      <Card v-bind="args" card-type="default">
        <div style="padding: 16px">
          <h2 :style="titleStyle">Disabled Default Card</h2>
          <p style="margin: 0; color: #666; line-height: 1.5">This card is disabled and cannot be clicked.</p>
        </div>
      </Card>
      <Card v-bind="args" card-type="outlined">
        <div style="padding: 16px">
          <h2 :style="titleStyle">Disabled Outlined Card</h2>
          <p style="margin: 0; color: #666; line-height: 1.5">This outlined card is also disabled.</p>
        </div>
      </Card>
    </div>
  `),
  play: async ({ canvas, args }) => {
    const cards = canvas.getAllByRole("button");
    expect(cards).toHaveLength(2);
    for (const card of cards) {
      expect(card).toHaveAttribute("data-disabled", "true");
      expect(card).toHaveAttribute("aria-disabled", "true");
      expect(card).toHaveAttribute("tabindex", "-1");
      card.click();
    }
    expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const DisabledWithoutClickable: Story = {
  tags: ["!autodocs"],
  args: { ...defaultStoryArgs, disabled: true, onClick: undefined },
  beforeEach: expectLogWarn(`[Card] ${CARD_DISABLED_WITHOUT_CLICKABLE_WARNING}`),
  render: renderTemplate(`<Card v-bind="args" data-testid="card"><div>Disabled non-clickable Card</div></Card>`),
  play: async ({ canvas }) => {
    const card = canvas.getByTestId("card");
    expect(card).toHaveAttribute("data-clickable", "false");
    expect(card).toHaveAttribute("data-disabled", "false");
  },
};

export const WithButtons: Story = {
  args: { ...defaultStoryArgs, onClick: undefined },
  render: renderTemplate(`
    <div style="${columnStyle}">
      <Card v-bind="args">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600">Primary Button</h3>
          <p :style="textStyle">Card with primary button variant</p>
          <Button hierarchy="primary" label="Primary Action" />
        </div>
      </Card>
      <Card v-bind="args">
        <div style="padding: 16px">
          <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600">Multiple Buttons</h3>
          <p :style="textStyle">Card with multiple button actions</p>
          <div style="display: flex; gap: 8px">
            <Button hierarchy="primary" label="Save" />
            <Button appearance="neutral" hierarchy="transparent" label="Cancel" />
          </div>
        </div>
      </Card>
    </div>
  `),
};

export const ClickableWithContent: Story = {
  args: defaultStoryArgs,
  render: renderTemplate(`
    <Card v-bind="args">
      <div style="padding: 16px">
        <h2 :style="titleStyle">Clickable Card with Button</h2>
        <p :style="textStyle">
          This card is clickable. The button inside stops the propagation of its click, so it does not trigger the
          card. Keys pressed in the field or on the button do not trigger the card either.
        </p>
        <input aria-label="Field" />
        <Button hierarchy="primary" label="Action Button" @click.stop />
      </div>
    </Card>
  `),
  play: async ({ canvas, args }) => {
    const field = canvas.getByRole("textbox", { name: "Field" });
    field.focus();
    await userEvent.keyboard("a b{Enter}");
    expect(field).toHaveValue("a b");

    canvas.getByRole("button", { name: "Action Button" }).focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(args.onClick).not.toHaveBeenCalled();
  },
};
