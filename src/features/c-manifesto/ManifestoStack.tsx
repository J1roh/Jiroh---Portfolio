import { useState } from "react";
import { coverOf, type CatalogueContent, type ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type ManifestoStackProps = {
  content: ConceptsContent["manifesto"]["stack"];
  shared: ConceptsContent["shared"];
  catalogue: CatalogueContent;
};

/**
 * Feature Stack: the six crafts as poster-capital rows down the left, the work of the one pointed at or focused
 * printed true colour on the right. Each row links to that craft's lead piece.
 */
export function ManifestoStack({ content, shared, catalogue }: ManifestoStackProps) {
  const [active, setActive] = useState(0);
  const rows = shared.crafts.flatMap((craft) => {
    const item = catalogue.items.find((piece) => piece.craft === craft.label);
    return item ? [{ craft, item, cover: coverOf(item) }] : [];
  });
  const shown = rows[active] ?? rows[0];

  return (
    <section id="crafts" className="c-section manifesto-stack" aria-labelledby="manifesto-stack-title">
      <div className="container">
        <div className="c-head c-head--split">
          <h2 id="manifesto-stack-title">{content.head}</h2>
          {content.line && <p className="c-lead">{content.line}</p>}
        </div>
        <div className="manifesto-stack__grid">
          <ol className="manifesto-stack__list c-rows">
            {rows.map(({ craft, item }, i) => (
              <li key={craft.label}>
                <SmartLink
                  className="manifesto-stack__row" href={`/work/${item.slug}`} data-on={i === active}
                  onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}
                >
                  <span className="manifesto-stack__num c-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="manifesto-stack__craft">{craft.word}</span>
                  <span className="manifesto-stack__piece c-label">{item.title}{item.client ? `, ${item.client}` : ""}</span>
                </SmartLink>
              </li>
            ))}
          </ol>
          {shown && (
            <figure className="manifesto-stack__print c-slot">
              <img src={shown.cover.src} alt={shown.cover.label} loading="lazy" decoding="async" />
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
