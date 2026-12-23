import { DatepickerDisabledConstraints } from '@design-system-rte/core/components/datepicker/datepicker.interface';
type __VLS_Props = {
    range: [Date | null, Date | null];
    /** Date chosen by the next click. */
    selectionMode: "start" | "end";
    /** A date of the range has been chosen in the calendar, or is still missing. */
    isSelecting: boolean;
    isOpen: boolean;
    constraints: DatepickerDisabledConstraints;
    hasActions?: boolean;
    hasTodayButton?: boolean;
    todayText: string;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    select: (date: Date) => any;
    cancel: () => any;
    confirm: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((date: Date) => any) | undefined;
    onCancel?: (() => any) | undefined;
    onConfirm?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
