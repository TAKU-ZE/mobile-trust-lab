# Build artifacts

Mobile Trust Lab produces two APKs from the same workflow and packages their
verification metadata without embedding machine-specific paths or timestamps.

## Build locally

Install a JDK and Android SDK, set `ANDROID_SDK_ROOT` or `ANDROID_HOME`, and run:

```bash
./lab-app/build-apks.sh
python scripts/package_artifacts.py
```

The first command compiles, packages, signs, and verifies:

- `mobile-trust-lab-vulnerable.apk`;
- `mobile-trust-lab-hardened.apk`.

The second command copies both files to `dist/` and creates:

- `SHA256SUMS` for standard checksum tooling;
- `build-manifest.json` with schema, file name, SHA-256, and byte length.

Choose different directories when needed:

```bash
python scripts/package_artifacts.py \
  --input lab-app/build/outputs \
  --output reviewer-artifacts
```

## Verify downloaded artifacts

On Linux or macOS:

```bash
cd reviewer-artifacts
sha256sum -c SHA256SUMS
```

On PowerShell:

```powershell
$manifest = Get-Content build-manifest.json | ConvertFrom-Json
$manifest.files | ForEach-Object {
    $actual = (Get-FileHash $_.name -Algorithm SHA256).Hash.ToLower()
    [pscustomobject]@{ File = $_.name; Match = ($actual -eq $_.sha256) }
}
```

## Determinism boundary

The generated manifests are deterministic for identical APK bytes: file entries
are sorted and no timestamp, workspace path, runner name, or random identifier is
included. The APK bytes themselves may differ between clean builds because the
debug keystore and signing metadata are generated locally.

A public release should therefore treat CI-produced APKs and their adjacent
checksums as one evidence set. It should not claim bit-for-bit reproducible APKs
until the signing input and build environment are fully pinned.

## GitHub Actions

The [`verify-and-build` workflow](../.github/workflows/test.yml) runs repository
verification on Python 3.10, 3.12, and 3.13. Its independent Android job installs
Android platform 35 and build-tools 35.0.0, builds and verifies both APKs, runs the
same packaging command shown above, and uploads the complete `dist/` directory.

Artifact names include the commit SHA and are retained for 30 days. A reviewer
should compare the workflow commit, downloaded artifact name, and adjacent
`SHA256SUMS` before using an APK as evidence.

### First public evidence run

[Workflow run #4](https://github.com/TAKU-ZE/mobile-trust-lab/actions/runs/32065517231)
completed successfully for commit `5d0801641cd9d0438494849d1bddfbf6782fe2b2`.
It passed Python 3.10, 3.12, and 3.13 verification plus the Android build job.

Published artifact:

- name: `mobile-trust-lab-apks-5d0801641cd9d0438494849d1bddfbf6782fe2b2`;
- archive size: 16,732 bytes;
- archive digest: `sha256:5e7a2a4df965daf37787acb90107c85c19aa7c347872ad2ea738c213e6334854`;
- retention expiry: 2026-09-16.

## Implementation and tests

- [`scripts/package_artifacts.py`](../scripts/package_artifacts.py)
- [`tests/test_artifact_manifest.py`](../tests/test_artifact_manifest.py)
- [`lab-app/build-apks.sh`](../lab-app/build-apks.sh)
- [`validation-status.md`](validation-status.md)
