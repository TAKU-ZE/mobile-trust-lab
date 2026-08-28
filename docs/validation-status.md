# Validation status

This page separates executed evidence from implemented but unexecuted work.

## Verified

| Item | Status | Evidence |
|---|---|---|
| Scanner, rule-boundary, service, and artifact tests | Passed, 36 of 36 on Python 3.10, 3.12, and 3.13 | `python scripts/verify.py`, [`tests/`](../tests), and [workflow run #4](https://github.com/TAKU-ZE/mobile-trust-lab/actions/runs/32065517231) |
| Vulnerable fixture result | Six findings | [`sample-reports/vulnerable.json`](../sample-reports/vulnerable.json) |
| Hardened fixture result | Zero findings under the current six rules | [`sample-reports/hardened.json`](../sample-reports/hardened.json) |
| Sample report reproducibility | Four of four reports match generated output | `python scripts/verify.py` |
| Vulnerable APK compilation and signing | Completed in an isolated Linux build environment | [`lab-app/build-apks.sh`](../lab-app/build-apks.sh) |
| Hardened APK compilation and signing | Completed in an isolated Linux build environment | [`lab-app/build-apks.sh`](../lab-app/build-apks.sh) |
| Server-authoritative reward invariants | Automated tests cover catalog authority, replay, idempotency conflict, validation, and account isolation | [`tests/test_reference_service.py`](../tests/test_reference_service.py) |
| Public CI APK artifact | Android build, signature verification, checksum packaging, and artifact upload passed | [Workflow run #4](https://github.com/TAKU-ZE/mobile-trust-lab/actions/runs/32065517231) and artifact `mobile-trust-lab-apks-5d080164...` |
| Machine-readable repository verification | Passed against source commit `d0fb24d88d53a0bd9d04da3dd4b6ea5514647299` with 39 tests, four reproducible reports, and 86 valid documentation links | [`evidence/repository-verification.json`](../evidence/repository-verification.json) and [`scripts/capture_repository_evidence.py`](../scripts/capture_repository_evidence.py) |

## Implemented but not yet captured as public runtime evidence

| Item | Current status | Required evidence for completion |
|---|---|---|
| APK installation and UI workflow | Not published | Installation log and screenshots from an owned test device |
| Frida state-transition observation | Script implemented, run record not published | Sanitized console transcript from the lab package |
| SharedPreferences write observation | Script implemented, run record not published | Sanitized console transcript from the vulnerable package |
| Networked Android-to-service integration | Reference service implemented; Android lab intentionally remains offline | Authenticated test integration and sanitized request/response transcript |

## Coverage boundary

The scanner is a transparent six-rule source auditor. It does not claim complete Android security coverage, full compiled-APK analysis, dynamic exploitability validation, or production readiness.

The hardened variant demonstrates local integrity controls and safer platform configuration. It does not make the Android client authoritative or resistant to an operator who controls the process. Production balances, progression, entitlements, and reward claims must be decided by a trusted service.

## Updating this page

Only move an item into the verified table after its command or runtime procedure has been executed and the corresponding public evidence has been added. Do not infer successful execution from the presence of a script.
