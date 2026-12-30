import type { ConceptsContent, ServicesContent } from "@content/index";

type StudioCraftsProps = { content: ConceptsContent["studio"]["crafts"]; services: ServicesContent };

/** What I make, as Rows: six crafts under an ink rule, the title left, its one line right. */
export function StudioCrafts({ content, services }: StudioCraftsProps) {
  return (
    <section id="crafts" className="c-section studio-crafts" aria-labelledby="studio-crafts-title">
      <div className="container">
        <div className="c-head"><h2 id="studio-crafts-title">{content.head}</h2></div>
        <ul className="c-rows">
          {services.items.map((row) => (
            <li key={row.title} className="studio-craft">
              <h3 className="studio-craft__title">{row.title}</h3>
              <p className="studio-craft__line">{row.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
