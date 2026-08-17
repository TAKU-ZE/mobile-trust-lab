# Rule coverage

The scanner is intentionally small enough for a reviewer to inspect. This page
maps each rule to a positive control, a negative boundary, and the automated
test that preserves the distinction.

| Rule | Positive control | Negative boundary | Regression evidence |
|---|---|---|---|
| MT-001 | `android:debuggable="true"` | false or omitted | `test_debuggable_true_only_reports_mt001` |
| MT-002 | `android:allowBackup="true"` | false or omitted | `test_backup_true_only_reports_mt002` |
| MT-003 | `android:usesCleartextTraffic="true"` | false or omitted | `test_cleartext_true_only_reports_mt003` |
| MT-004 | exported non-launcher component without permission | non-exported, Launcher, component permission, or application permission | five component-boundary tests |
| MT-005 | sensitive key and `getSharedPreferences` in one Java or Kotlin file | either condition alone | three source-boundary tests plus Kotlin coverage |
| MT-006 | reward-claimed key and `getSharedPreferences` in one Java or Kotlin file | either condition alone | reward and Kotlin boundary tests |

The executable source is [`tests/test_rule_boundaries.py`](../tests/test_rule_boundaries.py).
The rule implementation is
[`auditor/src/mobile_trust_audit/scanner.py`](../auditor/src/mobile_trust_audit/scanner.py).

## Additional parser and discovery boundaries

The suite also verifies:

- nested Gradle-style manifest discovery;
- deterministic relative evidence paths;
- a clear error when no manifest exists;
- safe skipping of a non-UTF-8 Java source without losing manifest findings;
- de-duplication when several sensitive keys occur in one file;
- stable severity and rule ordering through the existing integration tests.

## What the tests establish

The tests establish deterministic behavior for the exact six rules. They make it
harder to broaden a regular expression or component check accidentally and turn
a documented negative boundary into a false positive.

They do not establish:

- full Java or Kotlin semantic analysis;
- resource and manifest-placeholder resolution;
- compiled APK or DEX inspection;
- dynamic exploitability;
- complete Android security coverage.

## Adding a rule

A new rule should include all of the following in one reviewable change:

1. a stable rule identifier and narrow security claim;
2. one isolated positive fixture;
3. at least one realistic negative boundary;
4. deterministic file and evidence output;
5. evidence-matrix and remediation entries;
6. regenerated sample reports when the aggregate fixture result changes.

Run the complete suite after changing a rule:

```bash
python scripts/verify.py
```

The verifier discovers all `test*.py` modules automatically, so no central test
list needs to be maintained.
