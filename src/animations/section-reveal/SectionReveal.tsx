import type { ReactNode } from "react";
import { motion } from "motion/react";
import { readDuration, readEasing } from "../../lib/motion/read-motion-token";

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds after entering view before it moves; stagger a feature's blocks with 0, 0.12, 0.24. */
  delay?: number;
  /** How far below its place it starts, px. */
  rise?: number;
  /** Off: a plain div, shown at once. */
  enabled: boolean;
};

/** Share of the block that must be on screen before it reveals; low so tall sections start early. */
const AMOUNT = 0.2;

/**
 * A section's content fades and rises into place the first time it scrolls into view (motion.dev `whileInView`,
 * checked 2026-11-12), then stays. One reveal per block, never on scroll back, so the page reads calm.
 */
export function SectionReveal({ children, className, delay = 0, rise = 32, enabled }: SectionRevealProps) {
  if (!enabled) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: rise }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: AMOUNT }}
      transition={{ duration: readDuration("reveal"), ease: readEasing("out"), delay }}
    >
      {children}
    </motion.div>
  );
}
