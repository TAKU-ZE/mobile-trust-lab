# Mobile Trust Lab

[![Verification](https://github.com/TAKU-ZE/mobile-trust-lab/actions/workflows/test.yml/badge.svg)](https://github.com/TAKU-ZE/mobile-trust-lab/actions/workflows/test.yml)

Mobile Trust Lab is a reproducible Android security research project that compares client-authoritative state with a constrained, tamper-evident local cache. It includes two variants of the same application, a deterministic static auditor, scoped Frida observation scripts, tests, and evidence-to-remediation reports.

## Defensive research and cyber verification context

This repository documents a legitimate defensive-security workflow for owned laboratory targets. The research requires source review, vulnerable-state reasoning, package-scoped runtime instrumentation, exploitability validation, and regression-test design. Those activities can resemble offensive workflows in isolation, but every activity in this project is bounded to the checked-in lab packages and produces a defensive deliverable: a finding, test, evidence record, remediation, or residual-risk statement.

The project does not contain production targets, harvested credentials, persistence tooling, mass scanning, or instructions for unauthorized access. Human review remains authoritative over scope, execution, conclusions, and disclosure.

Review the complete [defensive use case for cyber verification](docs/cvp-defensive-use-case.md) for the authorization model, task-to-outcome mapping, human approval gates, and explicit non-goals.

## Maintainer and contact

This repository is owned and maintained by **CHEN ZE** (`TAKU-ZE`), an independent mobile security researcher based in Chiba, Japan.

- GitHub: [TAKU-ZE](https://github.com/TAKU-ZE)
- HackerOne: [takumoze](https://hackerone.com/takumoze)
- Project inquiries and verification correspondence: [takumoze@gmail.com](mailto:takumoze@gmail.com)

See [researcher identity and public verification](docs/researcher-verification.md) for the evidence links and claim boundaries used to connect these profiles.

## For reviewers

Start with these documents:

1. [Defensive use case for cyber verification](docs/cvp-defensive-use-case.md) — see why dual-use analysis is needed and how it is converted into defensive outcomes.
2. [Researcher identity and public verification](docs/researcher-verification.md) — connect the maintainer, public profiles, repository, and contact address without overstating security outcomes.
3. [Reviewer quickstart](docs/reviewer-quickstart.md) — reproduce the core result in about five minutes.
4. [Evidence matrix](docs/evidence-matrix.md) — map each claim to source, checks, evidence, and limitations.
5. [Validation status](docs/validation-status.md) — see exactly what has and has not been executed.
6. [AI-assisted research workflow](docs/ai-assisted-research-workflow.md) — understand how Claude supports the work and where human review remains authoritative.
7. [Architecture](docs/architecture.md) — follow trust boundaries and evidence flow across the repository.
8. [Testing guide](docs/testing-guide.md) — run the verification layers independently.
9. [Rule coverage](docs/rule-coverage.md) — inspect positive controls and false-positive boundaries.
10. [Build artifacts](docs/build-artifacts.md) — build APKs and verify deterministic checksum manifests.
11. [Public verification evidence](evidence/README.md) — inspect a machine-readable record tied to an exact source commit and file hashes.

The shortest verification path is:

```bash
git clone https://github.com/TAKU-ZE/mobile-trust-lab.git
cd mobile-trust-lab
python scripts/verify.py
```

Expected summary:

```text
Scanner tests: PASS (39/39)
Vulnerable findings: 6
Hardened findings: 0
Sample reports: REPRODUCIBLE (4/4)
Documentation links: VALID (88/88)
Result: PASS
```

The first public `verify-and-build` evidence run passed all three Python jobs and
the Android artifact job: [workflow run #4](https://github.com/TAKU-ZE/mobile-trust-lab/actions/runs/32065517231).
The run publishes both signed lab APKs with adjacent checksum manifests.

No third-party Python packages, Android device, or API key are required for this verification path.

To capture the same result as a machine-readable record tied to the current Git commit:

```bash
python scripts/capture_repository_evidence.py
```

The current [public verification record](evidence/repository-verification.json) identifies the exact source commit, environment class, command output, and SHA-256 values for key files.

## Research question

Which Android client controls fail when balances, progression, entitlements, and one-time rewards are treated as authoritative local state, and which controls reduce that risk without overstating the protection provided by the client?

The project answers this with a controlled A/B implementation:

| Control | Vulnerable variant | Hardened variant |
|---|---|---|
| Sensitive state | Plain authoritative `SharedPreferences` values | HMAC-protected local cache using Android Keystore |
| Reward replay | Local boolean gate | Integrity-protected local transition |
| Debugging | Enabled | Disabled |
| Backup | Enabled | Disabled |
| Cleartext traffic | Allowed | Disabled |
| Admin component | Exported without permission | Not exported |

The hardened variant is a defense-in-depth demonstration. Production balances, entitlements, and replay decisions still require a trusted, server-authoritative service.

## Implemented scope

- Two buildable Android application variants with the same UI and workflow.
- Six transparent static rules covering manifest configuration and client trust patterns.
- JSON, Markdown, and HTML reports with evidence and remediation.
- Unit and integration-style tests for vulnerable and hardened targets.
- Independent positive and negative regression boundaries for every scanner rule.
- Runtime observation scripts restricted to the two lab package names.
- An offline APK build script that discovers tools from `ANDROID_SDK_ROOT` or `ANDROID_HOME`.
- A zero-dependency server-authoritative reward and idempotency reference.
- Deterministic APK packaging with SHA-256 and JSON evidence manifests.
- GitHub Actions verification across Python versions plus signed APK artifact publishing.

## Evidence summary

The vulnerable fixture produces six findings:

- MT-001: debuggable application;
- MT-002: application backup enabled;
- MT-003: cleartext traffic allowed;
- MT-004: unprotected exported component;
- MT-005: sensitive client-authoritative state in `SharedPreferences`;
- MT-006: replay-sensitive reward state enforced locally.

The hardened fixture produces zero findings under this six-rule scanner. That result is not a claim of complete application security. See the [evidence matrix](docs/evidence-matrix.md) and [validation status](docs/validation-status.md) for coverage boundaries.

## Repository layout

```text
lab-app/             Android vulnerable and hardened variants
auditor/             Zero-dependency Python source scanner
fixtures/            Deterministic scan targets
frida/               Package-scoped runtime observation scripts
scripts/             Cross-platform reviewer verification
docs/                Methodology, evidence, limitations, and reviewer guidance
sample-reports/      Reproducible JSON, Markdown, and HTML results
reference_service/   Server-authoritative reward and idempotency reference
tests/               Scanner and real-variant tests
```

## Project maturity

The repository treats reviewability as part of the implementation:

- [`CHANGELOG.md`](CHANGELOG.md) records user-visible project changes.
- [`ROADMAP.md`](ROADMAP.md) distinguishes completed work from planned evidence.
- [`CONTRIBUTING.md`](CONTRIBUTING.md) defines evidence and test expectations for changes.
- [`docs/architecture.md`](docs/architecture.md) documents components, data flow, and trust boundaries.
- [`docs/testing-guide.md`](docs/testing-guide.md) separates fast reviewer checks from Android build and runtime checks.

## Optional APK build

The core reviewer verification does not require the Android SDK. To build both APKs, install a JDK and Android SDK, set either `ANDROID_SDK_ROOT` or `ANDROID_HOME`, then run:

```bash
./lab-app/build-apks.sh
```

Generated APKs, signing material, and local SDK configuration are excluded from Git.

## Scope and responsible use

The repository is limited to purpose-built lab packages and owned or explicitly authorized environments. It contains no production targets, customer data, credentials, or third-party confidential material. The Frida scripts observe state transitions and refuse to attach outside the lab package names.

## Further reading

- [Methodology](docs/methodology.md)
- [Threat model](docs/threat-model.md)
- [Remediation mapping](docs/remediation.md)
- [Frida observation guide](frida/README.md)
- [Architecture](docs/architecture.md)
- [Testing guide](docs/testing-guide.md)
- [Rule coverage](docs/rule-coverage.md)
- [Build artifacts](docs/build-artifacts.md)
- [Roadmap](ROADMAP.md)
- [Server-authoritative reward reference](reference_service/README.md)

## License

MIT
