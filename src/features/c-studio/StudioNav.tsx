import type { ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type StudioNavProps = { shared: ConceptsContent["shared"] };

/** Masthead: the wordmark large and centred over an ink rule, the section links left, the one action right. */
export function StudioNav({ shared }: StudioNavProps) {
  return (
    <header className="studio-nav studio-proof">
      <div className="container studio-nav__row">
        <nav aria-label="Sections">
          <ul className="studio-nav__links">
            {shared.nav.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
          </ul>
        </nav>
        <SmartLink className="studio-nav__brand" href="/concepts/studio" aria-label={`${shared.brand}, home`}>{shared.brand}</SmartLink>
        <div className="studio-nav__action">
          <SmartLink className="c-btn" href={shared.enquire.href}>{shared.enquire.label}</SmartLink>
        </div>
      </div>
    </header>
  );
}
