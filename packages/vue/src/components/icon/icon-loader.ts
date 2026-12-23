import { shallowReactive } from "vue";

import { RegularIcons, TogglableIcons } from "./IconMap";

export type RegularIconIdKey = keyof typeof RegularIcons;
export type TogglableIconIdKey = keyof typeof TogglableIcons;

type IconAppearance = "outlined" | "filled";
type SvgLoader = () => Promise<{ default: string }>;

export interface IconGlyph {
  viewBox: string;
  content: string;
}

const EMPTY_GLYPH: IconGlyph = { viewBox: "0 0 20 20", content: "" };

const glyphs = shallowReactive(new Map<string, IconGlyph>());
const pendingKeys = new Set<string>();

function isTogglable(name: string): name is TogglableIconIdKey {
  return name in TogglableIcons;
}

function getGlyphKey(name: string, appearance?: IconAppearance): string {
  return isTogglable(name) ? `${name}:${appearance === "filled" ? "filled" : "outlined"}` : name;
}

function getLoader(name: string, appearance?: IconAppearance): SvgLoader {
  if (isTogglable(name)) {
    return TogglableIcons[name][appearance === "filled" ? "filled" : "outlined"];
  }
  return RegularIcons[name as RegularIconIdKey];
}

export function parseSvg(svg: string): IconGlyph {
  const [, attributes = "", content = ""] = svg.match(/<svg([^>]*)>([\s\S]*)<\/svg>/) ?? [];
  const viewBox = attributes.match(/viewBox="([^"]*)"/)?.[1] ?? EMPTY_GLYPH.viewBox;
  return { viewBox, content: content.trim() };
}

/** Returns the glyph if it is already loaded, or an empty one of the same size in the meantime. */
export function getGlyph(name: string, appearance?: IconAppearance): IconGlyph {
  return glyphs.get(getGlyphKey(name, appearance)) ?? EMPTY_GLYPH;
}

/** Loads the SVG of a valid icon once; every icon using it is updated when it arrives. */
export async function loadGlyph(name: string, appearance?: IconAppearance): Promise<void> {
  const key = getGlyphKey(name, appearance);
  if (glyphs.has(key) || pendingKeys.has(key)) {
    return;
  }

  pendingKeys.add(key);
  try {
    const { default: svg } = await getLoader(name, appearance)();
    glyphs.set(key, parseSvg(svg));
  } catch (error) {
    console.warn(`Icon: Failed to load icon "${name}".`, error);
  } finally {
    pendingKeys.delete(key);
  }
}
