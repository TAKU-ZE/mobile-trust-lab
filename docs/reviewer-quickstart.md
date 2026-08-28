# Reviewer quickstart

## Goal

Reproduce the central result without an Android SDK, device, API key, or third-party Python dependency: the vulnerable target triggers six documented rules, while the hardened target triggers none of those six rules.

## Prerequisites

- Git
- Python 3.10 or newer

## Five-minute verification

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

The command discovers and runs the test suite, scans both fixtures, regenerates all four checked-in sample reports in memory, and checks every relative Markdown link.

## Suggested review order

1. Read the [evidence matrix](evidence-matrix.md).
2. Compare the two manifests:
   - [`lab-app/vulnerable/AndroidManifest.xml`](../lab-app/vulnerable/AndroidManifest.xml)
   - [`lab-app/hardened/AndroidManifest.xml`](../lab-app/hardened/AndroidManifest.xml)
3. Compare the two state stores:
   - [vulnerable `LabStateStore.java`](../lab-app/vulnerable/java/com/takuze/mobiletrustlab/LabStateStore.java)
   - [hardened `LabStateStore.java`](../lab-app/hardened/java/com/takuze/mobiletrustlab/LabStateStore.java)
4. Inspect the [vulnerable sample report](../sample-reports/vulnerable.md).
5. Read the [validation status](validation-status.md) before drawing a conclusion.

## Direct scanner use

```bash
PYTHONPATH=auditor/src python -m mobile_trust_audit fixtures/vulnerable --format markdown
PYTHONPATH=auditor/src python -m mobile_trust_audit fixtures/hardened --format json
```

On Windows PowerShell, set the import path for a direct scanner invocation with:

```powershell
$env:PYTHONPATH = "auditor/src"
python -m mobile_trust_audit fixtures/vulnerable --format markdown
```

The cross-platform `python scripts/verify.py` command does not require manual `PYTHONPATH` configuration.

## Optional APK build

Install a JDK and Android SDK, set `ANDROID_SDK_ROOT` or `ANDROID_HOME`, and run:

```bash
./lab-app/build-apks.sh
```

The script locates `android.jar`, `aapt2`, `d8`, and `apksigner` inside the configured SDK. APK construction is not required to verify the scanner results.

## Interpretation boundary

Zero findings for the hardened fixture means only that the current six rules do not fire. It does not certify the application, prove server authority, or replace manual security review.
