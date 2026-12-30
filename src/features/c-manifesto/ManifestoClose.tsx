import type { ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type ManifestoCloseProps = {
  content: ConceptsContent["manifesto"]["close"];
  footer: ConceptsContent["manifesto"]["footer"];
  shared: ConceptsContent["shared"];
};

/**
 * Letter close, which is also the footer: the ask at poster size, the line, the address and the one red action;
 * then the sign-off with the name, the place and the links, under the ink bar.
 */
export function ManifestoClose({ content, footer, shared }: ManifestoCloseProps) {
  return (
    <footer className="c-section c-section--l manifesto-close" aria-labelledby="manifesto-close-title">
      <div className="container manifesto-close__letter">
        <h2 id="manifesto-close-title" className="manifesto-close__head">{content.head}</h2>
        {content.line && <p className="c-lead">{content.line}</p>}
        <p className="manifesto-close__address"><a href={`mailto:${shared.email}`}>{shared.email}</a></p>
        <p><SmartLink className="c-btn c-btn--primary" href={shared.enquire.href}>{shared.enquire.label}</SmartLink></p>
      </div>
      <div className="container manifesto-close__sign">
        <p>{shared.name}. {footer.signoff} {shared.note}</p>
        <ul className="manifesto-close__links">
          {shared.nav.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
          <li><SmartLink href={shared.enquire.href}>{shared.enquire.label}</SmartLink></li>
        </ul>
      </div>
    </footer>
  );
}
