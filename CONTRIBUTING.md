# Contributing

Mobile Trust Lab accepts focused improvements to reproducibility, Android trust
boundaries, evidence quality, and defensive controls.

## Before opening a change

1. Keep all testing limited to the purpose-built lab packages or another owned,
   explicitly authorized target.
2. State the security property being tested and the trust boundary it crosses.
3. Include both positive and negative fixtures when adding a detector.
4. Document residual risk. A hardened client must not be described as authoritative.
5. Avoid credentials, customer data, third-party binaries, or confidential findings.

## Local verification

The required check is zero-dependency Python:

```bash
python scripts/verify.py
```

A successful change must keep scanner tests, sample report reproduction, and
documentation link validation green. Android changes should also build both APKs:

```bash
./lab-app/build-apks.sh
```

See the [testing guide](docs/testing-guide.md) for individual commands.

## Evidence requirements

Every new security claim should identify:

- the exact source or runtime observation supporting it;
- an automated test where deterministic verification is possible;
- the expected vulnerable and hardened result;
- the limitation of the evidence;
- a remediation that places authority at the appropriate boundary.

Update `docs/evidence-matrix.md` and `docs/validation-status.md` when the public
evidence changes. Do not mark a runtime procedure as verified solely because a
script exists.

## Change structure

Prefer small commits with one reviewable purpose. Suggested commit subjects are:

```text
Add negative fixture for exported component rule
Document reward idempotency trust boundary
Publish deterministic APK checksums in CI
```

## Reporting security issues

Do not open a public issue for a vulnerability in this repository or its build
infrastructure. Follow [`SECURITY.md`](SECURITY.md) instead.
