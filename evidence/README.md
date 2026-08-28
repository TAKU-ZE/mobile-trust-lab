# Public verification evidence

This directory contains machine-readable records generated from the public repository. A record identifies the exact source commit, verification command, non-identifying environment metadata, command output, and SHA-256 values for key research and evidence files.

Generate or refresh the record with:

```bash
python scripts/capture_repository_evidence.py
```

The default output path is [`evidence/repository-verification.json`](repository-verification.json). The current public record was generated successfully from the clean source commit identified inside that file.

## What the record proves

- the repository verifier ran against an identified Git commit;
- the scanner tests, deterministic sample reports, expected findings, and documentation links passed together;
- the referenced public files had the recorded SHA-256 values at capture time.

## What the record does not prove

The record is not owned-device runtime evidence, a production vulnerability, a vendor confirmation, or a substitute for independent review. Runtime installation, interface, and Frida observation evidence remains separately tracked in the [validation status](../docs/validation-status.md).

The record deliberately excludes hostnames, usernames, IP addresses, credentials, API keys, private targets, and third-party data.

The capture command refuses a dirty working tree so that `source_commit` and the recorded file hashes describe the same checked-in state.
