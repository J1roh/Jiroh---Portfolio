import type { ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type StudioCloseProps = { content: ConceptsContent["studio"]["close"]; shared: ConceptsContent["shared"] };

/** The close (Statement): the ask, the address set large in the display face, the one action beside it. */
export function StudioClose({ content, shared }: StudioCloseProps) {
  return (
    <section className="c-section c-section--l studio-close" aria-labelledby="studio-close-title">
      <div className="container">
        <h2 id="studio-close-title" className="studio-close__head">{content.head}</h2>
        <p className="c-lead">{content.line}</p>
        <p className="studio-close__address"><a href={`mailto:${shared.email}`}>{shared.email}</a></p>
        <p><SmartLink className="c-btn c-btn--primary" href={shared.enquire.href}>{shared.enquire.label}</SmartLink></p>
      </div>
    </section>
  );
}
