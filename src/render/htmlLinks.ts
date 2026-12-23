import type { AppContext } from "../scenes/scene.ts";
import { SCREEN_H, SCREEN_W } from "./theme.ts";

/**
 * The links of the title screen. They are real <a> elements from index.html, because search engines and screen
 * readers don't see anything drawn on the canvas. Call `sync()` every frame so they follow window resizes.
 */
export class HtmlLinks {
  private readonly nav: HTMLElement;

  constructor(private readonly app: AppContext) {
    const nav = app.overlay.querySelector<HTMLElement>("#links");
    if (!nav) throw new Error('Missing <nav id="links">');
    this.nav = nav;
    nav.hidden = false;
  }

  /** The nav covers the whole scene; style.css places the links in it with --px, one logical pixel. */
  sync(): void {
    const box = this.app.toCss({ x: 0, y: 0, w: SCREEN_W, h: SCREEN_H });
    const style = this.nav.style;
    style.left = `${box.left}px`;
    style.top = `${box.top}px`;
    style.width = `${box.width}px`;
    style.height = `${box.height}px`;
    style.setProperty("--px", `${box.scale}px`);
  }

  dispose(): void {
    this.nav.hidden = true;
  }
}
