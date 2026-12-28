# Reproducible Evidence

README visuals are generated from the production Showcase build. They are not
hand-edited screenshots.

## Commands

```bash
npm run assets:capture
npm run assets:verify
```

The capture script:

- starts the Vite production preview;
- uses fixed desktop `1440x960` and mobile `390x844` viewports;
- waits for `document.fonts.ready`;
- captures the hero, comparison, state matrix, and mobile hero for both `en`
  and `zh`;
- steps the spring puck through 24 fixed positions and encodes a GIF with
  `gifenc`, so ffmpeg is not required, once for each language;
- records dimensions, byte size, SHA-256, non-blank status, and the Token
  contract hash in `assets/readme/manifest.json`.

Capture URLs include `capture=1`, which freezes ambient drift to a deterministic
frame before screenshots and GIF frames are recorded.

## Verification Boundary

`assets:verify` intentionally checks existence, dimensions, byte size, SHA-256,
non-blank flags, and Token hash consistency. It does not compare pixels across
macOS and Linux because font antialiasing and compositor output can differ.

## Font

The Showcase bundles one lightweight Inter Variable Latin `.woff2` file for
stable rendering. Its OFL license is recorded in `THIRD_PARTY_NOTICES.md`.
