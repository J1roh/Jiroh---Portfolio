import type { ConceptsContent, WorkMedia } from "@content/index";
import { LoopVideo } from "../../components/loop-video";

type DarkroomCaseProps = { content: ConceptsContent["darkroom"]["case"]; clips: WorkMedia[]; motion: boolean };

/** Contact sheet: the three CS 180 clips as numbered plates in one row, each a muted loop the visitor can pause. */
export function DarkroomCase({ content, clips, motion }: DarkroomCaseProps) {
  const labels = { pause: content.pause, play: content.play };
  return (
    <section className="c-section darkroom-case" aria-labelledby="darkroom-case-title">
      <div className="container">
        <div className="c-head c-head--split">
          <h2 id="darkroom-case-title">{content.head}</h2>
          {content.line && <p className="c-lead">{content.line}</p>}
        </div>
        <ol className="darkroom-plates">
          {clips.map((clip, i) => (
            <li key={clip.src} className="darkroom-plate">
              <LoopVideo src={clip.src} poster={clip.poster ?? ""} label={clip.label} labels={labels} enabled={motion} />
              <p className="darkroom-plate__label c-num">{content.plates[i]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
