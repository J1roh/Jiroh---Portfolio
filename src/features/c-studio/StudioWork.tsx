import type { ConceptsContent, WorkContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type StudioWorkProps = { content: ConceptsContent["studio"]["work"]; work: WorkContent };

/** The bento's spans by slug: columns and rows on the twelve-column grid; the Garnier email leads, three rows tall. */
const SPANS: Record<string, string> = {
  "garnier-emails": "1 / 5 / 4 / 1", "reels-and-video": "1 / 9 / 3 / 5", "dispatch-launch": "1 / 13 / 2 / 9",
  "cs180-motion": "2 / 13 / 3 / 9", "websites": "3 / 9 / 4 / 5", "game-development": "3 / 13 / 4 / 9",
};

/** Bento: six pieces of work as crop-marked prints in mixed spans, each with its title and client beneath. */
export function StudioWork({ content, work }: StudioWorkProps) {
  return (
    <section id="work" className="c-section studio-work" aria-labelledby="studio-work-title">
      <div className="container">
        <div className="c-head c-head--split">
          <h2 id="studio-work-title">{content.head}</h2>
          <p className="c-lead">{content.line}</p>
        </div>
        <ul className="studio-bento">
          {work.items.map((card) => (
            <li key={card.slug} className="studio-tile" style={{ gridArea: SPANS[card.slug] }}>
              <SmartLink className="studio-tile__link" href={card.href}>
                <span className="studio-tile__print studio-crop">
                  <img src={card.image.src} alt={card.image.label} loading="lazy" decoding="async" />
                </span>
                <span className="studio-tile__caption">
                  <strong className="studio-tile__title">{card.title}</strong>
                  <span className="c-label">{card.sub}</span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
        <p className="studio-work__all"><SmartLink href={content.all.href}>{content.all.label}</SmartLink></p>
      </div>
    </section>
  );
}
