<script setup lang="ts">
import {
  collectDatepickerMenuTabOrder,
  getDatepickerMenuInitialFocusIndex,
} from "@design-system-rte/core/components/datepicker/datepicker-menu-focus-order";
import { DATEPICKER_TAB_DATA } from "@design-system-rte/core/components/datepicker/datepicker.constants";
import { buildDatepickerGridRows } from "@design-system-rte/core/components/datepicker/datepicker.utils";
import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
  ESCAPE_KEY,
  TAB_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, nextTick, onMounted, useTemplateRef } from "vue";

import Button from "../../button/Button.vue";
import Divider from "../../divider/Divider.vue";
import IconButton from "../../iconButton/IconButton.vue";
import dateStyle from "../datepicker/datePickerMenu/DatePickerMenu.module.scss";

import type { Calendar } from "./useCalendar";

const { calendar } = defineProps<{
  calendar: Calendar;
  /** Styles of the menu using this calendar. */
  styles: Readonly<Record<string, string>>;
  hasActions?: boolean;
  cancelText: string;
  confirmText: string;
  hasTodayButton?: boolean;
  isTodayDisabled?: boolean;
  todayText: string;
}>();

const emit = defineEmits<{
  today: [];
  cancel: [];
  confirm: [];
  /** Another cell has been reached with the arrow keys. */
  move: [];
}>();

defineSlots<{
  /** Days of the displayed month. */
  days(): unknown;
}>();

const ARROW_KEYS = [ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY];

const { navPrevYear, navPrevMonth, navNextMonth, navNextYear, navPrevCompact, navNextCompact } = DATEPICKER_TAB_DATA;

const NAVIGATION = {
  day: {
    previous: [
      { label: "Année précédente", icon: "arrow-double-left", tab: navPrevYear, unit: "year" },
      { label: "Mois précédent", icon: "arrow-chevron-left", tab: navPrevMonth, unit: "month" },
    ],
    next: [
      { label: "Mois suivant", icon: "arrow-chevron-right", tab: navNextMonth, unit: "month" },
      { label: "Année suivante", icon: "arrow-double-right", tab: navNextYear, unit: "year" },
    ],
  },
  month: {
    previous: [{ label: "Année précédente", icon: "arrow-chevron-left", tab: navPrevCompact, unit: "year" }],
    next: [{ label: "Année suivante", icon: "arrow-chevron-right", tab: navNextCompact, unit: "year" }],
  },
  year: {
    previous: [{ label: "Décennie précédente", icon: "arrow-chevron-left", tab: navPrevCompact, unit: "decade" }],
    next: [{ label: "Décennie suivante", icon: "arrow-chevron-right", tab: navNextCompact, unit: "decade" }],
  },
} as const;

const menu = useTemplateRef<HTMLDivElement>("menu");

interface PeriodCell {
  key: number;
  label: string;
  isActive: boolean;
  isCurrent: boolean;
  isDisabled: boolean;
  isSelected: boolean;
  select: () => void;
}

/** Months or years, in rows of three. */
const periodRows = computed(() => {
  const cells: PeriodCell[] =
    calendar.view === "month"
      ? calendar.monthCells.map((cell) => ({
          ...cell,
          key: cell.monthIndex,
          isActive: calendar.isActiveMonth(cell.monthIndex),
          select: () => calendar.showDay(new Date(calendar.viewDate.getFullYear(), cell.monthIndex, 1)),
        }))
      : calendar.yearCells.map((cell) => ({
          ...cell,
          key: cell.year,
          isActive: calendar.isActiveYear(cell.year),
          select: () => calendar.showMonths(cell.year),
        }));
  return buildDatepickerGridRows(cells, 3);
});

function getActiveCell(): HTMLElement | null {
  return menu.value?.querySelector<HTMLElement>("[data-datepicker-active='true']:not(:disabled)") ?? null;
}

function getFocusableElements(): HTMLElement[] {
  // The core function lists the button of the current day twice.
  return menu.value ? [...new Set(collectDatepickerMenuTabOrder(menu.value, calendar.view, getActiveCell()))] : [];
}

async function focusActiveCell() {
  await nextTick();
  getActiveCell()?.focus({ preventScroll: true });
}
defineExpose({ focusActiveCell });

onMounted(async () => {
  await nextTick();
  const elements = getFocusableElements();
  elements[getDatepickerMenuInitialFocusIndex(calendar.view, elements, getActiveCell())]?.focus({
    preventScroll: true,
  });
});

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ESCAPE_KEY) {
    event.preventDefault();
    emit("cancel");
  } else if (event.key === TAB_KEY) {
    event.preventDefault();
    focusSibling(event.shiftKey ? -1 : 1);
  } else if (ARROW_KEYS.includes(event.key) && (event.target as Element).matches("[role='gridcell']")) {
    event.preventDefault();
    calendar.moveActiveDate(event.key);
    emit("move");
    focusActiveCell();
  }
}

