# BGM assets

Drop MP3 files here to enable audio playback. Filenames must match the `id`
field of each track in `src/lib/characters.ts`:

| File | Track id |
|------|----------|
| `celtic_forest.mp3` | celtic_forest |
| `misty_highland.mp3` | misty_highland |
| `ancient_well.mp3`  | ancient_well  |
| `moonlit_path.mp3`  | moonlit_path  |

## Licensing

- Always verify the per-track license on the source site.
- Prefer Pixabay Music or DOVA-SYNDROME (commercial-use allowed in most cases).
- If a track requires credit, add a `credit` field to `BgmTrack` and surface
  it in the settings UI.

Until an MP3 is present, the player silently does nothing — the BGM bar still
renders and the volume slider still works for the (future) playback session.
