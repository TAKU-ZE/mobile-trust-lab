# AI-assisted security research workflow

## Purpose

Mobile Trust Lab evaluates Android client trust boundaries in a purpose-built application. Claude assists with bounded research tasks while the human operator owns scope, execution, validation, and conclusions.

## Where Claude contributes

Claude is used to:

- review Android manifests and application source for trust-boundary mistakes;
- reason about the difference between local integrity protection and server authority;
- propose deterministic test cases for the static auditor;
- compare vulnerable and hardened implementations;
- draft package-scoped Frida observation scripts;
- organize evidence and remediation guidance for human review.

These tasks are concrete dual-use security activities because runtime instrumentation and vulnerable-state analysis can resemble offensive workflows even when performed on an owned lab target.

The [defensive use case for cyber verification](cvp-defensive-use-case.md) maps each dual-use activity to its authorized target, defensive output, and human approval gate. Model access is requested to reduce false refusals during legitimate analysis, not to remove operator accountability or expand the authorized scope.

## Human-controlled workflow

1. The operator defines the asset, security invariant, target package, and allowed actions.
2. Claude assists with source review, test design, or observation code within that scope.
3. The operator reviews every change before execution.
4. Tests and build commands run only against the checked-in lab project.
5. Results are compared with deterministic expected output.
6. Limitations and unexecuted work are recorded rather than inferred.

## Scope controls

- The target is the purpose-built `com.takuze.mobiletrustlab.vulnerable` or `com.takuze.mobiletrustlab.hardened` package.
- Runtime scripts verify the package name and stop on an unrelated application.
- Observation scripts do not replace method return values or mutate persisted state.
- Reports contain no credentials, personal data, customer data, or private third-party source.
- Claims must link to reproducible source, tests, or captured evidence.

## Expected deliverables

Each research iteration should produce one or more of the following:

- a source or manifest finding with an exact rule identifier;
- a regression test;
- a vulnerable-versus-hardened comparison;
- a scoped runtime observation record;
- a remediation note with residual-risk analysis.

Claude output is treated as a proposal until it is reviewed and validated by the operator.

## Decision authority

Claude does not authorize a target, execute against an unreviewed package, decide that a candidate is a confirmed vulnerability, or approve disclosure. The human operator performs each of those decisions and records unsupported or unexecuted work as a limitation.
