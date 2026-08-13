# Mobile Trust Audit Report

Total findings: **6**

## MT-001: Debuggable release application

- Severity: **HIGH**
- File: `AndroidManifest.xml`
- Evidence: android:debuggable="true"
- Remediation: Set android:debuggable to false for release variants.

## MT-003: Cleartext network traffic is allowed

- Severity: **HIGH**
- File: `AndroidManifest.xml`
- Evidence: android:usesCleartextTraffic="true"
- Remediation: Require TLS and use a restrictive Network Security Config.

## MT-004: Unprotected exported activity

- Severity: **HIGH**
- File: `AndroidManifest.xml`
- Evidence: activity .AdminActivity is exported without a permission
- Remediation: Set android:exported to false or enforce a signature-level permission.

## MT-005: Client-authoritative state stored in SharedPreferences

- Severity: **HIGH**
- File: `PlayerState.java`
- Evidence: Security-sensitive balance, level, or entitlement keys are locally authoritative.
- Remediation: Move authoritative state to a trusted service; protect cached state with integrity metadata.

## MT-006: Replay-sensitive reward state is enforced only on the client

- Severity: **HIGH**
- File: `PlayerState.java`
- Evidence: A local preference decides whether a reward may be claimed again.
- Remediation: Enforce idempotency and replay protection at the authoritative boundary.

## MT-002: Application data backup is enabled

- Severity: **MEDIUM**
- File: `AndroidManifest.xml`
- Evidence: android:allowBackup="true"
- Remediation: Disable backup or define explicit data-extraction rules.
