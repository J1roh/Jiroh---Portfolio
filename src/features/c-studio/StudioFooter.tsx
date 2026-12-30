import type { ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type StudioFooterProps = { content: ConceptsContent["studio"]["footer"]; shared: ConceptsContent["shared"] };

/** Colophon block: who, where, what it is set in; the real links beside it. */
export function StudioFooter({ content, shared }: StudioFooterProps) {
  return (
    <footer className="studio-footer studio-proof">
      <div className="container studio-footer__row">
        <p className="studio-footer__colophon">
          {shared.name}, {shared.place}. {content.colophon} {shared.note}
        </p>
        <ul className="studio-footer__links">
          {shared.nav.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
          <li><SmartLink href={shared.enquire.href}>{shared.enquire.label}</SmartLink></li>
          <li><a href={`mailto:${shared.email}`}>{shared.email}</a></li>
        </ul>
      </div>
    </footer>
  );
}
