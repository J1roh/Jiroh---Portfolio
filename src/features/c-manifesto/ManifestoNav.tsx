import type { ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type ManifestoNavProps = { shared: ConceptsContent["shared"] };

/** Slab: the wordmark in poster capitals left, the section links and the one action right, over the heavy ink bar. */
export function ManifestoNav({ shared }: ManifestoNavProps) {
  return (
    <header className="manifesto-nav">
      <div className="container manifesto-nav__row">
        <SmartLink className="manifesto-nav__brand" href="/concepts/manifesto" aria-label={`${shared.brand}, home`}>{shared.brand}</SmartLink>
        <nav aria-label="Sections">
          <ul className="manifesto-nav__links">
            {shared.nav.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
          </ul>
        </nav>
        <SmartLink className="c-btn manifesto-nav__action" href={shared.enquire.href}>{shared.enquire.label}</SmartLink>
      </div>
    </header>
  );
}
