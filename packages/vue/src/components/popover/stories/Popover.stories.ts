import {
  TESTING_ENTER_KEY,
  TESTING_ESCAPE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import {
  acceptLogError,
  expectConsoleErrorDuring,
  focusElementBeforeComponent,
} from "../../../../.storybook/testing/testing.utils";
import Popover from "../Popover.vue";

const meta = {
  title: "Composants/Popover",
  component: Popover,
  tags: ["autodocs"],
  argTypes: {
    position: {
      control: "select",
      options: ["auto", "top", "bottom", "left", "right"],
      description: "Position of the popover relative to trigger",
    },
    alignment: {
      control: "select",
      options: ["start", "center", "end"],
      description: "Alignment of the popover",
    },
    arrow: {
      control: "boolean",
      description: "Whether to show the arrow",
    },
    title: {
      control: "text",
      description: "Title of the popover",
    },
    content: {
      control: "text",
      description: "Content of the popover",
    },
    primaryButtonLabel: {
      control: "text",
      description: "Label for the primary button",
    },
    secondaryButtonLabel: {
      control: "text",
      description: "Label for the secondary button",
    },
    triggerStyles: { table: { disable: true } },
  },
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderWithTrigger =
  (triggerLabel: string): Story["render"] =>
  (args) => ({
    components: { Popover },
    setup: () => ({ args, triggerLabel }),
    template: `<Popover v-bind="args"><button>{{ triggerLabel }}</button></Popover>`,
  });

export const Default: Story = {
  args: {
    position: "auto",
    arrow: true,
    title: "Popover Title",
    content: "Informations complémentaires.",
    primaryButtonLabel: "Fermer",
  },
  render: renderWithTrigger("Afficher les informations"),
};

const confirmArgs = {
  position: "bottom",
  alignment: "start",
  arrow: true,
  title: "Confirm Action",
  content: "Are you sure you want to proceed with this action? This cannot be undone.",
  primaryButtonLabel: "Confirm",
  secondaryButtonLabel: "Cancel",
} satisfies Story["args"];

export const WithTwoButtons: Story = {
  args: confirmArgs,
  render: renderWithTrigger("Open Confirmation"),
};

export const Positions: Story = {
  args: {
    arrow: true,
    alignment: "center",
    title: "Popover position",
    content: "This popover demonstrates a position.",
    primaryButtonLabel: "Close",
  },
  render: (args) => ({
    components: { Popover },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; gap: 16px">
        <Popover v-bind="args" position="top"><button>Top</button></Popover>
        <Popover v-bind="args" position="bottom"><button>Bottom</button></Popover>
        <Popover v-bind="args" position="right"><button>Right</button></Popover>
        <Popover v-bind="args" position="left"><button>Left</button></Popover>
      </div>
    `,
  }),
};

export const Alignments: Story = {
  args: {
    position: "bottom",
    arrow: true,
    title: "Popover alignment",
    content: "This popover demonstrates an alignment.",
    primaryButtonLabel: "Close",
  },
  render: (args) => ({
    components: { Popover },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; gap: 16px">
        <Popover v-bind="args" alignment="start"><button>Start</button></Popover>
        <Popover v-bind="args" alignment="center"><button>Center</button></Popover>
        <Popover v-bind="args" alignment="end"><button>End</button></Popover>
      </div>
    `,
  }),
};

export const Actions: Story = {
  args: confirmArgs,
  render: (args) => ({
    components: { Popover },
    setup: () => ({ args, message: ref("Aucune action sélectionnée.") }),
    template: `
      <div>
        <Popover
          v-bind="args"
          @click-primary-button="message = 'Action confirmée.'"
          @click-secondary-button="message = 'Action annulée.'"
        >
          <button>Open Confirmation</button>
        </Popover>
        <p>{{ message }}</p>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Open Confirmation" });
    await userEvent.click(trigger);
    const popover = await within(document.body).findByRole("dialog", { name: "Confirm Action" });
    await userEvent.click(within(popover).getByRole("button", { name: "Confirm" }));
    await expect(canvas.getByText("Action confirmée.")).toBeInTheDocument();
    await waitFor(() => expect(popover).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const WithoutTitle: Story = {
  args: {
    position: "top",
    alignment: "center",
    arrow: true,
    ariaLabel: "Informations complémentaires",
    content: "This popover has no title, just content and a close button.",
    primaryButtonLabel: "Got it",
  },
  render: renderWithTrigger("Show Info"),
};

export const WithoutArrow: Story = {
  args: {
    position: "right",
    alignment: "start",
    arrow: false,
    title: "No Arrow",
    content: "This popover is displayed without an arrow pointer.",
    primaryButtonLabel: "Close",
  },
  render: renderWithTrigger("Open Without Arrow"),
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: {
    position: "auto",
    arrow: true,
    title: "Popover Title",
    content:
      "Le Popover est un composant de type superposition (overlay), qui apparaît au clic, au focus ou au survol d'un élément déclencheur (trigger). Il est utilisé pour afficher un contenu contextuel enrichi : aide, options, actions complémentaires…",
    primaryButtonLabel: "Close",
    secondaryButtonLabel: "Cancel",
  },
  render: renderWithTrigger("Open Popover"),
  play: async ({ canvasElement }) => {
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    const popover = await within(document.body).findByRole("dialog");
    await waitFor(() => expect(popover).toBeVisible());

    await userEvent.tab();
    const closeButton = within(popover).getByRole("button", { name: /close/i });
    await expect(closeButton).toHaveFocus();

    await userEvent.tab();
    const cancelButton = within(popover).getByRole("button", { name: /cancel/i });
    await expect(cancelButton).toHaveFocus();

    await userEvent.tab();
    await expect(closeButton).toHaveFocus();

    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(popover).not.toBeInTheDocument());
    await waitFor(() => expect(within(canvasElement).getByRole("button")).toHaveFocus());
  },
};

export const ClickOutside: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: (args) => ({
    components: { Popover },
    setup: () => ({ args }),
    template: `
      <Popover v-bind="args"><button>Afficher les informations</button></Popover>
      <p>Extérieur</p>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button"));
    const popover = await within(document.body).findByRole("dialog");
    await waitFor(() => expect(popover).toHaveAttribute("data-open", "true"));
    await userEvent.click(popover);
    await expect(popover).toHaveAttribute("data-open", "true");
    await userEvent.click(canvas.getByText("Extérieur"));
    await waitFor(() => expect(popover).not.toBeInTheDocument());
  },
};

const missingNameError = "[Popover] The 'title' or 'aria-label' prop is required.";

export const WithoutAccessibleName: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  beforeEach: acceptLogError(missingNameError),
  render: (args) => ({
    components: { Popover },
    setup: () => ({ args, title: ref<string | undefined>("Titre") }),
    template: `
      <Popover v-bind="args" :title="title"><span>Afficher les informations</span></Popover>
      <button @click="title = undefined">Retirer le titre</button>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectConsoleErrorDuring(missingNameError, () => userEvent.click(canvas.getByRole("button")));
    await expect(canvas.queryByText("Afficher les informations")).not.toBeInTheDocument();
  },
};
