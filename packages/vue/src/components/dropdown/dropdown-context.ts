import { DropdownManager } from "@design-system-rte/core/components/dropdown/DropdownManager";
import { inject, onScopeDispose, provide, ref, type InjectionKey } from "vue";

export interface DropdownContext {
  dropdownId: string;
  parentId?: string;
  overlayLevel: () => "low" | "high";
  isAutoClosed: () => boolean;
  /** Closes the whole menu, from any submenu. */
  closeRoot: () => void;
  /** Gives the focus back to the button that opens the whole menu. */
  focusRootTrigger: () => void;
  /** The menu completes a field, such as a search field. */
  isRootTriggerField: () => boolean;
}

const DROPDOWN_CONTEXT: InjectionKey<DropdownContext> = Symbol("dropdown-context");

export function provideDropdownContext(context: DropdownContext) {
  provide(DROPDOWN_CONTEXT, context);
}

export function useDropdownContext(): DropdownContext | undefined {
  return inject(DROPDOWN_CONTEXT, undefined);
}

/** Open state of a submenu, held by the DropdownManager of the core package. */
export function useSubmenuState(dropdownId: string) {
  const isOpen = ref(DropdownManager.isOpen(dropdownId));
  const unsubscribe = DropdownManager.subscribe(dropdownId, () => {
    isOpen.value = DropdownManager.isOpen(dropdownId);
  });
  onScopeDispose(unsubscribe);

  return { isOpen, open: () => DropdownManager.open(dropdownId) };
}
