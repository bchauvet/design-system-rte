import { FileUploadProps as CoreFileUploadProps } from '@design-system-rte/core/components/file-upload/file-upload.interface';
interface FileUploadProps extends Omit<CoreFileUploadProps, "id" | "onChange" | "onUpload" | "onRemovingFile" | "defaultValue" | "errorMessage" | "labelId" | "labelPosition" | "readonly" | "readOnly" | "showResetIcon"> {
    id?: string;
    /** Sends a file. The component displays the progress and the result from the returned promise. */
    onUpload?: (file: File) => Promise<void>;
}
declare const _default: import('vue').DefineComponent<FileUploadProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    change: (files: File[]) => any;
    removingFile: (file: File) => any;
}, string, import('vue').PublicProps, Readonly<FileUploadProps> & Readonly<{
    onChange?: ((files: File[]) => any) | undefined;
    onRemovingFile?: ((file: File) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    input: HTMLInputElement;
}, HTMLDivElement>;
export default _default;
