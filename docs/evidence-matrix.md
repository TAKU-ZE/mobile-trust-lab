# Evidence matrix

This matrix connects each security claim to reviewable source, an automated check, expected evidence, and the remaining limitation.

| Rule | Security claim | Vulnerable evidence | Hardened evidence | Automated evidence | Limitation |
|---|---|---|---|---|---|
| MT-001 | Release applications should not be debuggable | [`android:debuggable="true"`](../lab-app/vulnerable/AndroidManifest.xml) | [`android:debuggable="false"`](../lab-app/hardened/AndroidManifest.xml) | Manifest parser and scanner tests | Does not inspect a third-party compiled APK |
| MT-002 | Sensitive application data should not be implicitly backup-enabled | [`android:allowBackup="true"`](../lab-app/vulnerable/AndroidManifest.xml) | [`android:allowBackup="false"`](../lab-app/hardened/AndroidManifest.xml) | Manifest parser and scanner tests | Does not evaluate custom extraction rules |
| MT-003 | The application should not allow cleartext traffic | [`android:usesCleartextTraffic="true"`](../lab-app/vulnerable/AndroidManifest.xml) | [`android:usesCleartextTraffic="false"`](../lab-app/hardened/AndroidManifest.xml) | Manifest parser and scanner tests | Does not perform live TLS validation |
| MT-004 | Administrative components should not be exported without protection | Exported `AdminActivity` without permission | `AdminActivity` is not exported | Component enumeration and scanner tests | Covers manifest exposure, not every runtime authorization path |
| MT-005 | Balance, level, and entitlement must not be authoritative plain local values | Sensitive keys in vulnerable [`LabStateStore`](../lab-app/vulnerable/java/com/takuze/mobiletrustlab/LabStateStore.java) | HMAC-protected local cache plus server-owned [`RewardService`](../reference_service/service.py) catalog and balance | Source rule, real-variant regression, and service tests | The in-memory reference omits authentication and durable database transactions |
| MT-006 | One-time rewards must not rely on an editable local replay flag | Local `reward_claimed` boolean | Integrity-protected local transition plus per-account server claim ledger | Source rule, real-variant regression, and idempotency tests | Deployment requires database uniqueness and atomic transactions across processes |

## Reproduction links

- [Cross-platform verification](../scripts/verify.py)
- [Scanner tests](../tests/test_scanner.py)
- [Vulnerable report](../sample-reports/vulnerable.md)
- [Hardened JSON report](../sample-reports/hardened.json)
- [Methodology](methodology.md)
- [Validation status](validation-status.md)
- [Server-authoritative reference tests](../tests/test_reference_service.py)

## Evidence interpretation

The matrix is a reviewer aid, not an independent audit result or certification. Each row is intentionally narrow. A missing finding means the current rule did not detect its specific pattern; it does not establish the absence of other weaknesses.
