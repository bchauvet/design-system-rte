import { waitForNextFrame } from "@design-system-rte/core/common/animation";
import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
  BACKSPACE_KEY,
  DELETE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { shallowRef, watch, type ShallowRef } from "vue";

export interface SegmentLimits {
  min: number;
  max: number;
  /** Number of digits. */
  length: number;
}

interface SegmentedInputOptions<Segment extends string> {
  input: () => HTMLInputElement | null;
  segments: () => readonly Segment[];
  displayValue: (activeSegment: Segment) => string;
  /** Start and end of the segment in the displayed value. */
  getRange: (segment: Segment) => readonly [number, number];
  getLimits: (segment: Segment) => SegmentLimits;
  getValue: (segment: Segment) => string;
  setValue: (segment: Segment, value: string) => void;
  stepValue: (segment: Segment, direction: 1 | -1) => void;
  isSegmentReadOnly?: (segment: Segment) => boolean;
}

/** Input made of several numbers, such as a date or a time: one number is selected and edited at a time. */
export function useSegmentedInput<Segment extends string>({
  input,
  segments,
  displayValue,
  getRange,
  getLimits,
  getValue,
  setValue,
  stepValue,
  isSegmentReadOnly = () => false,
}: SegmentedInputOptions<Segment>) {
  const activeSegment = shallowRef(segments()[0]) as ShallowRef<Segment>;
  /** Digits typed since the segment became active: the first one replaces its value. */
  let typedDigits = "";
  let isPointerDown = false;

  // After rendering: changing the value of an input moves its cursor.
  watch([activeSegment, () => displayValue(activeSegment.value)], selectActiveSegment, { flush: "post" });

  function selectActiveSegment() {
    const element = input();
    if (element && document.activeElement === element) {
      element.setSelectionRange(...getRange(activeSegment.value));
    }
  }

  function activate(segment: Segment) {
    typedDigits = "";
    activeSegment.value = segment;
    selectActiveSegment();
  }

  function getSibling(offset: 1 | -1): Segment | undefined {
    return segments()[segments().indexOf(activeSegment.value) + offset];
  }

  function activateSibling(offset: 1 | -1) {
    activate(getSibling(offset) ?? activeSegment.value);
  }

  function typeDigit(digit: string) {
    const segment = activeSegment.value;
    if (isSegmentReadOnly(segment)) {
      return;
    }
    typedDigits += digit;
    const { min, max, length } = getLimits(segment);
    const typedNumber = Number(typedDigits);
    const isComplete = typedDigits.length === length || typedNumber * 10 > max;
    const value = isComplete ? Math.min(Math.max(typedNumber, min), max) : typedNumber;

    setValue(segment, `${value}`.padStart(length, "0"));
    if (isComplete) {
      activateSibling(1);
    }
  }

  function clearSegment() {
    const previousSegment = getSibling(-1);
    typedDigits = "";
    if (!getValue(activeSegment.value) && previousSegment) {
      activate(previousSegment);
    }
    if (!isSegmentReadOnly(activeSegment.value)) {
      setValue(activeSegment.value, "");
    }
  }

  function handleInsertText(text: string) {
    text.replace(/\D/g, "").split("").forEach(typeDigit);
    selectActiveSegment();
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    if (event.key === ARROW_LEFT_KEY || event.key === ARROW_RIGHT_KEY) {
      event.preventDefault();
      activateSibling(event.key === ARROW_RIGHT_KEY ? 1 : -1);
    } else if (event.key === ARROW_UP_KEY || event.key === ARROW_DOWN_KEY) {
      event.preventDefault();
      typedDigits = "";
      if (!isSegmentReadOnly(activeSegment.value)) {
        stepValue(activeSegment.value, event.key === ARROW_UP_KEY ? 1 : -1);
      }
    } else if (event.key === BACKSPACE_KEY || event.key === DELETE_KEY) {
      event.preventDefault();
      clearSegment();
    }
  }

  function handleFocus() {
    // With a pointer, the segment is chosen when it is released.
    if (!isPointerDown) {
      waitForNextFrame(selectActiveSegment);
    }
  }

  function handleMouseDown() {
    isPointerDown = true;
  }

  function handleMouseUp() {
    isPointerDown = false;
    const cursor = input()?.selectionStart ?? 0;
    const allSegments = segments();
    const clickedSegment = allSegments.find((segment, index) => {
      const nextSegment = allSegments[index + 1];
      if (!nextSegment) {
        return true;
      }
      const end = getRange(segment)[1];
      return cursor <= end + Math.floor((getRange(nextSegment)[0] - end) / 2);
    });
    activate(clickedSegment ?? allSegments[0]);
  }

  function resetActiveSegment() {
    isPointerDown = false;
    typedDigits = "";
    activeSegment.value = segments()[0];
  }

  return {
    activeSegment,
    handleInsertText,
    handleKeyDown,
    handleFocus,
    handleMouseDown,
    handleMouseUp,
    resetActiveSegment,
  };
}
