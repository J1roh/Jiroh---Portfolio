import { Outlet, useLocation } from "react-router";
import { conceptsContent } from "@content/index";
import { SmartLink } from "../../components/smart-link";
import { fx } from "../../lib/fx/fx";
import { useReducedMotion } from "../../lib/motion/use-reduced-motion";
import { useRouteScroll } from "../../lib/router/use-route-scroll";
import { useSmoothScroll } from "../../lib/scroll/use-smooth-scroll";
import "../../tokens/concepts/concept-base.css";

/** The concepts' display faces, from Google Fonts for the concepts only; the chosen direction self-hosts its face. */
const FONTS = "https://fonts.googleapis.com/css2?family=Hedvig+Letters+Serif:opsz@12..24&family=Anton&family=Sofia+Sans+Extra+Condensed:wght@200;400&display=swap";

/**
 * The frame the three redesign concepts share: no site chrome (each concept draws its own nav and footer), the
 * display fonts, smooth scroll, and a small switcher between concepts for review. Not part of any concept's design.
 */
export function ConceptsLayout() {
  const still = useReducedMotion();
  const { pathname } = useLocation();
  useSmoothScroll(fx.smooth && !still);
  useRouteScroll();
  const { index } = conceptsContent;

  return (
    <>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONTS} />
      <main id="main"><Outlet /></main>
      <nav className="concept-switch" aria-label="Concepts">
        <SmartLink href="/concepts" aria-current={pathname === "/concepts" ? "page" : undefined}>{index.back}</SmartLink>
        {index.items.map((item) => (
          <SmartLink
            key={item.slug} href={`/concepts/${item.slug}`}
            aria-current={pathname === `/concepts/${item.slug}` ? "page" : undefined}
            aria-label={item.name}
          >
            {item.name.slice(0, 1)}
          </SmartLink>
        ))}
      </nav>
    </>
  );
}
