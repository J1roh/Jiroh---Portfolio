import type { ConceptsContent } from "@content/index";

type ManifestoRecordProps = { content: ConceptsContent["manifesto"]["record"]; shared: ConceptsContent["shared"] };

/** The record: every client as a row under the ink bar; agency work carries "via Medialuv"; an unknown year reads TBD. */
export function ManifestoRecord({ content, shared }: ManifestoRecordProps) {
  const [client, what, when] = content.columns;
  return (
    <section className="c-section manifesto-record" aria-labelledby="manifesto-record-title">
      <div className="container">
        <div className="c-head"><h2 id="manifesto-record-title">{content.head}</h2></div>
        <table className="manifesto-table">
          <thead>
            <tr><th scope="col">{client}</th><th scope="col">{what}</th><th scope="col">{when}</th></tr>
          </thead>
          <tbody>
            {shared.record.map((row) => (
              <tr key={row.name}>
                <th scope="row" className="manifesto-table__name">{row.name}</th>
                <td>{row.what}{row.via && <span className="manifesto-table__via"> {shared.viaMedialuv}</span>}</td>
                <td className="c-num">{row.year || <span className="manifesto-table__tbd">{content.tbd}</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
