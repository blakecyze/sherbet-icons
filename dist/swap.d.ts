import type { SherbetIconData } from "./index.js";
export interface SwapOptions { /** The colour for each icon. Its own if left out; () => "inherit" takes the text's. */ ink?: (icon: SherbetIconData) => string; change?: (index: number) => void }
/** Two states of one button: clicking host turns one icon into the other inside el. */
export declare function swap(host: HTMLElement, el: HTMLElement, icons: [SherbetIconData, SherbetIconData], options?: SwapOptions): { set(index: number): void; toggle(): void; readonly on: number; unbind(): void };
/** One icon moving through the states of a job. Set by name or by place. */
export declare function states(el: HTMLElement, icons: SherbetIconData[], options?: SwapOptions): { set(to: string | number): void; readonly on: string; unbind(): void };
export declare const PAIRS: [string, string][];
