import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ref } from "vue";

import FileUpload from "../FileUpload.vue";

const meta = {
  title: "Composants/FileUpload",
  component: FileUpload,
  tags: ["autodocs"],
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

const createFile = (name: string, size = 10) => new File([new ArrayBuffer(size)], name);

const getInput = (canvasElement: HTMLElement) => canvasElement.querySelector<HTMLInputElement>("input[type='file']")!;

export const Default: Story = {
  args: {
    id: "file-upload-1",
    label: "Uploader vos documents",
    compactSpacing: false,
    showLabel: true,
    showLabelRequirement: false,
    required: true,
    disabled: false,
    assistiveTextLabel: "Formats acceptés : .jpg, .png, .pdf",
    assistiveAppearance: "description",
    showAssistiveIcon: true,
    assistiveTextLink: "#",
    isError: false,
    multiple: false,
    buttonLabel: "Sélectionner un fichier",
  },
};

export const Disabled: Story = {
  args: { ...Default.args, id: "file-upload-2", disabled: true },
};

const wait = (delay: number) => new Promise<void>((resolve) => setTimeout(resolve, delay));

export const MultipleFiles: Story = {
  args: { ...Default.args, id: "file-upload-3", multiple: true },
  render: (args) => ({
    components: { FileUpload },
    setup: () => {
      let count = 0;
      const upload = async () => {
        const isFailing = count++ % 2 === 0;
        await wait(5000);
        if (isFailing) {
          throw new Error("FILE_TOO_LARGE");
        }
      };
      const getErrorMessage = (file: File) => `${file.name} dépasse la taille maximale autorisée.`;
      return { args, upload, getErrorMessage };
    },
    template: `<FileUpload v-bind="args" :on-upload="upload" :upload-error-message="getErrorMessage" />`,
  }),
};

export const WithError: Story = {
  args: {
    ...Default.args,
    id: "file-upload-4",
    assistiveTextLabel: "Veuillez sélectionner un fichier avant de soumettre.",
  },
  render: (args) => ({
    components: { FileUpload },
    setup: () => ({ args, files: ref<File[]>([]) }),
    template: `
      <FileUpload
        v-bind="args"
        :is-error="files.length === 0"
        :show-assistive-text="files.length === 0"
        @change="files = $event"
      />
    `,
  }),
};

export const WithoutLabel: Story = {
  args: { ...Default.args, id: "file-upload-5", showLabel: false },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByText("Uploader vos documents")).not.toBeInTheDocument();
    await expect(getInput(canvasElement)).toHaveAccessibleName("Uploader vos documents");
  },
};

export const CompactSpacing: Story = {
  args: { ...Default.args, id: "file-upload-6", compactSpacing: true },
};

const MAX_SIZE = 1024;

export const MaxSizeExceeded: Story = {
  args: { ...Default.args, id: "file-upload-7", multiple: true },
  render: (args) => ({
    components: { FileUpload },
    setup: () => {
      const errors = ref<string[]>([]);
      const validate = (files: File[]) => {
        errors.value = files.map((file) => (file.size > MAX_SIZE ? "Ce fichier dépasse la limite de 1Ko." : ""));
      };
      return { args, errors, validate };
    },
    template: `<FileUpload v-bind="args" :error-files-map="errors" @change="validate" />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.upload(getInput(canvasElement), [createFile("petit.txt"), createFile("grand.txt", 2000)]);
    await expect(canvas.getAllByRole("alert")).toHaveLength(1);
    await expect(canvas.getByText("Fichier envoyé : petit.txt")).toBeInTheDocument();
    await expect(canvas.getByText("Erreur : grand.txt")).toBeInTheDocument();
    await expect(
      canvas.getByRole("button", { name: "Supprimer le fichier sélectionné : grand.txt" }),
    ).toHaveAccessibleDescription("Ce fichier dépasse la limite de 1Ko.");

    // The errors still match the files when one is removed.
    await userEvent.click(canvas.getByRole("button", { name: "Supprimer le fichier sélectionné : petit.txt" }));
    await waitFor(() => expect(canvas.queryByText("petit.txt")).not.toBeInTheDocument());
    await expect(canvas.getByText("Erreur : grand.txt")).toBeInTheDocument();
  },
};

const widthArgs = {
  buttonLabel: "Sélectionner un fichier",
  showAssistiveText: false,
} satisfies Partial<Story["args"]>;

export const MinWidth: Story = {
  args: { ...widthArgs, id: "file-upload-min-width", label: "Label" },
  render: (args) => ({
    components: { FileUpload },
    setup: () => ({ args }),
    template: `
      <div style="display: inline-block; overflow: visible; outline: 1px dashed #9747ff">
        <FileUpload v-bind="args" />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const name = "NomDeFichierLongExample.pdf";
    await userEvent.upload(getInput(canvasElement), createFile(name, 3 * 1024 * 1024));
    const truncatedName = await within(canvasElement).findByText(/^.*\.\.\..*\.pdf$/);
    await userEvent.hover(truncatedName);
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent(name);
  },
};

export const ContentWidth: Story = {
  args: {
    ...widthArgs,
    id: "file-upload-content-width",
    label: "Label Label Label Label Label Label Label Label Label Label",
  },
  render: MinWidth.render,
};

export const Async: Story = {
  args: { ...Default.args, multiple: true },
  render: (args) => ({
    components: { FileUpload },
    setup: () => ({ args, upload: () => wait(5000) }),
    template: `<FileUpload v-bind="args" :on-upload="upload" />`,
  }),
};

export const UploadInteraction: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, multiple: true, onChange: fn(), onRemovingFile: fn() },
  render: (args) => ({
    components: { FileUpload },
    setup: () => {
      const upload = async (file: File) => {
        await wait(300);
        if (file.name === "refusé.txt") {
          throw new Error("refused");
        }
      };
      return { args, upload };
    },
    template: `<FileUpload v-bind="args" :on-upload="upload" />`,
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const accepted = createFile("accepté.txt");
    const refused = createFile("refusé.txt");

    await userEvent.upload(getInput(canvasElement), accepted);
    await userEvent.upload(getInput(canvasElement), refused);
    await expect(args.onChange).toHaveBeenLastCalledWith([accepted, refused]);
    await expect(canvas.getByText("Envoi en cours : refusé.txt")).toBeInTheDocument();
    await waitFor(() => expect(canvas.getByText("Fichier envoyé : accepté.txt")).toBeInTheDocument());
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Erreur lors du téléchargement du fichier.");

    await userEvent.click(canvas.getByRole("button", { name: "Supprimer le fichier sélectionné : refusé.txt" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("refusé.txt a été supprimé. 1 fichier restant.");
    await expect(canvas.getByRole("button", { name: "Sélectionner un fichier" })).toHaveFocus();
    await waitFor(() => expect(args.onRemovingFile).toHaveBeenCalledWith(refused));
    await expect(args.onChange).toHaveBeenLastCalledWith([accepted]);
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
  },
};
