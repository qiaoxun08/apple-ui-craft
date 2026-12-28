# State Matrix

Premium quality is most visible outside the default state. Review every
interactive component against the matrix below.

| State | Required behavior |
|---|---|
| Default | Clear affordance and hierarchy |
| Hover | Subtle acknowledgement without movement of surrounding content |
| Focus | High-visibility focus treatment that works for keyboard users |
| Pressed | Immediate physical response and stable hit target |
| Selected | Persistent distinction from hover and focus |
| Disabled | Reduced emphasis while preserving readability |
| Loading | Progress or acknowledgement without layout shift |
| Empty | Explanation and one useful next action |
| Error | Specific cause, recovery path, and retained user input |
| Success | Confirmation proportional to the consequence |
| Offline | Clear system state and queued or unavailable actions |
| Stale | Freshness indicator and refresh behavior |
| Destructive | Friction proportional to impact; no accidental activation |
| Recovery | Clear return to a stable, understandable state |

## Interaction timing

- Acknowledge direct input immediately.
- Separate acknowledgement from completion.
- Avoid delaying focus, pressed, drag, or typing feedback.
- Preserve the user’s context through loading and errors.
- Make interruption safe and reversible where possible.
