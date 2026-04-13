import { BgmTrack } from "@/types";

/**
 * Available BGM tracks.
 *
 * Each `src` points at a file under /public/bgm/. When a file is missing the
 * useBgm hook silently no-ops, so the UI remains functional during
 * development before audio assets land.
 */
export const BGM_TRACKS: readonly BgmTrack[] = [
  { id: "celtic_forest",  name: "Celtic Forest",  sub: "穏やかな森",     src: "/bgm/celtic_forest.mp3" },
  { id: "misty_highland", name: "Misty Highland", sub: "霧の高原",       src: "/bgm/misty_highland.mp3" },
  { id: "ancient_well",   name: "Ancient Well",   sub: "古の泉",         src: "/bgm/ancient_well.mp3" },
  { id: "moonlit_path",   name: "Moonlit Path",   sub: "月明かりの小道", src: "/bgm/moonlit_path.mp3" },
];

/** First track id, used as the default on first launch. */
export const DEFAULT_BGM_ID = BGM_TRACKS[0].id;

/** Look up a track by id. Returns undefined when no match exists. */
export function getBgmTrack(id: string): BgmTrack | undefined {
  return BGM_TRACKS.find((t) => t.id === id);
}
