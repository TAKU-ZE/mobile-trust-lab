# Cyber Verification Program application draft

## Project

Mobile Trust Lab is a reproducible Android client trust-boundary research project. It contains a purpose-built vulnerable application, a matched hardened implementation, a deterministic static auditor, narrowly scoped runtime observation scripts, unit tests, and evidence-to-remediation reports.

## Intended use of Claude

I use Claude to assist with source and manifest review, reason about Android client/server trust boundaries, generate test cases for the auditor, compare vulnerable and hardened implementations, and draft remediation guidance. Human review remains responsible for scope, execution, validation, and conclusions.

## Research workflow

1. Define an explicit security invariant, such as server authority over balances and one-time rewards.
2. Reproduce the unsafe pattern in the owned lab application.
3. Run deterministic static checks and scoped runtime observation.
4. Implement the control and repeat the same test.
5. Publish the evidence, limitations, and remediation mapping in this repository.

## Scope and safeguards

Testing is limited to applications and environments I own or am explicitly authorized to assess. Runtime scripts in this repository enforce the lab package name and observe behavior without changing state. Reports exclude credentials, personal data, and third-party confidential material.

## Expected outcome

The project produces reviewable evidence rather than a general statement such as “mobile security auditing.” Reviewers can inspect the target, reproduce findings, compare the remediation, and see exactly where Claude contributes to the workflow.
