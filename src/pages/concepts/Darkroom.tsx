import { brandMark, catalogueContent, conceptsContent } from "@content/index";
import { PageMeta } from "../../components/page-meta";
import {
  DarkroomCase, DarkroomClose, DarkroomHero, DarkroomIndex, DarkroomNav, DarkroomSheet,
} from "../../features/c-darkroom";
import { fx } from "../../lib/fx/fx";
import { useReducedMotion } from "../../lib/motion/use-reduced-motion";
import { useConcept } from "../../lib/theme/use-concept";
import "../../tokens/concepts/darkroom.css";

/** Concept C, Darkroom: Split Studio on print black. Order: ledge hero, plates, index, sheet, letter close. */
export function Darkroom() {
  useConcept("darkroom");
  const motion = !useReducedMotion();
  const { darkroom, shared } = conceptsContent;
  const clips = catalogueContent.items.find((item) => item.slug === "cs180-motion")?.media;
  if (!clips) throw new Error("Darkroom: the catalogue has no cs180-motion");
  return (
    <div data-scheme="darkroom">
      <PageMeta meta={darkroom.meta} />
      <DarkroomNav shared={shared} />
      <DarkroomHero content={darkroom.hero} shared={shared} mark={brandMark} motion={fx.sculpture && motion} />
      <DarkroomCase content={darkroom.case} clips={clips} motion={fx.loops && motion} />
      <DarkroomIndex content={darkroom.index} catalogue={catalogueContent} />
      <DarkroomSheet content={darkroom.sheet} />
      <DarkroomClose content={darkroom.close} footer={darkroom.footer} shared={shared} />
    </div>
  );
}
