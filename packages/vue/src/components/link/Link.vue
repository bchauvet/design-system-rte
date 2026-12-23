<script setup lang="ts">
import { appendExternalLinkHint, EXTERNAL_LINK_HINT } from "@design-system-rte/core/components/link/link.constants";
import type { LinkProps as CoreLinkProps } from "@design-system-rte/core/components/link/link.interface";
import { computed, useAttrs, type StyleValue } from "vue";

import { resolveLink, useNavigationLinkComponent, type LinkComponent } from "../../provider/navigation";
import Icon from "../icon/Icon.vue";

import style from "./Link.module.scss";

interface LinkProps extends CoreLinkProps {
  href?: string;
  /** Link component of the router for this link only. Takes precedence over NavigationProvider. */
  customLinkComponent?: LinkComponent;
  ariaLabel?: string;
}

const { label, href, subtle, externalLink, reverse, customLinkComponent, ariaLabel } = defineProps<LinkProps>();

const attrs = useAttrs();
const contextLinkComponent = useNavigationLinkComponent();

const link = computed(() => resolveLink(href, customLinkComponent ?? contextLinkComponent.value));
const maxWidth = computed(() => getMaxWidth(attrs.style as StyleValue));

const resolvedAriaLabel = computed(() =>
  ariaLabel !== undefined && externalLink ? appendExternalLinkHint(ariaLabel) : ariaLabel,
);

// The label is truncated when the parent gives a max-width to the link. Vue has already parsed
// a static `style="max-width: 120px"` into an object, with its original property name.
function getMaxWidth(styleValue: StyleValue): string | undefined {
  if (!styleValue || typeof styleValue !== "object" || Array.isArray(styleValue)) {
    return undefined;
  }
  const { maxWidth, "max-width": kebabMaxWidth } = styleValue as Record<string, string | undefined>;
  return maxWidth || kebabMaxWidth || undefined;
}
</script>

<template>
  <component
    :is="link.component"
    v-bind="link.target"
    role="link"
    :class="[style.link, { [style.truncate]: maxWidth }]"
    :data-subtle="subtle"
    :target="externalLink ? '_blank' : undefined"
    :rel="externalLink ? 'noopener noreferrer' : undefined"
    :data-reverse="reverse"
    :aria-label="resolvedAriaLabel"
  >
    <span :class="[style.label, { [style.labelTruncate]: maxWidth }]" :style="{ maxWidth }">{{ label }}</span>
    <span v-if="externalLink && ariaLabel === undefined" :class="style['sr-only']">, {{ EXTERNAL_LINK_HINT }}</span>
    <Icon v-if="externalLink" name="external-link" :size="12" :class="style['external-link-icon']" />
  </component>
</template>
