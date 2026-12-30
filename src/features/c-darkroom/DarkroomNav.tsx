import type { ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type DarkroomNavProps = { shared: ConceptsContent["shared"] };

/** Edge-aligned: the wordmark on the left edge, the links and the one action on the right, no rule, over the field. */
export function DarkroomNav({ shared }: DarkroomNavProps) {
  return (
    <header className="darkroom-nav">
      <div className="container darkroom-nav__row">
        <SmartLink className="darkroom-nav__brand" href="/concepts/darkroom" aria-label={`${shared.brand}, home`}>{shared.brand}</SmartLink>
        <nav aria-label="Sections">
          <ul className="darkroom-nav__links">
            {shared.nav.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
          </ul>
        </nav>
        <SmartLink className="c-btn darkroom-nav__action" href={shared.enquire.href}>{shared.enquire.label}</SmartLink>
      </div>
    </header>
  );
}
