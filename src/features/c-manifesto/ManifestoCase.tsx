import type { ConceptsContent, WorkMedia } from "@content/index";
import { LoopVideo } from "../../components/loop-video";
import { SmartLink } from "../../components/smart-link";

type ManifestoCaseProps = {
  content: ConceptsContent["manifesto"]["case"];
  email: WorkMedia;
  labels: { pause: string; play: string };
  motion: boolean;
};

/** One piece opened: the Game Theory Tables email playing at its sent width on the right, the head and the link left. */
export function ManifestoCase({ content, email, labels, motion }: ManifestoCaseProps) {
  return (
    <section id="work" className="c-section manifesto-case" aria-labelledby="manifesto-case-title">
      <div className="container manifesto-case__grid">
        <div className="manifesto-case__text">
          <h2 id="manifesto-case-title">{content.head}</h2>
          {content.line && <p className="c-lead">{content.line}</p>}
          <p><SmartLink className="c-btn" href={content.open.href}>{content.open.label}</SmartLink></p>
        </div>
        <LoopVideo
          className="manifesto-case__email" src={email.src} poster={email.poster ?? ""} label={email.label}
          labels={labels} enabled={motion}
        />
      </div>
    </section>
  );
}
