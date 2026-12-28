# System Integration

Premium UI is not isolated from product behavior. Interfaces must remain
trustworthy when data is cached, requests fail, permissions change, content is
private, or the application moves across devices.

## Data and request behavior

- Cache raw response payloads and validate them at the read boundary.
- Automatically retry only clearly idempotent reads for transient gateway
  failures. Never retry writes merely to improve apparent reliability.
- Update debounce or cooldown timestamps only after successful completion.
- Preserve backward compatibility when changing message bodies, media metadata,
  or shared response fields.
- Never render transformed data into a shared cache slot that expects raw data.

## Permission and privacy behavior

- Privileged UI and privileged operations must fail closed.
- Revalidate permission after asynchronous parsing, hashing, upload, or other
  state-changing work before committing the action.
- Configuration permission is not evidence of actual usage; report them
  separately.
- Do not infer identity from fixed IDs, array order, or cached authority.
- Private content must not leak through labels, previews, exports, URLs, logs,
  screenshots, stale responses, or background tasks.

## Progressive enhancement

- Preserve readable static content when JavaScript is unavailable.
- Keep direct reduced-motion paths instead of requiring an animation to reveal
  content.
- Maintain route, scroll, focus, and selection continuity across page
  transitions.
- Loading fallbacks should not flash incorrectly before hydrated content is
  ready.

## Spatial and media continuity

When moving between overview, detail, and return states, preserve:

- the selected object;
- scroll and viewport context;
- shared-element geometry where used;
- media crop and focal point;
- back/recovery behavior.

A polished transition that loses the user’s place is not successful.

## Evidence integrity

- Distinguish local simulated viewports from real-device verification.
- For 3D, shaders, camera changes, and high-frequency motion, verify real
  browser GPU behavior and long tasks.
- Do not treat zero console errors as proof of visual correctness.
- Keep reproducible regression tests in the project tree and temporary evidence
  outside production source when appropriate.
- Production, source, remote, and device state must be reported separately.
