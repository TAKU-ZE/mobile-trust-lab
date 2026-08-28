# Roadmap

The roadmap is evidence-driven. An item moves to completed only when its code,
test, and public reproduction path are present in the repository.

## Completed

- Reproducible vulnerable-versus-hardened Android source fixtures.
- Six transparent scanner rules with file-level evidence and remediation.
- Buildable Android lab variants sharing the same user workflow.
- Deterministic multi-format reports and cross-platform verification.
- Package-scoped runtime observation scripts.
- Explicit threat model, evidence matrix, limitations, and validation status.
- Minimal server-authoritative reward reference with idempotency and account-isolation tests.
- Independent positive and negative regression boundaries for all six scanner rules.
- Deterministic APK checksum and JSON artifact manifest generator with tests.
- Public CI verification matrix and downloadable signed APK evidence.
- Machine-readable repository evidence capture tied to an exact source commit and key file hashes.

## Current milestone: build evidence

- Record build environment metadata beside CI artifacts.
- Publish the first clean-tree machine-readable repository verification record.

## Next milestone: compiled and runtime evidence

- Add deterministic inspection of the two lab APK manifests.
- Publish an owned-device install transcript and UI screenshots.
- Publish sanitized Frida observation transcripts for both lab variants.
- Add a versioned release containing APKs, checksums, and reviewer notes.

## Non-goals

- Scanning arbitrary third-party applications without authorization.
- Claiming complete Android security coverage or production readiness.
- Treating local integrity controls as equivalent to server authority.
- Adding opaque checks whose evidence cannot be independently reproduced.
