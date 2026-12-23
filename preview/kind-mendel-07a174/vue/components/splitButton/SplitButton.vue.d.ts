import { SplitButtonItemProps, SplitButtonProps as CoreSplitButtonProps } from '@design-system-rte/core/components/split-button/split-button.interface';
export interface SplitButtonOption extends SplitButtonItemProps {
    onClick?: (event: MouseEvent | KeyboardEvent) => void;
}
interface SplitButtonProps extends Omit<CoreSplitButtonProps, "options" | "showIcon" | "Disabled"> {
    options: SplitButtonOption[];
    disabled?: boolean;
}
declare const _default: import('vue').DefineComponent<SplitButtonProps, {
    element: Readonly<import('vue').ShallowRef<HTMLButtonElement | null>>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: (event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<SplitButtonProps> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    element: HTMLButtonElement;
}, any>;
export default _default;
