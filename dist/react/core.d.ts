import type { ForwardRefExoticComponent, ReactElement, ReactNode, RefAttributes, SVGProps } from "react";
import type { Ink, SherbetIconData } from "../index.js";
export interface SherbetHandle { /** Run the hover once. */ play(): void; /** Run the click. */ tap(): void }
/** What can be changed about an icon without drawing it again. */
export interface SherbetSettings {
  /** Pixels, or any CSS length. Matches the text around it if left out. */
  size?: number | string;
  /** Any colour instead of the icon's own. Two make a pair: [on light, on dark]. */
  ink?: Ink;
  /** A second colour, for the tint. */
  tintInk?: Ink;
  /** How strong the tint is, .15 to .65. Drawn at .4. */
  tint?: number;
  /** 1 as drawn, .8 calmer, 1.25 livelier. */
  speed?: number;
  /** Take the text colour instead of the icon's own ink. */
  mono?: boolean;
  /** The livelier light-mode ink, for icons with no words beside them. */
  bright?: boolean;
}
export interface IconProps extends SherbetSettings, Omit<SVGProps<SVGSVGElement>, "ref" | "children" | "speed"> {
  /** Keep moving while something is loading or being worked on. */
  busy?: boolean;
  /** Read aloud. Without one the icon is decoration and hidden from screen readers. */
  label?: string;
}
export type SherbetIcon = ForwardRefExoticComponent<IconProps & RefAttributes<SherbetHandle>>;
/** Any icon by its data, for when you only know which at run time. */
export declare const Sherbet: ForwardRefExoticComponent<IconProps & { icon: SherbetIconData } & RefAttributes<SherbetHandle>>;
/** Settings for every icon inside. An icon's own props win. */
export declare function SherbetProvider(props: SherbetSettings & { children?: ReactNode }): ReactElement;
/** A component from an icon's data. Bundles use it. */
export declare function make(icon: SherbetIconData): SherbetIcon;
