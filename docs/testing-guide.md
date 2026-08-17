# Testing guide

The test strategy separates deterministic repository checks, optional Android
build checks, and device evidence. Reviewers can choose the layer matching the
claim they want to verify.

## Layer 1: complete reviewer verification

Requirements: Python 3.10 or newer. No package installation is required.

```bash
python scripts/verify.py
```

This command runs every unit test, confirms the vulnerable and hardened finding
sets, compares four generated reports byte-for-byte or structurally, and checks
local documentation links. A non-zero exit code means at least one public claim
is no longer reproducible.

## Layer 2: individual tests

Run the test suite with verbose names:

```bash
python -m unittest discover -s tests -v
```

Run the command-line auditor against each deterministic target:

```bash
PYTHONPATH=auditor/src python -m mobile_trust_audit fixtures/vulnerable --format markdown
PYTHONPATH=auditor/src python -m mobile_trust_audit fixtures/hardened --format json
```

On Windows PowerShell, set the module path first:

```powershell
$env:PYTHONPATH = "auditor/src"
python -m mobile_trust_audit fixtures/vulnerable --format markdown
```

Expected invariant: the vulnerable target has exactly MT-001 through MT-006;
the hardened target has no finding under the current rules.
The independent positive and negative boundaries for those rules are mapped in
[`rule-coverage.md`](rule-coverage.md).

## Layer 3: Android build

Requirements: JDK, Android SDK platform, and Android build tools. Set
`ANDROID_SDK_ROOT` or `ANDROID_HOME`, then run:

```bash
./lab-app/build-apks.sh
python scripts/package_artifacts.py
```

The script compiles Java, creates DEX files, packages both manifests, signs both
debug APKs, and verifies their signatures. Outputs are written to
`lab-app/build/outputs/` and are intentionally ignored by Git.

The packaging command copies APKs to `dist/` and writes deterministic SHA-256
and JSON manifests. See [`build-artifacts.md`](build-artifacts.md) for verification.

Record checksums for local comparison:

```bash
sha256sum lab-app/build/outputs/*.apk
```

## Layer 4: owned-device observation

Follow [`frida/README.md`](../frida/README.md) only with the two lab package names.
A complete public runtime evidence record should include:

1. APK checksum and package name;
2. device Android version and architecture;
3. install and launch command output;
4. exact observation script and command;
5. sanitized console transcript;
6. interpretation and explicit limitations.

The current public runtime status is maintained in
[`validation-status.md`](validation-status.md).

## Change acceptance matrix

| Change | Required verification |
|---|---|
| Documentation only | `python scripts/verify.py` |
| Scanner rule or report | New positive and negative test, regenerated sample reports, full verifier |
| Android source or manifest | Full verifier and both APK builds |
| Runtime script | Package-scope test, syntax check, and owned-device transcript before claiming verified behavior |
| Trusted-service reference | Unit tests covering success, replay, invalid input, and account isolation |
