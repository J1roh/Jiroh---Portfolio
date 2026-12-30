import catalogue from "./catalogue.json";
import garnier from "./media/placeholder.svg";
import dispatchEmail from "./media/placeholder.svg";
import billfish from "./media/placeholder.svg";
import cannondale from "./media/placeholder.svg";
import gameTheoryEmail from "./media/placeholder.svg";
import gameTheoryEmailPoster from "./media/placeholder.svg";
import nike from "./media/placeholder.svg";
import burger from "./media/placeholder.svg";
import dispatchLaunch from "./media/placeholder.svg";
import dayToGo from "./media/placeholder.svg";
import dayToGoPoster from "./media/placeholder.svg";
import colloquium from "./media/placeholder.svg";
import colloquiumPoster from "./media/placeholder.svg";
import logoSting from "./media/placeholder.svg";
import logoStingPoster from "./media/placeholder.svg";
import billfishReel from "./media/placeholder.svg";
import webSite from "./media/placeholder.svg";
import gameWinners from "./media/placeholder.svg";
import luauCode from "./media/placeholder.svg";
import gameCastle from "./media/placeholder.svg";
import type { CatalogueContent, WorkMedia } from "./types";

/** Media files by the keys catalogue.json uses. Aspect is height / width. */
const files: Record<string, Omit<WorkMedia, "kind" | "label">> = {
  garnier: { src: garnier, aspect: 3906 / 1200 },
  dispatchEmail: { src: dispatchEmail, aspect: 2890 / 1200 },
  billfish: { src: billfish, aspect: 2310 / 600 }, cannondale: { src: cannondale, aspect: 2009 / 600 },
  gameTheoryEmail: { src: gameTheoryEmail, poster: gameTheoryEmailPoster, aspect: 2288 / 600 },
  nike: { src: nike, aspect: 1 }, burger: { src: burger, aspect: 2000 / 1600 },
  dispatchLaunch: { src: dispatchLaunch, aspect: 1232 / 1200 },
  dayToGo: { src: dayToGo, poster: dayToGoPoster, aspect: 720 / 1280 },
  colloquium: { src: colloquium, poster: colloquiumPoster, aspect: 720 / 1280 },
  logoSting: { src: logoSting, poster: logoStingPoster, aspect: 720 / 1280 },
  billfishReel: { src: billfishReel, aspect: 1350 / 1080 }, webSite: { src: webSite, aspect: 900 / 1440 },
  gameWinners: { src: gameWinners, aspect: 1080 / 1920 }, luauCode: { src: luauCode, aspect: 650 / 1060 },
  gameCastle: { src: gameCastle, aspect: 1045 / 1884 },
};

export const catalogueContent: CatalogueContent = {
  ...catalogue,
  items: catalogue.items.map(({ media, ...item }) => ({
    ...item,
    media: media.map(({ kind, key, label }) => {
      const file = files[key];
      if (!file) throw new Error(`catalogue: no media file for "${key}"`);
      return { ...file, kind: kind as WorkMedia["kind"], label };
    }),
  })),
};

/** The still that stands for a piece in grids: its first image, or its first video's poster. */
export function coverOf(item: CatalogueContent["items"][number]): { src: string; label: string } {
  const first = item.media[0];
  return { src: first.kind === "video" ? first.poster ?? "" : first.src, label: first.label };
}
