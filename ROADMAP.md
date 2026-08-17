# Roadmap

The roadmap is evidence-driven. An item moves to completed only when its code,
test, and public reproduction path are present in the repository.

## Completed

- Reproducible vulnerable-versus-hardened Android source fixtures.
- Six transparent scanner rules with line-level evidence and remediation.
- Buildable Android lab variants sharing the same user workflow.
- Deterministic multi-format reports and cross-platform verification.
- Package-scoped runtime observation scripts.
- Explicit threat model, evidence matrix, limitations, and validation status.

## Current milestone: authority boundary

- Add a minimal server-authoritative reward reference.
- Demonstrate idempotent reward claims and account isolation with automated tests.
- Connect the server reference to the existing MT-005 and MT-006 evidence.
- Publish Android build artifacts and checksums from CI.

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
