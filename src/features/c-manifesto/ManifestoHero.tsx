import { useState } from "react";
import type { ConceptsContent } from "@content/index";
import { TimeScramble } from "../../animations/time-scramble";
import { SmartLink } from "../../components/smart-link";
import { useCraftCycle } from "../../lib/motion/use-craft-cycle";

type ManifestoHeroProps = { content: ConceptsContent["manifesto"]["hero"]; shared: ConceptsContent["shared"]; motion: boolean };

/** One craft per 2.4 s, as on Home's statement hero. */
const CYCLE_MS = 2400;

/**
 * Poster: "I make [word] that sell." in capitals at poster size, the one red word scrambling to the next craft.
 * The cycle runs one full round and comes to rest on the first craft; pointing at the poster holds it.
 * Screen readers get the whole sentence once, every craft named.
 */
export function ManifestoHero({ content, shared, motion }: ManifestoHeroProps) {
  const [held, setHeld] = useState(false);
  const words = shared.crafts.map((craft) => craft.word);
  const [done, setDone] = useState(false);
  const { index, tick } = useCraftCycle(words.length, CYCLE_MS, motion && !held && !done);
  if (!done && tick >= words.length) setDone(true);
  const sentence = `${content.lead} ${words.join(", ")} ${content.tail}`;

  return (
    <section className="manifesto-hero" aria-labelledby="manifesto-title" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div className="container manifesto-hero__inner">
        <h1 id="manifesto-title" className="manifesto-hero__poster" aria-label={sentence}>
          <span aria-hidden="true">
            {content.lead}{" "}
            <TimeScramble text={words[index]} glyphs={content.glyphs} play={index} className="manifesto-hero__word" enabled={motion} />
            <br />{content.tail}
          </span>
        </h1>
        <div className="manifesto-hero__foot">
          <p className="c-lead">{content.line}</p>
          <div className="c-actions">
            <SmartLink className="c-btn c-btn--primary" href={shared.enquire.href}>{shared.enquire.label}</SmartLink>
            <a className="c-btn" href={shared.seeWork.href}>{shared.seeWork.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