/** Keeps the focus in the menu. */
function focusSibling(offset: 1 | -1) {
  const elements = getFocusableElements();
  const focusedIndex = elements.indexOf(document.activeElement as HTMLElement);
  const nextIndex = focusedIndex === -1 ? 0 : (focusedIndex + offset + elements.length) % elements.length;
  elements[nextIndex]?.focus({ preventScroll: true });
}

function showLargerView() {
  calendar.showLargerView();
  focusActiveCell();
}

function selectPeriod(select: () => void) {
  select();
  focusActiveCell();
}
</script>

<template>
  <div
    ref="menu"
    :class="styles['rte-datepicker-dropdown']"
    role="dialog"
    aria-modal="true"
    aria-label="Choisir une date"
    @keydown="handleKeyDown"
  >
    <div
      :class="styles['rte-datepicker-dropdown-content']"
      :style="styles['rte-datepicker-dropdown-content'] ? undefined : { display: 'contents' }"
    >
      <div :class="styles['rte-datepicker-dropdown-header']">
        <div :class="styles['nav-left']">
          <IconButton
            v-for="button in NAVIGATION[calendar.view].previous"
            :key="button.label"
            :name="button.icon"
            appearance="neutral"
            hierarchy="transparent"
            size="s"
            :aria-label="button.label"
            :data-datepicker-tab="button.tab"
            @click="calendar.navigate(button.unit, -1)"
          />
        </div>
        <span v-if="calendar.view === 'year'" :class="[styles['month-label'], 'month-label-static']">
          {{ calendar.title }}
        </span>
        <button
          v-else
          type="button"
          :class="styles['month-label']"
          :aria-label="`${calendar.title}, afficher les ${calendar.view === 'day' ? 'mois' : 'années'}`"
          :data-datepicker-tab="DATEPICKER_TAB_DATA.monthLabel"
          @click="showLargerView"
        >
          {{ calendar.title }}
        </button>
        <span :class="dateStyle['visually-hidden']" role="status" aria-live="polite" aria-atomic="true">{{
          calendar.title
        }}</span>
        <div :class="styles['nav-right']">
          <IconButton
            v-for="button in NAVIGATION[calendar.view].next"
            :key="button.label"
            :name="button.icon"
            appearance="neutral"
            hierarchy="transparent"
            size="s"
            :aria-label="button.label"
            :data-datepicker-tab="button.tab"
            @click="calendar.navigate(button.unit, 1)"
          />
        </div>
      </div>
      <div v-if="hasTodayButton" :class="styles['today-button-wrapper']">
        <Button
          :label="todayText"
          appearance="brand"
          hierarchy="transparent"
          size="s"
          :disabled="isTodayDisabled"
          :data-datepicker-tab="DATEPICKER_TAB_DATA.today"
          @click="emit('today')"
        />
      </div>
      <slot v-if="calendar.view === 'day'" name="days" />
      <template v-else>
        <Divider appearance="brand" />
        <p :class="styles['rte-datepicker-view-instruction']">
          {{ calendar.view === "month" ? "Sélectionner un mois" : "Sélectionner une année" }}
        </p>
        <div
          :class="[styles[`rte-datepicker-${calendar.view}-grid`], `rte-datepicker-${calendar.view}-grid`]"
          role="grid"
          :aria-label="calendar.view === 'month' ? 'Mois' : 'Années'"
        >
          <div
            v-for="row in periodRows"
            :key="row[0].key"
            :class="styles['compact-row']"
            :style="styles['compact-row'] ? undefined : { display: 'contents' }"
            role="row"
          >
            <button
              v-for="cell in row"
              :key="cell.key"
              type="button"
              role="gridcell"
              :class="[styles[`${calendar.view}-cell`], `${calendar.view}-cell`]"
              :tabindex="cell.isActive ? 0 : -1"
              :disabled="cell.isDisabled"
              :aria-selected="cell.isSelected"
              :data-selected="cell.isSelected"
              :data-current="cell.isCurrent"
              :data-datepicker-active="cell.isActive || undefined"
              @click="selectPeriod(cell.select)"
            >
              <span v-if="calendar.view === 'month'" :class="styles['month-cell__label']">{{ cell.label }}</span>
              <template v-else>{{ cell.label }}</template>
            </button>
          </div>
        </div>
      </template>
    </div>
    <div v-if="hasActions" :class="styles['rte-datepicker-dropdown-actions']">
      <Button
        :label="cancelText"
        size="s"
        hierarchy="transparent"
        :data-datepicker-tab="DATEPICKER_TAB_DATA.cancel"
        @click="emit('cancel')"
      />
      <Button
        :label="confirmText"
        size="s"
        hierarchy="transparent"
        :data-datepicker-tab="DATEPICKER_TAB_DATA.confirm"
        @click="emit('confirm')"
      />
    </div>
  </div>
</template>
