<script setup lang="ts">
import type { DatepickerDisabledConstraints } from "@design-system-rte/core/components/datepicker/datepicker.interface";
import {
  buildDatepickerGridRows,
  getDayLabel,
  getWeekdayLongLabels,
  getWeekdayShortLabels,
  isDateDisabled,
  tryProjectPendingDateToViewMonth,
} from "@design-system-rte/core/components/datepicker/datepicker.utils";
import { isSameDay } from "@design-system-rte/core/components/pickers/pickers.utils";
import { computed, shallowRef } from "vue";

import Divider from "../../../divider/Divider.vue";
import CalendarMenu from "../../calendarMenu/CalendarMenu.vue";
import { useCalendar } from "../../calendarMenu/useCalendar";
import { toDay } from "../../date-utils";

import style from "./DatePickerMenu.module.scss";

const { selectedDate, constraints, hasActions } = defineProps<{
  selectedDate: Date | null;
  constraints: DatepickerDisabledConstraints;
  hasActions?: boolean;
  cancelText: string;
  confirmText: string;
  hasTodayButton?: boolean;
  todayText: string;
}>();

const emit = defineEmits<{
  /** The selected date follows the displayed month. */
  preview: [date: Date];
  select: [date: Date];
  cancel: [];
  confirm: [];
}>();

const weekdays = getWeekdayLongLabels().map((label, index) => ({ label, shortLabel: getWeekdayShortLabels()[index] }));

const today = toDay(new Date());

/** Day kept when another month is displayed, even after a shorter month. */
const selectedDayOfMonth = shallowRef(selectedDate?.getDate() ?? null);

const calendar = useCalendar({
  initialDate: selectedDate,
  selectedDate: () => selectedDate,
  constraints: () => constraints,
  onNavigate: (viewDate) => {
    const date = tryProjectPendingDateToViewMonth({ anchorDay: selectedDayOfMonth.value, viewDate, constraints });
    if (date) {
      emit("preview", date);
    }
    return date;
  },
});
const weeks = computed(() => buildDatepickerGridRows(calendar.dayCells, 7));

const calendarMenu = shallowRef<InstanceType<typeof CalendarMenu> | null>(null);
function setCalendarMenu(instance: unknown) {
  calendarMenu.value = instance as InstanceType<typeof CalendarMenu> | null;
}

function selectDay(date: Date) {
  selectedDayOfMonth.value = date.getDate();
  calendar.showDay(date);
  emit("select", date);
}

function selectToday() {
  selectDay(today);
  if (hasActions) {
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
    :cancel-text="cancelText"
    :confirm-text="confirmText"
    :has-today-button="hasTodayButton"
    :is-today-disabled="isDateDisabled({ date: today, ...constraints })"
    :today-text="todayText"
    @today="selectToday"
    @cancel="emit('cancel')"
    @confirm="emit('confirm')"
  >
    <template #days>
      <div :class="[style['rte-datepicker-day-grid'], 'rte-datepicker-day-grid']" role="grid" aria-label="Calendrier">
        <div :class="style['rte-datepicker-weekdays']" role="row">
          <div
            v-for="weekday in weekdays"
            :key="weekday.label"
            :class="style.weekday"
            role="columnheader"
            :aria-label="weekday.label"
          >
            {{ weekday.shortLabel }}
          </div>
        </div>
        <div :class="style['calendar-divider']" aria-hidden="true">
          <Divider appearance="brand" />
        </div>
        <div v-for="week in weeks" :key="week[0].date.getTime()" :class="style['day-row']" role="row">
          <button
            v-for="cell in week"
            :key="cell.date.getTime()"
            type="button"
            role="gridcell"
            :class="[style['day-cell'], 'day-cell']"
            :tabindex="calendar.isActiveDay(cell.date) ? 0 : -1"
            :disabled="cell.isDisabled"
            :aria-selected="!!selectedDate && isSameDay(cell.date, selectedDate)"
            :aria-current="cell.isCurrent ? 'date' : undefined"
            :data-cell-type="cell.cellType"
            :data-datepicker-active="calendar.isActiveDay(cell.date) || undefined"
            @click="selectDay(cell.date)"
          >
            <span :class="style['day-cell__surface']" aria-hidden="true" />
            <span :class="style['visually-hidden']">{{ getDayLabel(cell.date) }}</span>
            <span :class="style['day-cell__label']" aria-hidden="true">{{ cell.label }}</span>
          </button>
        </div>
      </div>
    </template>
  </CalendarMenu>
</template>
