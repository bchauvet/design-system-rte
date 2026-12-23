import type {
  DatepickerCalendarType,
  DatepickerDisabledConstraints,
} from "@design-system-rte/core/components/datepicker/datepicker.interface";
import {
  addDays,
  addMonths,
  addYears,
  buildDayGrid,
  buildMonthGrid,
  buildYearGrid,
  getDatepickerGridArrowDelta,
  getDecadeRangeLabel,
  getMonthLabel,
  getYearLabel,
  isDateDisabled,
  resolveDatepickerMenuKeyboardMonthNavigation,
  resolveDatepickerMenuKeyboardYearNavigation,
  resolveInitialCalendarDay,
  startOfMonth,
} from "@design-system-rte/core/components/datepicker/datepicker.utils";
import { isSameDay, isSameMonth } from "@design-system-rte/core/components/pickers/pickers.utils";
import { capitalize } from "@design-system-rte/core/utils/string.utils";
import { computed, reactive, ref, shallowRef } from "vue";

import { toDay } from "../date-utils";

/** Beyond this number of disabled cells in a row, the arrow keys do nothing. */
const MAX_SKIPPED_CELLS = 366;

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
export function useCalendar({ initialDate, selectedDate, constraints, onNavigate }: CalendarOptions) {
  const startDate = initialDate ?? getClosestAllowedDay(new Date(), constraints());

  const view = ref<DatepickerCalendarType>("day");
  const viewDate = shallowRef(startOfMonth(startDate));
  const activeDate = shallowRef(
    resolveInitialCalendarDay({
      pendingDate: startDate,
      selectedDate: null,
      dayCells: buildDayGrid({ viewDate: viewDate.value, selectedDate: null, ...constraints() }),
    }),
  );

  const gridOptions = computed(() => ({
    viewDate: viewDate.value,
    selectedDate: selectedDate(),
    ...constraints(),
  }));
  const dayCells = computed(() => buildDayGrid(gridOptions.value));
  const monthCells = computed(() => buildMonthGrid(gridOptions.value));
  const yearCells = computed(() => buildYearGrid(gridOptions.value));

  const title = computed(() => {
    if (view.value === "year") {
      return getDecadeRangeLabel(viewDate.value);
    }
    if (view.value === "month") {
      return getYearLabel(viewDate.value);
    }
    return capitalize(getMonthLabel(viewDate.value));
  });

  function navigate(unit: "month" | "year" | "decade", direction: 1 | -1) {
    viewDate.value =
      unit === "month"
        ? addMonths(viewDate.value, direction)
        : addYears(viewDate.value, unit === "year" ? direction : direction * 10);
    activeDate.value = onNavigate?.(viewDate.value) ?? activeDate.value;
    keepActiveDateInView();
  }

  function showLargerView() {
    view.value = view.value === "day" ? "month" : "year";
    keepActiveDateInView();
  }

  function showDay(date: Date) {
    view.value = "day";
    viewDate.value = startOfMonth(date);
    activeDate.value = date;
    keepActiveDateInView();
  }

  function showMonths(year: number) {
    view.value = "month";
    viewDate.value = new Date(year, viewDate.value.getMonth(), 1);
    activeDate.value = viewDate.value;
    keepActiveDateInView();
  }

  /** Activates the first available cell of the view when the active one is not in it. */
  function keepActiveDateInView() {
    const year = viewDate.value.getFullYear();
    if (view.value === "day") {
      const cells = dayCells.value.filter((cell) => isSameMonth(cell.date, viewDate.value) && !cell.isDisabled);
      activeDate.value = (cells.find((cell) => isActiveDay(cell.date)) ?? cells[0])?.date ?? activeDate.value;
    } else if (view.value === "month") {
      const cells = monthCells.value.filter((cell) => !cell.isDisabled);
      if (cells.length > 0 && !cells.some((cell) => isActiveMonth(cell.monthIndex))) {
        activeDate.value = new Date(year, cells[0].monthIndex, 1);
      }
    } else {
      const cells = yearCells.value.filter((cell) => !cell.isDisabled);
      if (cells.length > 0 && !cells.some((cell) => isActiveYear(cell.year))) {
        activeDate.value = new Date(cells[0].year, 0, 1);
      }
    }
  }

  function moveActiveDate(key: string) {
    const delta = getDatepickerGridArrowDelta(key, view.value === "day" ? "day" : "monthYear");
    let date = view.value === "day" ? activeDate.value : startOfMonth(activeDate.value);

    for (let skippedCells = 0; skippedCells <= MAX_SKIPPED_CELLS; skippedCells++) {
      date = getSiblingDate(date, delta);
      if (isSelectable(date)) {
        activeDate.value = date;
        showActiveDate();
        return;
      }
    }
  }

  function getSiblingDate(date: Date, delta: number): Date {
    if (view.value === "day") {
      return addDays(date, delta);
    }
    return view.value === "month" ? addMonths(date, delta) : new Date(date.getFullYear() + delta, 0, 1);
  }

  /** Tells whether the day, month or year of the view contains an available day. */
  function isSelectable(date: Date): boolean {
    if (view.value === "day") {
      return !isDateDisabled({ date, ...constraints() });
    }
    if (view.value === "month") {
      return !!resolveDatepickerMenuKeyboardMonthNavigation({
        focusTargetMonthStart: date,
        constraints: constraints(),
      });
    }
    return !!resolveDatepickerMenuKeyboardYearNavigation({
      focusTargetYear: date.getFullYear(),
      constraints: constraints(),
    });
  }

  function showActiveDate() {
    const isVisible =
      view.value === "year"
        ? yearCells.value.some((cell) => isActiveYear(cell.year))
        : view.value === "month"
          ? activeDate.value.getFullYear() === viewDate.value.getFullYear()
          : isSameMonth(activeDate.value, viewDate.value);
    if (!isVisible) {
      viewDate.value = startOfMonth(activeDate.value);
    }
  }

  function isActiveDay(date: Date): boolean {
    return isSameDay(date, activeDate.value);
  }

  function isActiveMonth(monthIndex: number): boolean {
    return (
      monthIndex === activeDate.value.getMonth() && viewDate.value.getFullYear() === activeDate.value.getFullYear()
    );
  }

  function isActiveYear(year: number): boolean {
    return year === activeDate.value.getFullYear();
  }

  return reactive({
    view,
    viewDate,
    activeDate,
    dayCells,
    monthCells,
    yearCells,
    title,
    navigate,
    showLargerView,
    showDay,
    showMonths,
    moveActiveDate,
    isActiveDay,
    isActiveMonth,
    isActiveYear,
  });
}

function getClosestAllowedDay(date: Date, { minDate, maxDate }: DatepickerDisabledConstraints): Date {
  const day = toDay(date);
  if (minDate && day < minDate) {
    return minDate;
  }
  return maxDate && day > maxDate ? maxDate : day;
}
