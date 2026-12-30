import type { ConceptsContent, ToolsContent } from "@content/index";

type StudioDeskProps = { content: ConceptsContent["studio"]["desk"]; shared: ConceptsContent["shared"]; tools: ToolsContent };

/**
 * Where it is (Split): the place and how work moves on the left; the tools as a list by group on the right.
 * The desk photograph joins the left column once the owner's file lands (slot named in the handoff).
 */
export function StudioDesk({ content, shared, tools }: StudioDeskProps) {
  return (
    <section className="c-section studio-desk" aria-labelledby="studio-desk-title">
      <div className="container studio-desk__grid">
        <div className="studio-desk__text">
          <h2 id="studio-desk-title">{content.head}</h2>
          <p className="c-lead">{content.line}</p>
          <p className="studio-desk__reply">{shared.reply}</p>
        </div>
        <dl className="studio-tools c-rows" aria-label={content.toolsHead}>
          {tools.groups.map((group) => (
            <div key={group.title} className="studio-tools__row">
              <dt className="studio-tools__group">{group.title}</dt>
              <dd className="studio-tools__names">{group.tools.map(([, name]) => name).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
