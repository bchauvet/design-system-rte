import { defineComponent, h, ref } from "vue";

/** Router that keeps its address in memory, with a link that has the same contract as RouterLink. */
export function createMockRouter(initialPath: string) {
  const path = ref(initialPath);

  const RouterLink = defineComponent({
    props: { to: { type: String, required: true } },
    setup:
      (props, { slots }) =>
      () =>
        h(
          "a",
          {
            href: props.to,
            onClick: (event: MouseEvent) => {
              event.preventDefault();
              path.value = props.to;
            },
          },
          slots.default?.(),
        ),
  });

  return { path, RouterLink };
}
