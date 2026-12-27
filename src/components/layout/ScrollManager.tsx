import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { scrollToSection, sections } from "@/lib/sections";

interface SavedPosition {
  y: number;
  /** On the home page: the section in view, and how far into it we were. */
  section?: { id: string; offset: number };
}

/** Scroll position per history entry, so Back/Forward can return to it. */
const positions = new Map<string, SavedPosition>();

function readPosition(): SavedPosition {
  let section: SavedPosition["section"];
  for (const { id } of sections) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= window.innerHeight / 2) {
      section = { id, offset: -top };
    }
  }
  return { y: window.scrollY, section };
}

// Measured from the section rather than the page: sections above may still be
// showing skeletons of a different height when we come back.
function restorePosition({ y, section }: SavedPosition) {
  const el = section && document.getElementById(section.id);
  const top = el
    ? el.getBoundingClientRect().top + window.scrollY + section.offset
    : y;
  window.scrollTo({ top, behavior: "instant" });
}

/**
 * Owns scrolling on navigation:
 *   Back/Forward             → where that page was left
 *   state: { scrollTo: id }  → that home section
 *   anything else            → top of the page
 *
 * Uses "instant" because the CSS smooth-scroll would otherwise animate it.
 */
export function ScrollManager() {
  const { key, state } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";

    const saved = navigationType === "POP" ? positions.get(key) : undefined;
    const target = (state as { scrollTo?: string } | null)?.scrollTo;
    if (saved) restorePosition(saved);
    else if (target) scrollToSection(target, "instant");
    else window.scrollTo({ top: 0, behavior: "instant" });

    const save = () => positions.set(key, readPosition());
    save();
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
    // Each navigation has its own key; state and type change along with it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
}
