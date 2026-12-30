import type { ConceptsContent } from "@content/index";

type DarkroomSheetProps = { content: ConceptsContent["darkroom"]["sheet"] };

/** The sheet: the facts as ruled pairs, the term in hairline capitals, the value in the body face. */
export function DarkroomSheet({ content }: DarkroomSheetProps) {
  return (
    <section id="crafts" className="c-section darkroom-sheet" aria-labelledby="darkroom-sheet-title">
      <div className="container darkroom-sheet__grid">
        <h2 id="darkroom-sheet-title">{content.head}</h2>
        <dl className="c-rows">
          {content.rows.map(([term, value]) => (
            <div key={term} className="darkroom-sheet__row">
              <dt className="darkroom-sheet__term">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
