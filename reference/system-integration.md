# System Integration

Premium UI MUST remain trustworthy outside the happy path.

## Request Semantics

- Separate local acknowledgement from asynchronous completion.
- Preserve user input through validation, loading, offline, and error states.
- Retry only idempotent work automatically.
- Reject stale responses and prevent late writes from overwriting newer state.

## Permissions

- Privileged actions MUST fail closed.
- Permission changes MUST update both action availability and explanation.
- Never imply success before the underlying operation is verified.

## Privacy

- Examples, screenshots, logs, exports, URLs, and diagnostics MUST NOT expose
  private data.
- Demo data MUST be fictional and obviously replaceable.
- Reports MUST redact detected credential values.

## Verification

Run `scripts/ui-craft-audit.mjs` for UI constraints and
`scripts/security-scan.mjs` for public-release hygiene. Both tools support JSON
reports and CI exit codes.
