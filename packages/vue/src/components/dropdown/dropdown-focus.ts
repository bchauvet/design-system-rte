function getMenuItems(dropdown: HTMLElement): HTMLElement[] {
  return Array.from(dropdown.querySelectorAll<HTMLElement>("li[role^='menuitem']"));
}

function findDropdown(dropdownId: string): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[data-dropdown-id='${CSS.escape(dropdownId)}']`);
}

function focusItem(item: HTMLElement | null | undefined) {
  item?.focus({ preventScroll: true });
}

export function focusSiblingItem(dropdown: HTMLElement, direction: 1 | -1) {
  const items = getMenuItems(dropdown);
  const focusedIndex = items.findIndex((item) => item === document.activeElement);
  if (focusedIndex === -1) {
    focusItem(direction === 1 ? items[0] : items[items.length - 1]);
  } else {
    focusItem(items[(focusedIndex + direction + items.length) % items.length]);
  }
}

export function focusFirstItem(dropdownId: string) {
  const dropdown = findDropdown(dropdownId);
  if (dropdown) {
    focusItem(getMenuItems(dropdown)[0]);
  }
}

/** Focuses the item whose submenu is open. */
export function focusActiveItem(dropdownId: string) {
  focusItem(findDropdown(dropdownId)?.querySelector<HTMLElement>("li[aria-expanded='true']"));
}
