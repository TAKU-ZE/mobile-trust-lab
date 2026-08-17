# Architecture

Mobile Trust Lab is a small evidence pipeline rather than a general-purpose
scanner. Each component exists to make one Android trust-boundary comparison
independently reviewable.

## Component map

```text
lab-app/vulnerable ─┐
                    ├─ source under test ──> auditor ──> structured findings
lab-app/hardened ───┘                              │
                                                   ├─> sample-reports
fixtures ───────────── deterministic regression ───┤
                                                   └─> scripts/verify.py

mobile request ──> reference_service ──> authoritative balance and claim ledger

owned Android device ──> package-scoped Frida scripts ──> runtime transcript
```

## Android variants

Both variants expose the same screen and reward workflow so that the trust
decision, rather than unrelated product behavior, is the controlled variable.

- The vulnerable variant stores balance, progression, entitlement, and reward
  state as editable authoritative values and enables unsafe platform settings.
- The hardened variant uses a Keystore-backed HMAC for local cache integrity,
  disables unsafe settings, and closes the administrative component.

The HMAC detects offline modification of the cached record. It does not prevent
a process owner from instrumenting presentation or business logic, so the client
remains outside the production authority boundary.

## Auditor

The Python auditor reads Android manifest XML and Java source. Its six rules are
intentionally small, deterministic, and visible in
[`auditor/src/mobile_trust_audit/scanner.py`](../auditor/src/mobile_trust_audit/scanner.py).
Each finding includes a rule identifier, severity, file, line, evidence, and
remediation. It performs no network access and has no runtime dependencies.

## Evidence pipeline

[`scripts/verify.py`](../scripts/verify.py) performs four independent checks:

1. discovers and runs all unit tests;
2. confirms the vulnerable and hardened rule sets;
3. regenerates reports and compares them with checked-in evidence;
4. validates local Markdown links in reviewer-facing documents.

A change that alters a security rule must therefore update executable tests and
its checked-in report evidence together.

## Server-authoritative reference

[`reference_service/`](../reference_service/README.md) implements the boundary
that the Android client intentionally does not provide. Reward amounts are read
from a server catalog, and balance mutation plus claim recording occur under one
transaction lock. Both reward identity and idempotency key are unique per account.

The implementation is in-memory so reviewers can inspect the invariant without
installing a framework or database. Its README explicitly lists authentication,
durability, database constraints, and abuse controls required before deployment.

## Runtime observation

The scripts under [`frida/`](../frida/README.md) permit only the two lab package
names. They observe state transitions and persistence calls; they do not include
generic target discovery, exploitation, or production target configuration.
Runtime transcripts remain a separate evidence layer because source inspection
alone does not prove behavior on a device.

## Trust boundaries

| Boundary | Lab evidence | Production decision |
|---|---|---|
| UI to business logic | Shared workflow in both variants | Never trust UI-supplied value or entitlement |
| Business logic to local persistence | Plain values versus integrity-protected cache | Treat local state as cache only |
| App sandbox to exported components | Exported admin activity versus non-exported activity | Require non-exported or permission-protected access |
| Mobile client to trusted service | Documented residual risk | Authenticate accounts and make mutations atomic and idempotent server-side |

## Design constraints

- The five-minute reviewer path remains zero dependency.
- Generated evidence must be deterministic and reviewable in a diff.
- Runtime claims remain labeled unverified until public transcripts exist.
- New controls must document what they do not protect.
