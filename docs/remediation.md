# Remediation mapping

| Rule | Risk | Implemented control | Production requirement |
|---|---|---|---|
| MT-001 | Runtime inspection of release builds | `android:debuggable="false"` | Enforce release signing and CI checks |
| MT-002 | Application data extraction or restore | `android:allowBackup="false"` | Define explicit extraction rules when backup is required |
| MT-003 | Cleartext interception or modification | `android:usesCleartextTraffic="false"` | TLS, certificate lifecycle management, and server authentication |
| MT-004 | Unauthorized component invocation | Admin activity is not exported | Signature permission if cross-app access is required |
| MT-005 | Local value or entitlement tampering | Keystore-backed HMAC for cached state plus [`RewardService`](../reference_service/service.py) authority model | Authenticated server-authoritative ledger with durable transactions |
| MT-006 | Reward replay | Integrity-protected local transition plus per-account claim and idempotency indexes | Database uniqueness and atomic claim transaction |

The local HMAC control is intentionally presented as defense in depth. It is not described as equivalent to server-side authority.
