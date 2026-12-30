import type { CSSProperties } from "react";
import type { ConceptsContent, ImageContent } from "@content/index";
import { AsciiSculpture } from "../../effects/ascii-sculpture";
import { SmartLink } from "../../components/smart-link";

type StudioHeroProps = {
  content: ConceptsContent["studio"]["hero"];
  shared: ConceptsContent["shared"];
  mark: ImageContent;
  /** The field's glyph text: the six crafts. */
  phrase: string;
  motion: boolean;
};

/** Where the mark sits on its field, as fractions; studio.css draws the ink mark and the guides from the same numbers. */
const PLACEMENT = { x: 0.22, y: 0.12, w: 0.56 };

/**
 * Corridor hero: one centred column. The field of craft names typed in faint glyphs with the mark's shape typed
 * into it, the mark itself printed solid in ink over it (the PNG as a mask), two orange guides at its cap and base
 * with their readouts, then the head, one line and the two actions.
 */
export function StudioHero({ content, shared, mark, phrase, motion }: StudioHeroProps) {
  const [cap, base, box] = content.guides;
  return (
    <section className="studio-hero studio-proof" aria-labelledby="studio-title">
      <div className="container">
        <div className="studio-hero__column">
          <figure className="studio-mark studio-crop" style={{ "--mark-src": `url(${mark.src})` } as CSSProperties}>
            <AsciiSculpture
              className="studio-mark__field" src={mark.src} label={content.markLabel} phrase={phrase}
              placement={PLACEMENT} cursorLabel="" enabled={motion} theme="light"
            />
            <span className="studio-mark__ink" aria-hidden="true" />
            <span className="studio-guide studio-guide--cap" aria-hidden="true"><span className="studio-guide__label">{cap}</span></span>
            <span className="studio-guide studio-guide--base" aria-hidden="true"><span className="studio-guide__label">{base}</span></span>
            <figcaption className="studio-mark__readout">{box}: 1702 × 1068 px, 1 to 0.63</figcaption>
          </figure>
          <div className="studio-hero__text">
            <h1 id="studio-title" className="studio-hero__head">{content.head}</h1>
            <p className="c-lead studio-hero__line">{content.line}</p>
            <div className="c-actions">
              <SmartLink className="c-btn c-btn--primary" href={shared.enquire.href}>{shared.enquire.label}</SmartLink>
              <a className="c-btn" href={shared.seeWork.href}>{shared.seeWork.label}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
