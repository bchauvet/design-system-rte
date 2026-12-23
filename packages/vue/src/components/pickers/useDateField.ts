import {
  DATE_SEGMENT_MAX_VALUE,
  DATE_SEGMENT_MIN_VALUE,
  DATE_SEGMENTS_ORDER,
  DateSegmentEnum,
} from "@design-system-rte/core/components/datepicker/datepicker.constants";
import type { DatepickerDisabledConstraints } from "@design-system-rte/core/components/datepicker/datepicker.interface";
import { getLastDayOfMonth, isDateDisabled } from "@design-system-rte/core/components/datepicker/datepicker.utils";
import { computed, shallowRef } from "vue";

import { useSegmentedInput } from "./useSegmentedInput";

const { DAY, MONTH, YEAR } = DateSegmentEnum;

type DateDigits = Readonly<Record<DateSegmentEnum, string>>;

const EMPTY_DIGITS: DateDigits = { [DAY]: "", [MONTH]: "", [YEAR]: "" };

const SEGMENT_PLACEHOLDERS: DateDigits = { [DAY]: "jj", [MONTH]: "mm", [YEAR]: "aaaa" };

const SEGMENT_LENGTHS: Record<DateSegmentEnum, number> = { [DAY]: 2, [MONTH]: 2, [YEAR]: 4 };

/** Positions in "jj / mm / aaaa". */
const SEGMENT_RANGES: Record<DateSegmentEnum, readonly [number, number]> = {
  [DAY]: [0, 2],
  [MONTH]: [5, 7],
  [YEAR]: [10, 14],
};

interface DateFieldOptions {
  input: () => HTMLInputElement | null;
  constraints: () => DatepickerDisabledConstraints;
  /** Called when the user changes the field, with null if the date is incomplete, invalid or disabled. */
  onEdit: (date: Date | null) => void;
}

export function useDateField({ input, constraints, onEdit }: DateFieldOptions) {
  const digits = shallowRef(EMPTY_DIGITS);

  const displayValue = computed(() =>
    DATE_SEGMENTS_ORDER.every((segment) => !digits.value[segment])
      ? ""
      : DATE_SEGMENTS_ORDER.map((segment) => digits.value[segment] || SEGMENT_PLACEHOLDERS[segment]).join(" / "),
  );

  const segmentedInput = useSegmentedInput<DateSegmentEnum>({
    input,
    segments: () => DATE_SEGMENTS_ORDER,
    displayValue: () => displayValue.value,
    getRange: (segment) => SEGMENT_RANGES[segment],
    getLimits: (segment) => ({
      min: DATE_SEGMENT_MIN_VALUE,
      max: DATE_SEGMENT_MAX_VALUE[segment],
      length: SEGMENT_LENGTHS[segment],
    }),
    getValue: (segment) => digits.value[segment],
    setValue: (segment, value) => edit({ ...digits.value, [segment]: value }),
    stepValue,
  });

  /** Displays a date, without calling onEdit. */
  function setDate(date: Date | null) {
    digits.value = date
      ? {
          [DAY]: formatSegment(DAY, date.getDate()),
          [MONTH]: formatSegment(MONTH, date.getMonth() + 1),
          [YEAR]: formatSegment(YEAR, date.getFullYear()),
        }
      : EMPTY_DIGITS;
  }

  function edit(newDigits: DateDigits) {
    digits.value = newDigits;
    const date = toDate(newDigits);
    onEdit(date && !isDisabled(date) ? date : null);
  }

  function stepValue(segment: DateSegmentEnum, direction: 1 | -1) {
    const max = segment === DAY ? getLastDay(digits.value) : DATE_SEGMENT_MAX_VALUE[segment];
    const newDigits = {
      ...digits.value,
      [segment]: formatSegment(segment, getNextValue(segment, digits.value[segment], direction, max)),
    };
    const date = toDate(newDigits);
    if (!date || !isDisabled(date)) {
      edit(newDigits);
    }
  }

  function isDisabled(date: Date): boolean {
    return isDateDisabled({ date, ...constraints() });
  }

  return { ...segmentedInput, displayValue, setDate };
}

function formatSegment(segment: DateSegmentEnum, value: number): string {
  return `${value}`.padStart(SEGMENT_LENGTHS[segment], "0");
}

function getNextValue(segment: DateSegmentEnum, currentDigits: string, direction: 1 | -1, max: number): number {
  if (!currentDigits) {
    if (segment === YEAR) {
      return new Date().getFullYear();
    }
    return direction === 1 ? DATE_SEGMENT_MIN_VALUE : max;
  }
  const value = Number(currentDigits) + direction;
  if (value > max) {
    return DATE_SEGMENT_MIN_VALUE;
  }
  return value < DATE_SEGMENT_MIN_VALUE ? max : value;
}

function getLastDay(digits: DateDigits): number {
  const month = Number(digits[MONTH]);
  // Without a year, February has 29 days.
  return month ? getLastDayOfMonth(Number(digits[YEAR]) || 2000, month - 1) : DATE_SEGMENT_MAX_VALUE[DAY];
}

function toDate(digits: DateDigits): Date | null {
  if (DATE_SEGMENTS_ORDER.some((segment) => !digits[segment])) {
    return null;
  }
  const [day, month, year] = DATE_SEGMENTS_ORDER.map((segment) => Number(digits[segment]));
  const date = new Date(2000, 0, 1);
  // The constructor reads the years 0 to 99 as 1900 to 1999.
  date.setFullYear(year, month - 1, day);
  const isValid = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return isValid ? date : null;
}
