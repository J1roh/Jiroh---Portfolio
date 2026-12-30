import site from "./site.json";
import logoMark from "./media/logo-mark.png";
import type { ImageContent, SiteContent } from "./types";

export const siteContent: SiteContent = site;
/** logo-mark.png is 1702 × 1068. */
export const brandMark: ImageContent = { src: logoMark, label: "Jiroh logo", aspect: 1068 / 1702 };
export * from "./work";
export * from "./home";
export * from "./catalogue";
export * from "./pages";
export * from "./concepts";
export type * from "./types";
