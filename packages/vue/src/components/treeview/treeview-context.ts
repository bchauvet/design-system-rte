import type { TreeviewItemProps } from "@design-system-rte/core/components/treeview/treeview-item.interface";
import { inject, provide, type InjectionKey } from "vue";

/** What the tree shares with its items, whatever their depth. */
export interface TreeviewContext {
  isCompact: () => boolean;
  selectedId: () => string | undefined;
  checkedIds: () => ReadonlySet<string>;
  select: (id: string) => void;
  toggleChecked: (item: TreeviewItemProps) => void;
  changeOpen: (id: string, isOpen: boolean) => void;
}

const TREEVIEW_CONTEXT: InjectionKey<TreeviewContext> = Symbol("treeview-context");

export function provideTreeviewContext(context: TreeviewContext) {
  provide(TREEVIEW_CONTEXT, context);
}

export function useTreeviewContext(): TreeviewContext {
  const context = inject(TREEVIEW_CONTEXT);
  if (!context) {
    throw new Error("TreeviewItem component must be used within a Treeview");
  }
  return context;
}
