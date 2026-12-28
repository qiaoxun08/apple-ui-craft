# Security

Please report credential-like values, private data, unsafe defaults, dependency vulnerabilities, or audit bypasses through the repository issue tracker.

Do not include real secrets in a report. Redact values and describe the surrounding pattern instead.

Run `npm run security -- .` for repository metadata checks and
`npm audit --audit-level=high` for dependency advisories before release.
