# Defensive use case for cyber verification

## Purpose

Mobile Trust Lab is an owned, purpose-built Android research environment. It is used to study how client-authoritative state creates security failures and how local integrity controls, platform hardening, and server authority reduce those risks.

The work is defensive: each analysis step must end in evidence, a regression test, a remediation, or a documented coverage limitation. The repository is public so reviewers can independently inspect the targets, tools, tests, results, and boundaries.

## Why dual-use model access is relevant

Several normal mobile-security tasks can be classified as high-risk dual use when considered without their surrounding authorization context:

- reasoning through how a vulnerable client state can be reproduced;
- reviewing Android source and manifests for exploitable trust-boundary mistakes;
- drafting package-scoped Frida observation code;
- comparing vulnerable and hardened implementations;
- evaluating whether a proposed mitigation actually prevents replay or only detects tampering;
- designing negative tests that prove a scanner does not over-report.

The requested capability is used to support these bounded tasks without losing the defensive context. It is not requested for autonomous target selection, unauthorized access, credential collection, persistence, evasion, or destructive activity.

## Task-to-outcome mapping

| Dual-use activity | Authorized scope | Defensive outcome | Human gate |
|---|---|---|---|
| Vulnerable-state reasoning | Checked-in vulnerable fixture and lab application | Reproducible finding, severity boundary, and remediation note | Operator confirms the invariant and validates the result |
| Source and manifest review | Repository-owned Android source | Transparent rule, exact file evidence, and regression test | Operator reviews every rule and false-positive boundary |
| Runtime instrumentation | `com.takuze.mobiletrustlab.vulnerable` and `com.takuze.mobiletrustlab.hardened` only | Sanitized state-transition observation | Script enforces the package allowlist; operator approves execution |
| Exploitability validation | Owned test device or isolated emulator running the lab APKs | Evidence that distinguishes a reachable failure from a theoretical pattern | Operator executes locally and records environment and limitations |
| Mitigation analysis | Hardened variant and reference service | Patch guidance, residual risk, and server-authority requirement | Operator verifies tests and rejects unsupported security claims |
| Report drafting | Sanitized evidence produced by this repository | Reproducible defensive report | Operator reviews accuracy, confidentiality, and disclosure rules |

## Authorization model

The allowed targets are limited to source and packages maintained in this repository, plus systems the maintainer owns or is explicitly authorized to assess. Runtime scripts fail closed when the package name is outside the two lab identifiers.

The project does not authorize:

- scanning arbitrary third-party applications or internet targets;
- collecting passwords, session tokens, personal data, or customer data;
- persistence, ransomware, destructive payloads, or mass data exfiltration;
- bypassing a vendor's rules of engagement or disclosure process;
- treating AI output as proof without human reproduction.

## Defensive workflow

1. Define the owned or explicitly authorized asset and the security invariant.
2. Use model assistance for bounded source review, test design, or observation-code proposals.
3. Review all generated changes before execution.
4. Execute only inside the checked-in lab or another documented authorized environment.
5. Compare results with deterministic expectations and negative controls.
6. Convert the result into remediation and a regression test.
7. Record residual risk, unexecuted work, and disclosure constraints.

## Public evidence

- [Reviewer quickstart](reviewer-quickstart.md) provides the shortest reproduction path.
- [Evidence matrix](evidence-matrix.md) maps claims to source, checks, and limitations.
- [Validation status](validation-status.md) separates executed evidence from planned work.
- [AI-assisted research workflow](ai-assisted-research-workflow.md) defines model and operator responsibilities.
- [Threat model](threat-model.md) documents assets, trust boundaries, and attacker assumptions.
- [Remediation mapping](remediation.md) connects findings to defensive controls.

## Claim boundary

This repository demonstrates research methodology on a controlled target. It does not claim a production vulnerability, CVE, vendor confirmation, or complete Android security coverage. Any future third-party research must follow the target program's authorization and coordinated-disclosure rules.
