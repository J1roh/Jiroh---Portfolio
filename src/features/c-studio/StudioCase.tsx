import { useRef, useState, type CSSProperties } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import type { ConceptsContent, WorkMedia } from "@content/index";
import { SmartLink } from "../../components/smart-link";

type StudioCaseProps = { content: ConceptsContent["studio"]["case"]; email: WorkMedia };

/** Where the sheet's window sits on the email at each step: arrives and opens at the top, reading halfway, the last line at the foot. */
const READ = [0, 0, 50, 100];

/**
 * One email from notification to open (Split): the facts and the four steps on the left, held in view; on the right the
 * lock-screen slip it arrives as, then the Garnier email on its sheet at sent width, the orange redline reading the ratio.
 * Scrolling past the proof walks the steps and slides the sheet's window down the email to the last line.
 */
export function StudioCase({ content, email }: StudioCaseProps) {
  const proof = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: proof, offset: ["start center", "end center"] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(Math.min(content.steps.length - 1, Math.max(0, Math.floor(p * content.steps.length)))));
  const pad = (n: number) => String(n).padStart(2, "0");
  const { notice } = content;

  return (
    <section className="c-section studio-case" aria-labelledby="studio-case-title">
      <div className="container studio-case__grid">
        <div className="studio-case__text">
          <h2 id="studio-case-title">{content.head}</h2>
          <p className="c-lead">{content.line}</p>
          <ol className="studio-steps c-rows">
            {content.steps.map((s, i) => (
              <li key={s} className="studio-steps__row" data-on={i === step} aria-current={i === step ? "step" : undefined}>
                <span className="studio-steps__num">{pad(i + 1)}</span>{s}
              </li>
            ))}
          </ol>
          <dl className="studio-sheet c-rows">
            {content.sheet.map(([term, value]) => (
              <div key={term} className="studio-sheet__row">
                <dt className="c-label">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p><SmartLink className="c-btn" href={content.open.href}>{content.open.label}</SmartLink></p>
        </div>
        <figure ref={proof} className="studio-case__proof">
          <div className="studio-notice" data-on={step === 0}>
            <p className="c-label">{notice.label}</p>
            <div className="studio-notice__card">
              <span className="studio-notice__badge" aria-hidden="true">{notice.initials}</span>
              <p className="studio-notice__top"><strong>{notice.brand}</strong><span className="c-label">{notice.now}</span></p>
              <p className="studio-notice__subject">{notice.subject}</p>
            </div>
          </div>
          <span className="studio-case__sheet studio-crop" style={{ "--read": `${READ[step] ?? 0}%` } as CSSProperties}>
            <img src={email.src} alt={email.label} loading="lazy" decoding="async" width={600} height={Math.round(600 * email.aspect)} />
          </span>
          <span className="studio-redline" aria-hidden="true"><span className="studio-redline__label">1 to {email.aspect.toFixed(2)}</span></span>
        </figure>
      </div>
    </section>
  );
}
