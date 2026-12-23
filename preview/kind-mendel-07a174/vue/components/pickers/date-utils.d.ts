import { DatepickerDisabledConstraints } from '@design-system-rte/core/components/datepicker/datepicker.interface';
/** Copy of a date, at midnight. The core functions change the dates they receive. */
export declare function toDay(date: Date): Date;
export declare function toDayOrNull(date: Date | null | undefined): Date | null;
export declare function isSameDayOrNull(first: Date | null, second: Date | null): boolean;
export declare function toConstraints({ minDate, maxDate, disabledDates, }: DatepickerDisabledConstraints): DatepickerDisabledConstraints;
