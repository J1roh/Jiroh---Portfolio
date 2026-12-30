import { conceptsContent } from "@content/index";
import { PageMeta } from "../../components/page-meta";
import { SmartLink } from "../../components/smart-link";
import "./concepts-index.css";

/** /concepts: the three directions as a list, for review. Plain, in the current site's tokens. */
export function ConceptsIndex() {
  const { index } = conceptsContent;
  return (
    <section className="concepts container" aria-labelledby="concepts-title">
      <PageMeta meta={{ title: index.title, description: index.description }} />
      <h1 id="concepts-title" className="concepts__head">{index.head}</h1>
      <p className="concepts__line">{index.line}</p>
      <ul className="concepts__list">
        {index.items.map((item) => (
          <li key={item.slug} className="concepts__item">
            <SmartLink className="concepts__link" href={`/concepts/${item.slug}`}>
              <strong className="concepts__name">{item.name}</strong>
              <span className="concepts__desc">{item.line}</span>
              <span className="concepts__open">{index.open}</span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
