# State Matrix

Every interactive family MUST implement the applicable states below.

| State | Required behavior |
|---|---|
| Default | Clear affordance and hierarchy |
| Hover | Pointer-gated acknowledgement without layout movement |
| Focus | Visible focus ring at least as clear as hover |
| Pressed | Immediate response and stable hit target |
| Selected | Persistent distinction from hover and focus |
| Disabled | Reduced emphasis with preserved readability |
| Loading | Progress or acknowledgement without layout shift |
| Empty | Cause, context, and one useful next action |
| Error | Specific cause, recovery path, retained input |
| Success | Confirmation proportional to consequence |
| Offline | System state and queued or unavailable action |
| Stale | Freshness indicator and refresh behavior |
| Destructive | Friction proportional to impact |
| Recovery | Stable return with preserved context |

## Acceptance

- State changes MUST NOT resize surrounding content.
- Async states MUST distinguish acknowledgement from completion.
- Keyboard and pointer state order MUST remain predictable.
- Color MUST NOT be the only selected, error, or disabled signal.
