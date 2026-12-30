import work from "./work.json";
import billfish from "./media/placeholder.svg";
import nike from "./media/placeholder.svg";
import dayToGoPoster from "./media/placeholder.svg";
import colloquiumPoster from "./media/placeholder.svg";
import luauCode from "./media/placeholder.svg";
import webSite from "./media/placeholder.svg";
import type { ContactContent, StatementContent, FooterContent } from "./types";

export const contactContent: ContactContent = work.contact;
export const footerContent: FooterContent = work.footer;

/** Hero backdrops by craft, in work.json order. Aspect is height / width. */
const craftFiles = [
  { src: billfish, aspect: 2310 / 600 },
  { src: nike, aspect: 1 },
  { src: dayToGoPoster, aspect: 720 / 1280 },
  { src: colloquiumPoster, aspect: 720 / 1280 },
  { src: webSite, aspect: 900 / 1440 },
  { src: luauCode, aspect: 650 / 1060 },
];
export const statementContent: StatementContent = {
  ...work.statement,
  crafts: work.statement.crafts.map(({ label, word, visualLabel }, i) => {
    const file = craftFiles[i];
    return { label, word, visual: file ? { ...file, label: visualLabel } : undefined };
  }),
};
