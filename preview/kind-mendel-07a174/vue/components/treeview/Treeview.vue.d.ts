import { TreeviewOpenChangeEvent } from '@design-system-rte/core/components/treeview/treeview-item.interface';
import { TreeviewProps as CoreTreeviewProps } from '@design-system-rte/core/components/treeview/treeview.interface';
type TreeviewCallback = "onSelectionChange" | "onCheckedIdsChange";
type __VLS_Props = Omit<CoreTreeviewProps, "selectedId" | TreeviewCallback>;
type __VLS_PublicProps = {
    "selectedId"?: string;
    "checkedIds"?: string[];
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:selectedId": (value: string) => any;
    openChange: (event: TreeviewOpenChangeEvent) => any;
    "update:checkedIds": (value: string[]) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:selectedId"?: ((value: string) => any) | undefined;
    onOpenChange?: ((event: TreeviewOpenChangeEvent) => any) | undefined;
    "onUpdate:checkedIds"?: ((value: string[]) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    tree: HTMLUListElement;
}, HTMLUListElement>;
export default _default;
