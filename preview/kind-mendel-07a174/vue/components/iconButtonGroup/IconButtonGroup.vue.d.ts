import { IconButtonGroupSelectionMode, IconButtonItem } from '@design-system-rte/core/components/icon-button-group/icon-button-group.interface';
import { TooltipProps } from '@design-system-rte/core/components/tooltip/tooltip.interface';
interface IconButtonGroupProps {
    iconButtons: IconButtonItem[];
    selectionMode: IconButtonGroupSelectionMode;
    /** Selected button in the single modes, to bind with `v-model:selected-id`. */
    selectedId?: string | null;
    defaultSelectedId?: string | null;
    /** Selected buttons in the multiple mode, to bind with `v-model:selected-ids`. */
    selectedIds?: readonly string[];
    defaultSelectedIds?: readonly string[];
    isDisabled?: boolean;
    orientation?: "horizontal" | "vertical";
    tooltipPosition?: TooltipProps["position"];
    isCompact?: boolean;
    appearance?: "brand" | "neutral";
    ariaLabel?: string;
}
declare const _default: import('vue').DefineComponent<IconButtonGroupProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:selectedId": (selectedId: string | null) => any;
    "update:selectedIds": (selectedIds: string[]) => any;
}, string, import('vue').PublicProps, Readonly<IconButtonGroupProps> & Readonly<{
    "onUpdate:selectedId"?: ((selectedId: string | null) => any) | undefined;
    "onUpdate:selectedIds"?: ((selectedIds: string[]) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;
