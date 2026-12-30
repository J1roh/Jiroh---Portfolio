import type { ConceptsContent, ImageContent } from "@content/index";
import { AsciiSculpture } from "../../effects/ascii-sculpture";
import { SmartLink } from "../../components/smart-link";

type DarkroomHeroProps = {
  content: ConceptsContent["darkroom"]["hero"];
  shared: ConceptsContent["shared"];
  mark: ImageContent;
  motion: boolean;
};

/** Where the mark sits on the field, as fractions: right of centre, clear of the ledge. */
const PLACEMENT = { x: 0.5, y: 0.1, w: 0.42 };

/**
 * Ledge: the ASCII sculpture fills the first screen as its field, the mark typed in amber over a print-black
 * field of craft names; the head, the line and the actions sit on a hairline ledge across its foot.
 */
export function DarkroomHero({ content, shared, mark, motion }: DarkroomHeroProps) {
  return (
    <section className="darkroom-hero" aria-labelledby="darkroom-title">
      <AsciiSculpture
        className="darkroom-hero__field" src={mark.src} label={content.sculptureLabel} phrase={content.phrase}
        placement={PLACEMENT} cursorLabel="" enabled={motion} theme="dark"
      />
      <div className="container darkroom-hero__ledge">
        <h1 id="darkroom-title" className="darkroom-hero__head">{content.head}</h1>
        <div className="darkroom-hero__side">
          <p className="c-lead">{content.line}</p>
          <div className="c-actions">
            <SmartLink className="c-btn c-btn--primary" href={shared.enquire.href}>{shared.enquire.label}</SmartLink>
            <a className="c-btn" href={shared.seeWork.href}>{shared.seeWork.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
