import { DatepickerCalendarType, DatepickerDisabledConstraints } from '@design-system-rte/core/components/datepicker/datepicker.interface';
interface CalendarOptions {
    /** Date displayed when the calendar opens. The current day by default. */
    initialDate: Date | null;
    selectedDate: () => Date | null;
    constraints: () => DatepickerDisabledConstraints;
    /** Called when the user displays another period. Can return the day to activate in it. */
    onNavigate?: (viewDate: Date) => Date | null;
}
export type Calendar = ReturnType<typeof useCalendar>;
/** Period displayed by a calendar, by days, months or years, and cell reached with the arrow keys. */
export declare function useCalendar({ initialDate, selectedDate, constraints, onNavigate }: CalendarOptions): {
    view: DatepickerCalendarType;
    viewDate: Date;
    activeDate: Date;
    dayCells: import('@design-system-rte/core/components/datepicker/datepicker.interface').DatepickerDayCell[];
    monthCells: import('@design-system-rte/core/components/datepicker/datepicker.interface').DatepickerMonthCell[];
    yearCells: import('@design-system-rte/core/components/datepicker/datepicker.interface').DatepickerYearCell[];
    title: string;
    navigate: (unit: "month" | "year" | "decade", direction: 1 | -1) => void;
    showLargerView: () => void;
    showDay: (date: Date) => void;
    showMonths: (year: number) => void;
    moveActiveDate: (key: string) => void;
    isActiveDay: (date: Date) => boolean;
    isActiveMonth: (monthIndex: number) => boolean;
    isActiveYear: (year: number) => boolean;
};
export {};
