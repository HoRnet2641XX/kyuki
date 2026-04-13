"use client";

import { Character } from "@/types";
import { Sigil } from "@/components/sigils";

/**
 * Full-bleed horizontal infinite-scroll strip of character cards.
 *
 * The row is duplicated inline so the CSS animation can translate
 * -50% and loop without the usual js-driven seam-check. Animation
 * respects prefers-reduced-motion at the global CSS level (see
 * globals.css — animation-duration is clamped there). Hover pauses
 * the scroll so a reader can actually read a card.
 *
 * Deliberately full-bleed (breaks out of the LP's 5xl container).
 * The LP is otherwise a tight editorial width; the character row is
 * the one place where the product gets to spill across the frame.
 */
interface Props {
  characters: Character[];
  /** Seconds for one full loop. Slower = easier to read. */
  durationSec?: number;
}

export function CharacterMarquee({ characters, durationSec = 60 }: Props) {
  // Render the list twice back-to-back so translateX(-50%) seamlessly
  // returns to an identical frame.
  const doubled = [...characters, ...characters];

  return (
    <div
      className="marquee-wrap relative w-screen left-1/2 right-1/2 -translate-x-1/2 overflow-hidden"
      style={{
        // Soft fade on both ends so cards appear out of nothing rather
        // than getting clipped by the viewport edge.
        maskImage:
          "linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%)",
      }}
    >
      <ul
        className="flex gap-5 py-2 w-max"
        style={{
          animation: `marqueeScroll ${durationSec}s linear infinite`,
        }}
      >
        {doubled.map((c, i) => (
          <li key={`${c.id}-${i}`}>
            <CharacterCard character={c} />
          </li>
        ))}
      </ul>

      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        /* Pause when a user is reading the row. We do this at the UL,
         * not at each card, so pointing at a gap between cards still
         * pauses — much less frustrating. */
        .marquee-wrap:hover ul,
        .marquee-wrap:focus-within ul {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────────
 * Single character card. Each card uses the character's own world
 * palette (bg / accent / font) so the row reads as 10 distinct worlds
 * rather than 10 variations of the same card.
 * ──────────────────────────────────────────────── */

function CharacterCard({ character }: { character: Character }) {
  return (
    <article
      className="relative w-65 h-85 rounded-2xl overflow-hidden shrink-0 border"
      style={{
        background: character.bg,
        borderColor: `${character.accent}33`,
        color: character.textColor,
      }}
    >
      {/* Ambient glow in the lower corner. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 20% 85%, ${character.glow} 0%, transparent 60%)`,
        }}
      />

      {/* Sigil — oversized, top-right, low opacity so it acts as world texture. */}
      <div
        aria-hidden="true"
        className="absolute -top-6 -right-10 w-56 h-56 opacity-20 pointer-events-none"
      >
        <Sigil id={character.id} color={character.accent} />
      </div>

      {/* World label — set in small caps, up top. */}
      <div
        className="absolute top-5 left-5 text-[10px] tracking-[0.22em]"
        style={{ color: character.accentLight, opacity: 0.72 }}
      >
        {character.world}
      </div>

      {/* Bottom text block. */}
      <div className="absolute left-5 right-5 bottom-5">
        <div
          className="text-[13px] leading-[1.6] mb-4 line-clamp-2"
          style={{
            fontFamily: character.font,
            color: character.textColor,
            opacity: 0.82,
          }}
        >
          「{character.line1}」
        </div>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-px w-5"
            style={{ background: character.accent, opacity: 0.6 }}
          />
          <span
            className="text-[13px] font-medium tracking-wide"
            style={{
              fontFamily: character.font,
              color: character.accent,
            }}
          >
            {character.name}
          </span>
        </div>
      </div>

      {/* Accent hairline at the bottom edge — the one part that reads
          as a common element across all 10 cards. */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: character.accent, opacity: 0.5 }}
      />
    </article>
  );
}
