import { DateSegmentEnum } from '@design-system-rte/core/components/datepicker/datepicker.constants';
import { DatepickerDisabledConstraints } from '@design-system-rte/core/components/datepicker/datepicker.interface';
interface DateFieldOptions {
    input: () => HTMLInputElement | null;
    constraints: () => DatepickerDisabledConstraints;
    /** Called when the user changes the field, with null if the date is incomplete, invalid or disabled. */
    onEdit: (date: Date | null) => void;
}
export declare function useDateField({ input, constraints, onEdit }: DateFieldOptions): {
    displayValue: import('vue').ComputedRef<string>;
    setDate: (date: Date | null) => void;
    activeSegment: import('vue').ShallowRef<DateSegmentEnum>;
    handleInsertText: (text: string) => void;
    handleKeyDown: (event: KeyboardEvent) => void;
    handleFocus: () => void;
    handleMouseDown: () => void;
    handleMouseUp: () => void;
    resetActiveSegment: () => void;
};
export {};
