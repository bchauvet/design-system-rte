import type { DatepickerDisabledConstraints } from "@design-system-rte/core/components/datepicker/datepicker.interface";
import { isSameDay } from "@design-system-rte/core/components/pickers/pickers.utils";

/** Copy of a date, at midnight. The core functions change the dates they receive. */
export function toDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function toDayOrNull(date: Date | null | undefined): Date | null {
  return date ? toDay(date) : null;
}

export function isSameDayOrNull(first: Date | null, second: Date | null): boolean {
  return first && second ? isSameDay(first, second) : first === second;
}

export function toConstraints({
  minDate,
  maxDate,
  disabledDates,
}: DatepickerDisabledConstraints): DatepickerDisabledConstraints {
  return {
    minDate: minDate && toDay(minDate),
    maxDate: maxDate && toDay(maxDate),
    disabledDates: disabledDates?.map(toDay),
  };
}
