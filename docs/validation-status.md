# Validation status

This page separates executed evidence from implemented but unexecuted work.

## Verified

| Item | Status | Evidence |
|---|---|---|
| Scanner unit and integration-style tests | Passed, 5 of 5 | `python scripts/verify.py` and [`tests/test_scanner.py`](../tests/test_scanner.py) |
| Vulnerable fixture result | Six findings | [`sample-reports/vulnerable.json`](../sample-reports/vulnerable.json) |
| Hardened fixture result | Zero findings under the current six rules | [`sample-reports/hardened.json`](../sample-reports/hardened.json) |
| Sample report reproducibility | Four of four reports match generated output | `python scripts/verify.py` |
| Vulnerable APK compilation and signing | Completed in an isolated Linux build environment | [`lab-app/build-apks.sh`](../lab-app/build-apks.sh) |
| Hardened APK compilation and signing | Completed in an isolated Linux build environment | [`lab-app/build-apks.sh`](../lab-app/build-apks.sh) |
| Server-authoritative reward invariants | Automated tests cover catalog authority, replay, idempotency conflict, validation, and account isolation | [`tests/test_reference_service.py`](../tests/test_reference_service.py) |

## Implemented but not yet captured as public runtime evidence

| Item | Current status | Required evidence for completion |
|---|---|---|
| APK installation and UI workflow | Not published | Installation log and screenshots from an owned test device |
| Frida state-transition observation | Script implemented, run record not published | Sanitized console transcript from the lab package |
| SharedPreferences write observation | Script implemented, run record not published | Sanitized console transcript from the vulnerable package |
| Networked Android-to-service integration | Reference service implemented; Android lab intentionally remains offline | Authenticated test integration and sanitized request/response transcript |
| Public CI APK artifact | [`verify-and-build` workflow](../.github/workflows/test.yml) configured | First successful public run and downloadable artifact |

## Coverage boundary

The scanner is a transparent six-rule source auditor. It does not claim complete Android security coverage, full compiled-APK analysis, dynamic exploitability validation, or production readiness.

The hardened variant demonstrates local integrity controls and safer platform configuration. It does not make the Android client authoritative or resistant to an operator who controls the process. Production balances, progression, entitlements, and reward claims must be decided by a trusted service.

## Updating this page

Only move an item into the verified table after its command or runtime procedure has been executed and the corresponding public evidence has been added. Do not infer successful execution from the presence of a script.
