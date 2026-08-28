# Changelog

All notable changes to Mobile Trust Lab are documented here. The project follows
[Semantic Versioning](https://semver.org/) for tagged releases.

## Unreleased

### Added

- A reviewer-facing defensive CVP use case with explicit authorization, human approval gates, defensive outcomes, and non-goals.
- Researcher identity and public-verification links connecting the maintainer, GitHub profile, HackerOne profile, repository, and contact address.
- Citation metadata for independent attribution of the software and maintainer.
- A clean-tree machine-readable repository evidence capture command with exact commit, environment class, verification output, and key file hashes.
- Unit tests for evidence-summary parsing and SHA-256 generation.
- The first public clean-tree repository verification record, captured against an identified source commit.
- Reviewer-oriented architecture and testing guides.
- Contribution requirements for security claims and reproducible evidence.
- A public roadmap and repository code ownership declaration.
- Zero-dependency server-authoritative reward reference.
- Automated idempotency, replay, catalog authority, validation, and account-isolation tests.
- Independent positive and negative boundary tests for all six scanner rules.
- Public rule coverage matrix with explicit parser and discovery limitations.
- Deterministic APK packaging with SHA-256 and machine-readable JSON manifests.
- Python version verification matrix and signed Android APK artifact publishing in GitHub Actions.
- Monthly dependency updates for pinned GitHub Actions.
- First public CI evidence run with all verification and Android artifact jobs passing.

## 0.1.0 - 2026-08-13

### Added

- Vulnerable and hardened Android application variants.
- Six-rule, zero-dependency Android source auditor.
- Deterministic JSON, Markdown, and HTML reports.
- Package-scoped Frida observation scripts.
- Reviewer quickstart, threat model, evidence matrix, remediation mapping, and validation status.
- Cross-platform verification command and GitHub Actions workflow.

### Security scope

- Demonstrates client-authoritative state, reward replay, exported component,
  debugging, backup, and cleartext configuration risks.
- Documents the hardened client as defense in depth rather than a replacement
  for server authority.
