import type { SherbetIconData } from "./index.js";
/** Make icons available to <sherbet-icon name="…">. Tags already on the page draw as soon as theirs is registered. */
export declare function register(...icons: (SherbetIconData | SherbetIconData[])[]): void;
export declare class SherbetIcon extends HTMLElement {
  /** Run the hover once. */
  play(): void;
  /** Run the click. */
  tap(): void;
}
declare global { interface HTMLElementTagNameMap { "sherbet-icon": SherbetIcon } }
