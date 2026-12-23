import { computed, useAttrs } from "vue";

const CONTAINER_ATTRS = ["class", "style", "title"];

/**
 * For components whose root is a container around a native input:
 * class, style and title go to the container, everything else goes to the input.
 */
export function useContainerAttrs() {
  const attrs = useAttrs();

  const containerAttrs = computed(() => pickAttrs(attrs, (name) => CONTAINER_ATTRS.includes(name)));
  const inputAttrs = computed(() => pickAttrs(attrs, (name) => !CONTAINER_ATTRS.includes(name)));

  return { containerAttrs, inputAttrs };
}

function pickAttrs(attrs: Record<string, unknown>, isPicked: (name: string) => boolean): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => isPicked(name)));
}
