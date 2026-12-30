import { brandMark, catalogueContent, conceptsContent, servicesContent, toolsContent, workContent } from "@content/index";
import { PageMeta } from "../../components/page-meta";
import {
  StudioCase, StudioClose, StudioCrafts, StudioDesk, StudioFooter, StudioHero, StudioNav, StudioWork,
} from "../../features/c-studio";
import { fx } from "../../lib/fx/fx";
import { useReducedMotion } from "../../lib/motion/use-reduced-motion";
import { useConcept } from "../../lib/theme/use-concept";
import "../../tokens/concepts/studio.css";

/** Concept A, Studio: Bento Grid shape on proof paper. Order: hero, bento, case, crafts, desk, close, colophon. */
export function Studio() {
  useConcept("studio");
  const still = useReducedMotion();
  const { studio, shared } = conceptsContent;
  const phrase = shared.crafts.map((craft) => craft.word.toUpperCase()).join(" ") + " ";
  const garnier = catalogueContent.items.find((item) => item.slug === "garnier-emails");
  if (!garnier) throw new Error("Studio: the catalogue has no garnier-emails");
  return (
    <div data-scheme="studio">
      <PageMeta meta={studio.meta} />
      <StudioNav shared={shared} />
      <StudioHero content={studio.hero} shared={shared} mark={brandMark} phrase={phrase} motion={fx.sculpture && !still} />
      <StudioWork content={studio.work} work={workContent} />
      <StudioCase content={studio.case} email={garnier.media[0]} />
      <StudioCrafts content={studio.crafts} services={servicesContent} />
      <StudioDesk content={studio.desk} shared={shared} tools={toolsContent} />
      <StudioClose content={studio.close} shared={shared} />
      <StudioFooter content={studio.footer} shared={shared} />
    </div>
  );
}
