import { RegularIcons, TogglableIcons } from './IconMap';
export type RegularIconIdKey = keyof typeof RegularIcons;
export type TogglableIconIdKey = keyof typeof TogglableIcons;
type IconAppearance = "outlined" | "filled";
export interface IconGlyph {
    viewBox: string;
    content: string;
}
export declare function parseSvg(svg: string): IconGlyph;
/** Returns the glyph if it is already loaded, or an empty one of the same size in the meantime. */
export declare function getGlyph(name: string, appearance?: IconAppearance): IconGlyph;
/** Loads the SVG of a valid icon once; every icon using it is updated when it arrives. */
export declare function loadGlyph(name: string, appearance?: IconAppearance): Promise<void>;
export {};
