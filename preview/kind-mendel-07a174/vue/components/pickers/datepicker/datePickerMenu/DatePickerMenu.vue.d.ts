import { DatepickerDisabledConstraints } from '@design-system-rte/core/components/datepicker/datepicker.interface';
type __VLS_Props = {
    selectedDate: Date | null;
    constraints: DatepickerDisabledConstraints;
    hasActions?: boolean;
    cancelText: string;
    confirmText: string;
    hasTodayButton?: boolean;
    todayText: string;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    select: (date: Date) => any;
    cancel: () => any;
    confirm: () => any;
    preview: (date: Date) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((date: Date) => any) | undefined;
    onCancel?: (() => any) | undefined;
    onConfirm?: (() => any) | undefined;
    onPreview?: ((date: Date) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
