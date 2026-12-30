import { useState } from "react";
import { coverOf, type CatalogueContent, type ConceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type DarkroomIndexProps = { content: ConceptsContent["darkroom"]["index"]; catalogue: CatalogueContent };

/**
 * Every piece as a ruled index on seven columns; the row pointed at or focused is printed on the right, under the
 * amber safelight. Each title links to its piece.
 */
export function DarkroomIndex({ content, catalogue }: DarkroomIndexProps) {
  const [active, setActive] = useState(0);
  const [piece, client, craft] = content.columns;
  const shown = catalogue.items[active] ?? catalogue.items[0];
  const cover = shown ? coverOf(shown) : null;

  return (
    <section id="work" className="c-section darkroom-index" aria-labelledby="darkroom-index-title">
      <div className="container">
        <div className="c-head c-head--split">
          <h2 id="darkroom-index-title">{content.head}</h2>
          {content.line && <p className="c-lead">{content.line}</p>}
        </div>
        <div className="darkroom-index__grid">
          <table className="darkroom-table">
            <thead><tr><th scope="col">{piece}</th><th scope="col">{client}</th><th scope="col">{craft}</th></tr></thead>
            <tbody>
              {catalogue.items.map((item, i) => (
                <tr key={item.slug} data-on={i === active} onPointerEnter={() => setActive(i)}>
                  <th scope="row">
                    <SmartLink href={`/work/${item.slug}`} onFocus={() => setActive(i)}>{item.title}</SmartLink>
                  </th>
                  <td>{item.client}</td>
                  <td>{item.craft}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {cover && (
            <figure className="darkroom-index__print c-slot">
              <img src={cover.src} alt={cover.label} loading="lazy" decoding="async" />
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
