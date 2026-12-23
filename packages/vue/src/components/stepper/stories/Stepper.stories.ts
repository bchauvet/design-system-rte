import type { Step } from "@design-system-rte/core/components/stepper/stepper.interface";
import {
  TESTING_ARROW_DOWN_KEY,
  TESTING_ARROW_LEFT_KEY,
  TESTING_ARROW_RIGHT_KEY,
  TESTING_ARROW_UP_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent } from "storybook/test";
import { computed, ref } from "vue";

import { expectLogWarn, focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Button from "../../button/Button.vue";
import IconButton from "../../iconButton/IconButton.vue";
import Stepper from "../Stepper.vue";

const meta = {
  title: "Composants/Stepper/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  argTypes: {
    steps: { control: "object" },
    orientation: {
      control: { type: "select" },
      options: ["horizontal", "vertical"],
    },
    activeStepId: { control: "text" },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps: Step[] = [
  { id: "1", name: "Étape 1", completionState: "complete" },
  { id: "2", name: "Étape 2", completionState: "incomplete" },
  { id: "3", name: "Étape 3", completionState: "unvisited" },
  { id: "4", name: "Étape 4", completionState: "unvisited" },
  { id: "5", name: "Étape 5", completionState: "unvisited" },
  { id: "6", name: "Étape 6", completionState: "unvisited" },
  { id: "7", name: "Étape 7", completionState: "unvisited" },
];

const renderInContainer =
  (containerStyle: string): Story["render"] =>
  (args) => ({
    components: { Stepper },
    setup: () => ({ args }),
    template: `<div style="${containerStyle}"><Stepper v-bind="args" /></div>`,
  });

export const Default: Story = {
  args: {
    steps: steps.slice(0, 3),
    orientation: "horizontal",
    activeStepId: "2",
  },
  render: renderInContainer("width: 300px"),
  play: async ({ canvas }) => {
    expect(canvas.getByRole("navigation", { name: "Progression" })).toBeVisible();
    expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
};

export const Vertical: Story = {
  args: {
    ...Default.args,
    orientation: "vertical",
  },
  render: renderInContainer("height: 300px"),
};

export const Sizes: Story = {
  args: {
    steps,
    orientation: "horizontal",
    activeStepId: "3",
  },
  render: (args) => ({
    components: { Stepper },
    setup: () => ({ args, widths: [160, 274, 384, 488, 592, 680] }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px">
        <div v-for="(width, index) in widths" :key="width" :style="{ width: width + 'px' }">
          <Stepper
            v-bind="args"
            :steps="args.steps.slice(0, index + 2)"
            :active-step-id="index === 0 ? '2' : args.activeStepId"
          />
        </div>
      </div>
    `,
  }),
};

export const VerticalSizes: Story = {
  args: {
    steps,
    orientation: "vertical",
    activeStepId: "3",
  },
  render: (args) => ({
    components: { Stepper },
    setup: () => ({ args, heights: [144, 240, 336, 424, 512, 584] }),
    template: `
      <div style="display: flex; flex-direction: row; gap: 8px">
        <div v-for="(height, index) in heights" :key="height" :style="{ height: height + 'px' }">
          <Stepper
            v-bind="args"
            :steps="args.steps.slice(0, index + 2)"
            :active-step-id="index === 0 ? '2' : args.activeStepId"
          />
        </div>
      </div>
    `,
  }),
};

export const InvalidStepCount: Story = {
  tags: ["!autodocs"],
  args: {
    steps: steps.slice(0, 1),
    activeStepId: "1",
  },
  beforeEach: expectLogWarn("Stepper component requires between 2 and 7 steps"),
  play: async ({ canvas }) => {
    expect(canvas.queryByRole("navigation")).not.toBeInTheDocument();
  },
};

const renderClickableSteps =
  (width: string): Story["render"] =>
  (args) => ({
    components: { Stepper },
    setup: () => {
      const activeStepId = ref(args.activeStepId);
      const clickableSteps = args.steps.map((step) => ({
        ...step,
        clickableCompleteStep: true,
        onClick: () => {
          activeStepId.value = step.id;
        },
      }));
      return { args, activeStepId, clickableSteps };
    },
    template: `
      <div style="width: ${width}; padding: 16px">
        <Stepper v-bind="args" :steps="clickableSteps" :active-step-id="activeStepId" />
      </div>
      <p>Contenu de l'étape {{ activeStepId }}</p>
    `,
  });

export const NonLinearProgression: Story = {
  args: {
    steps: steps.slice(0, 4),
    orientation: "horizontal",
    activeStepId: "3",
  },
  render: renderClickableSteps("400px"),
  play: async ({ canvas }) => {
    const completeStep = canvas.getByRole("button", { name: /^Étape 1 sur 4, Étape 1\s*, terminée$/ });
    const incompleteStep = canvas.getByRole("button", {
      name: /^Étape 2 sur 4, Étape 2\s*, partiellement complétée$/,
    });
    const unvisitedStep = canvas.getByRole("button", { name: "Étape 3 sur 4, Étape 3" });

    for (const step of [completeStep, incompleteStep, unvisitedStep]) {
      await userEvent.click(step);
      expect(step).toHaveAttribute("aria-current", "step");
    }
    expect(completeStep).not.toHaveAttribute("aria-current");
    expect(completeStep.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  },
};

export const LinearProgression: Story = {
  args: {
    steps: steps.slice(0, 4).map((step) => ({ ...step, completionState: "unvisited" })),
    activeStepId: "1",
  },
  render: (args) => ({
    components: { Button, IconButton, Stepper },
    setup: () => {
      const currentSteps = ref<Step[]>([]);
      const activeIndex = ref(0);
      const activeStepId = computed(() => currentSteps.value[activeIndex.value]?.id ?? null);

      const leaveStep = (completionState: Step["completionState"]) => {
        currentSteps.value[activeIndex.value].completionState = completionState;
        activeIndex.value++;
      };
      const reset = () => {
        currentSteps.value = args.steps.map((step) => ({ ...step }));
        activeIndex.value = 0;
      };
      reset();

      return { activeStepId, currentSteps, leaveStep, reset };
    },
    template: `
      <div style="width: 400px; padding: 16px">
        <Stepper :steps="currentSteps" :active-step-id="activeStepId" />
      </div>
      <p>{{ activeStepId ? "Contenu de l'étape " + activeStepId : "Processus terminé !" }}</p>
      <div style="display: flex; gap: 8px">
        <Button :disabled="!activeStepId" label="Valider" @click="leaveStep('complete')" />
        <Button :disabled="!activeStepId" label="Valider partiellement" @click="leaveStep('incomplete')" />
        <IconButton hierarchy="text" name="reload" aria-label="Recommencer" @click="reset" />
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Valider" }));
    await userEvent.click(canvas.getByRole("button", { name: "Valider partiellement" }));

    expect(canvas.getByRole("button", { name: /^Étape 1 sur 4.*terminée$/ })).toBeInTheDocument();
    expect(canvas.getByRole("button", { name: /^Étape 2 sur 4.*partiellement complétée$/ })).toBeInTheDocument();
    expect(canvas.getByRole("button", { name: "Étape 3 sur 4, Étape 3" })).toHaveAttribute("aria-current", "step");
  },
};

export const KeyboardNavigation: Story = {
  tags: ["!autodocs"],
  args: {
    steps,
    orientation: "horizontal",
    activeStepId: "3",
  },
  render: renderClickableSteps("700px"),
  play: async ({ canvas }) => {
    const allSteps = canvas.getAllByRole("button");

    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(allSteps[2]).toHaveFocus();

    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expect(allSteps[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expect(allSteps[0]).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expect(allSteps[6]).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expect(allSteps[0]).toHaveFocus();

    await userEvent.click(allSteps[0]);
    expect(allSteps[0]).toHaveAttribute("aria-current", "step");
  },
};

export const KeyboardNavigationWithDisabledSteps: Story = {
  tags: ["!autodocs"],
  args: {
    steps: steps
      .slice(0, 3)
      .map((step, index) => ({ ...step, clickableCompleteStep: true, onClick: index === 1 ? undefined : fn() })),
    orientation: "horizontal",
    activeStepId: "1",
  },
  render: renderInContainer("width: 300px; height: 300px"),
  play: async ({ canvas, args }) => {
    const [firstStep, disabledStep, lastStep] = canvas.getAllByRole("button");
    const isVertical = args.orientation === "vertical";
    const nextKey = isVertical ? TESTING_ARROW_DOWN_KEY : TESTING_ARROW_RIGHT_KEY;
    const previousKey = isVertical ? TESTING_ARROW_UP_KEY : TESTING_ARROW_LEFT_KEY;

    expect(disabledStep).toBeDisabled();
    await focusElementBeforeComponent();
    await userEvent.tab();
    expect(firstStep).toHaveFocus();

    await userEvent.keyboard(nextKey);
    expect(lastStep).toHaveFocus();
    await userEvent.keyboard(previousKey);
    expect(firstStep).toHaveFocus();
    await userEvent.keyboard(previousKey);
    expect(lastStep).toHaveFocus();
    await userEvent.keyboard(nextKey);
    expect(firstStep).toHaveFocus();

    await userEvent.click(firstStep);
    expect(args.steps[0].onClick).not.toHaveBeenCalled();
    await userEvent.click(lastStep);
    expect(args.steps[2].onClick).toHaveBeenCalledTimes(1);
  },
};

export const VerticalKeyboardNavigationWithDisabledSteps: Story = {
  tags: ["!autodocs"],
  args: {
    ...KeyboardNavigationWithDisabledSteps.args,
    orientation: "vertical",
  },
  render: KeyboardNavigationWithDisabledSteps.render,
  play: KeyboardNavigationWithDisabledSteps.play,
};
