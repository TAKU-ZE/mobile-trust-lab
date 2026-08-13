# Methodology

## 1. Define the security invariant

For every asset, identify the component that is allowed to decide its value. A balance or entitlement is not protected merely because it is encrypted on disk; authority is the core question.

## 2. Build paired implementations

The vulnerable and hardened variants provide a controlled A/B comparison. They share UI and user behavior so that observed differences are attributable to trust-boundary controls.

## 3. Collect static evidence

`mobile-trust-audit` parses the manifest and searches Java/Kotlin source for narrow, documented indicators. Each finding records a rule identifier, severity, evidence location, and remediation.

## 4. Observe runtime transitions

The Frida scripts attach only to the lab package and record preference writes or state transitions. This confirms whether static indicators are exercised by the demo workflow.

## 5. Validate remediation

Run the same scanner and interaction sequence against both variants. A remediation is accepted when the risky configuration or authority pattern is absent and the user-visible workflow still works.

## Evidence standard

Every claim in the sample report is reproducible from checked-in source and an exact command. The project deliberately avoids unverifiable claims about third-party systems or production deployments.

The [evidence matrix](evidence-matrix.md) links each rule to its source and limitation. The [validation status](validation-status.md) distinguishes executed evidence from implemented but unexecuted work.
