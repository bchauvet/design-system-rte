import { Calendar } from './useCalendar';
type __VLS_Props = {
    calendar: Calendar;
    /** Styles of the menu using this calendar. */
    styles: Readonly<Record<string, string>>;
    hasActions?: boolean;
    cancelText: string;
    confirmText: string;
    hasTodayButton?: boolean;
    isTodayDisabled?: boolean;
    todayText: string;
};
declare function focusActiveCell(): Promise<void>;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Days of the displayed month. */
        days(): unknown;
    }> & {
        /** Days of the displayed month. */
        days(): unknown;
    };
    refs: {
        menu: HTMLDivElement;
    };
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_Props, {
    focusActiveCell: typeof focusActiveCell;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    cancel: () => any;
    move: () => any;
    today: () => any;
    confirm: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onCancel?: (() => any) | undefined;
    onMove?: (() => any) | undefined;
    onToday?: (() => any) | undefined;
    onConfirm?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    menu: HTMLDivElement;
}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
