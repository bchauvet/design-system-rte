import { CSSProperties, Ref } from 'vue';
type IndicatorPosition = "bottom" | "center" | "left";
interface IndicatorBox {
    left: number;
    top?: number;
    width?: number;
    height?: number;
}
/**
 * Position of the mark that follows the selected element of a container, such as the line under the
 * selected tab. The mark stays where it is when the selected element is missing or disabled.
 */
export declare function useSelectedIndicator(container: Readonly<Ref<HTMLElement | null>>, selectedId: () => string | undefined, position: () => IndicatorPosition): {
    indicator: Ref<{
        left: number;
        top?: number | undefined;
        width?: number | undefined;
        height?: number | undefined;
    }, IndicatorBox | {
        left: number;
        top?: number | undefined;
        width?: number | undefined;
        height?: number | undefined;
    }>;
    updateIndicator: () => void;
};
export declare function toIndicatorStyle({ left, top, width, height }: IndicatorBox): CSSProperties;
export {};
