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
export declare function provideDropdownContext(context: DropdownContext): void;
export declare function useDropdownContext(): DropdownContext | undefined;
/** Open state of a submenu, held by the DropdownManager of the core package. */
export declare function useSubmenuState(dropdownId: string): {
    isOpen: import('vue').Ref<boolean, boolean>;
    open: () => void;
};
