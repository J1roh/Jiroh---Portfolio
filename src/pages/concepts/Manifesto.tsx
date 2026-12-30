import { catalogueContent, conceptsContent } from "@content/index";
import { PageMeta } from "../../components/page-meta";
import { GlyphBackdrop } from "../../effects/glyph-backdrop";
import {
  ManifestoCase, ManifestoClose, ManifestoHero, ManifestoNav, ManifestoRecord, ManifestoStack,
} from "../../features/c-manifesto";
import { fx } from "../../lib/fx/fx";
import { useReducedMotion } from "../../lib/motion/use-reduced-motion";
import { useConcept } from "../../lib/theme/use-concept";
import "../../tokens/concepts/manifesto.css";

/** Concept B, Manifesto: Feature Stack on warm black. Order: poster, stack, case, record, letter close. */
export function Manifesto() {
  useConcept("manifesto");
  const still = useReducedMotion();
  const motion = !still;
  const { manifesto, shared } = conceptsContent;
  const email = catalogueContent.items.find((item) => item.slug === "animated-email")?.media[0];
  if (!email) throw new Error("Manifesto: the catalogue has no animated-email");
  const { play, pause } = catalogueContent.detail;
  return (
    <div data-scheme="manifesto">
      <PageMeta meta={manifesto.meta} />
      <GlyphBackdrop glyphs={manifesto.hero.glyphs} />
      <ManifestoNav shared={shared} />
      <ManifestoHero content={manifesto.hero} shared={shared} motion={fx.cycle && motion} />
      <ManifestoStack content={manifesto.stack} shared={shared} catalogue={catalogueContent} />
      <ManifestoCase content={manifesto.case} email={email} labels={{ play, pause }} motion={fx.loops && motion} />
      <ManifestoRecord content={manifesto.record} shared={shared} />
      <ManifestoClose content={manifesto.close} footer={manifesto.footer} shared={shared} />
    </div>
  );
}
