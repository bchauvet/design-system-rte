import { ShallowRef } from 'vue';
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
export declare function useSegmentedInput<Segment extends string>({ input, segments, displayValue, getRange, getLimits, getValue, setValue, stepValue, isSegmentReadOnly, }: SegmentedInputOptions<Segment>): {
    activeSegment: ShallowRef<Segment>;
    handleInsertText: (text: string) => void;
    handleKeyDown: (event: KeyboardEvent) => void;
    handleFocus: () => void;
    handleMouseDown: () => void;
    handleMouseUp: () => void;
    resetActiveSegment: () => void;
};
export {};
