<script setup lang="ts">
import type { DatepickerDisabledConstraints } from "@design-system-rte/core/components/datepicker/datepicker.interface";
import {
  buildDatepickerGridRows,
  getDayLabel,
  getWeekdayShortLabels,
  isDateDisabled,
} from "@design-system-rte/core/components/datepicker/datepicker.utils";
import { buildDayRangeGrid } from "@design-system-rte/core/components/daterangepicker/daterangepicker.utils";
import { isSameDay } from "@design-system-rte/core/components/pickers/pickers.utils";
import { computed, nextTick, shallowRef } from "vue";

import Divider from "../../../divider/Divider.vue";
import CalendarMenu from "../../calendarMenu/CalendarMenu.vue";
import { useCalendar } from "../../calendarMenu/useCalendar";
import { toDay } from "../../date-utils";

import style from "./DateRangePickerMenu.module.scss";

const { range, selectionMode, isSelecting, isOpen, constraints } = defineProps<{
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
}>();

const emit = defineEmits<{
  select: [date: Date];
  cancel: [];
  confirm: [];
}>();

const today = toDay(new Date());
const hoveredDate = shallowRef<Date | null>(null);

const calendar = useCalendar({
  initialDate: range[0] ?? range[1],
  selectedDate: () => range[0],
  constraints: () => constraints,
});

const calendarMenu = shallowRef<InstanceType<typeof CalendarMenu> | null>(null);
function setCalendarMenu(instance: unknown) {
  calendarMenu.value = instance as InstanceType<typeof CalendarMenu> | null;
}

const dayCells = computed(() =>
  buildDayRangeGrid({ viewDate: calendar.viewDate, selectedDates: range, ...constraints }).map((cell) => ({
    ...cell,
    rangeAttributes: getRangeAttributes(cell.date),
  })),
);
const weeks = computed(() => buildDatepickerGridRows(dayCells.value, 7));

/** Read by the styles, to draw the range and the one that the hovered day would give. */
function getRangeAttributes(date: Date) {
  const [start, end] = range;
  const isFirst = isDay(date, start);
  const isHovered = isDay(date, hoveredDate.value);
  return {
    "data-in-range": isInRange(date) || undefined,
    "data-in-preview": isInPreview(date) || undefined,
    "data-first-in-preview": (selectionMode === "start" ? isHovered : isSelecting && isFirst) || undefined,
    "data-last-in-preview": (selectionMode === "end" ? isHovered : isSelecting && isDay(date, end)) || undefined,
    "data-first-in-range": isFirst || undefined,
    "data-last-in-range": isDay(date, end) || undefined,
  };
}

function isInRange(date: Date): boolean {
  const [start, end] = range;
  const isReplacedByPreview = selectionMode === "end" && !!start && !!hoveredDate.value && hoveredDate.value >= start;
  return !isSelecting && !isReplacedByPreview && isBetween(date, start, end);
}

function isInPreview(date: Date): boolean {
  const [start, end] = range;
  if (selectionMode === "end" && start && hoveredDate.value && hoveredDate.value >= start) {
    return isBetween(date, start, hoveredDate.value);
  }
  return isSelecting && isBetween(date, start, end);
}

function isBetween(date: Date, start: Date | null, end: Date | null): boolean {
  return !!start && !!end && date >= start && date <= end;
}

function isDay(date: Date, otherDate: Date | null): boolean {
  return !!otherDate && isSameDay(date, otherDate);
}

function selectDay(date: Date) {
  calendar.showDay(date);
  emit("select", date);
}

async function selectToday() {
  selectDay(today);
  await nextTick();
  // This choice can complete the range and close the menu.
  if (isOpen) {
    calendarMenu.value?.focusActiveCell();
  }
}
</script>

<template>
  <CalendarMenu
    :ref="setCalendarMenu"
    :calendar="calendar"
    :styles="style"
    :has-actions="hasActions"
    cancel-text="Annuler"
    confirm-text="Confirmer"
    :has-today-button="hasTodayButton"
    :is-today-disabled="isDateDisabled({ date: today, ...constraints })"
    :today-text="todayText"
    @today="selectToday"
    @move="hoveredDate = calendar.activeDate"
    @cancel="emit('cancel')"
    @confirm="emit('confirm')"
  >
    <template #days>
      <div :class="style['rte-datepicker-weekdays']" aria-hidden="true">
        <div v-for="(label, index) in getWeekdayShortLabels()" :key="index" :class="style.weekday">{{ label }}</div>
      </div>
      <Divider appearance="brand" />
      <div
        :class="[style['rte-datepicker-day-grid'], 'rte-datepicker-day-grid']"
        role="grid"
        aria-label="Calendrier"
        aria-multiselectable="true"
      >
        <div :class="style['rte-datepicker-day-grid__range-links']" aria-hidden="true">
          <div
            v-for="(cell, index) in dayCells"
            :key="cell.date.getTime()"
            :class="style['day-cell-range-links']"
            :data-cell-type="cell.cellType"
            :data-day-hovered="isDay(cell.date, hoveredDate) || undefined"
            v-bind="cell.rangeAttributes"
          >
            <div v-if="index % 7 === 0" :class="style['rte-date-rangepicker-link']" data-position="start-line" />
            <div :class="style['rte-date-rangepicker-link']" data-position="start-cell" />
            <div :class="style['rte-date-rangepicker-link']" data-position="end-cell" />
            <div v-if="index % 7 === 6" :class="style['rte-date-rangepicker-link']" data-position="end-line" />
          </div>
        </div>
        <div :class="style['rte-datepicker-day-grid__cells']" role="rowgroup">
          <div v-for="week in weeks" :key="week[0].date.getTime()" style="display: contents" role="row">
            <button
              v-for="cell in week"
              :key="cell.date.getTime()"
              type="button"
              role="gridcell"
              :class="[style['day-cell'], 'day-cell']"
              :tabindex="calendar.isActiveDay(cell.date) ? 0 : -1"
              :disabled="cell.isDisabled"
              :aria-label="getDayLabel(cell.date)"
              :aria-selected="isDay(cell.date, range[0]) || isDay(cell.date, range[1])"
              :aria-current="isSameDay(cell.date, today) ? 'date' : undefined"
              :data-cell-type="cell.cellType"
              :data-datepicker-active="calendar.isActiveDay(cell.date) || undefined"
              v-bind="cell.rangeAttributes"
              @mouseenter="hoveredDate = cell.date"
              @mouseleave="hoveredDate = null"
              @click="selectDay(cell.date)"
            >
              <span :class="style['day-cell__surface']" aria-hidden="true" />
              <span :class="style['day-cell__label']">{{ cell.label }}</span>
            </button>
          </div>
        </div>
      </div>
    </template>
  </CalendarMenu>
</template>
