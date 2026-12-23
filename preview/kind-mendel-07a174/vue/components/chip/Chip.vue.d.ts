import { ChipProps as CoreChipProps } from '@design-system-rte/core/components/chip/chip.interface';
interface ChipProps extends Omit<CoreChipProps, "id" | "onClick" | "onClose"> {
    id?: string;
}
declare const _default: import('vue').DefineComponent<ChipProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: (event: MouseEvent) => any;
    click: (event: MouseEvent | KeyboardEvent) => any;
}, string, import('vue').PublicProps, Readonly<ChipProps> & Readonly<{
    onClose?: ((event: MouseEvent) => any) | undefined;
    onClick?: ((event: MouseEvent | KeyboardEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    deleteButton: HTMLButtonElement;
}, HTMLSpanElement>;
export default _default;
