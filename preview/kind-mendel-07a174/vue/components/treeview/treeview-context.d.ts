import { TreeviewItemProps } from '@design-system-rte/core/components/treeview/treeview-item.interface';
/** What the tree shares with its items, whatever their depth. */
export interface TreeviewContext {
    isCompact: () => boolean;
    selectedId: () => string | undefined;
    checkedIds: () => ReadonlySet<string>;
    select: (id: string) => void;
    toggleChecked: (item: TreeviewItemProps) => void;
    changeOpen: (id: string, isOpen: boolean) => void;
}
export declare function provideTreeviewContext(context: TreeviewContext): void;
export declare function useTreeviewContext(): TreeviewContext;
