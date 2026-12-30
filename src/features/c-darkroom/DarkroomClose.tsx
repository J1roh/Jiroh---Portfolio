import type { ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type DarkroomCloseProps = {
  content: ConceptsContent["darkroom"]["close"];
  footer: ConceptsContent["darkroom"]["footer"];
  shared: ConceptsContent["shared"];
};

/**
 * Letter close, which is also the footer: the ask in hairline capitals, the line, the address lit amber and the one
 * action; the sign-off and the links beneath a hairline.
 */
export function DarkroomClose({ content, footer, shared }: DarkroomCloseProps) {
  return (
    <footer className="c-section c-section--l darkroom-close" aria-labelledby="darkroom-close-title">
      <div className="container darkroom-close__letter">
        <h2 id="darkroom-close-title" className="darkroom-close__head">{content.head}</h2>
        {content.line && <p className="c-lead">{content.line}</p>}
        <p className="darkroom-close__address"><a href={`mailto:${shared.email}`}>{shared.email}</a></p>
        <p><SmartLink className="c-btn c-btn--primary" href={shared.enquire.href}>{shared.enquire.label}</SmartLink></p>
      </div>
      <div className="container darkroom-close__sign">
        <p>{shared.name}. {footer.signoff} {shared.note}</p>
        <ul className="darkroom-close__links">
          {shared.nav.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
          <li><SmartLink href={shared.enquire.href}>{shared.enquire.label}</SmartLink></li>
        </ul>
      </div>
    </footer>
  );
}
