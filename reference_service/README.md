# Server-authoritative reward reference

This zero-dependency service demonstrates the production boundary described by
MT-005 and MT-006. The mobile client selects a known reward and supplies an
idempotency key; it never supplies the reward amount or resulting balance.

## Security properties

- Reward values come from a server-owned catalog.
- Balance mutations occur inside one lock-protected transaction boundary.
- A reward can be applied only once per account, even with a new idempotency key.
- Repeating the same operation returns the original transaction without crediting again.
- Reusing one idempotency key for a different reward is rejected as a conflict.
- Account ledgers and idempotency scopes are isolated.

## Run

From the repository root:

```bash
python -m reference_service.server
```

List the server-owned reward catalog:

```bash
curl http://127.0.0.1:8765/v1/rewards
```

Claim one reward:

```bash
curl -i http://127.0.0.1:8765/v1/rewards/claim \
  -H 'Content-Type: application/json' \
  -d '{"account_id":"reviewer-1","reward_id":"daily-welcome","idempotency_key":"claim-001"}'
```

Repeat the command. The response changes from `201 Created` to `200 OK`, keeps
the same `transaction_id` and `balance`, and sets `replayed` to `true`.

Check the authoritative balance:

```bash
curl http://127.0.0.1:8765/v1/accounts/reviewer-1/balance
```

## Test

```bash
python -m unittest tests.test_reference_service -v
```

The full repository verifier also discovers these tests:

```bash
python scripts/verify.py
```

## Deliberate limits

This is an in-memory local reference, not a deployable production backend. It
deliberately omits authentication, authorization, durable storage, rate limiting,
TLS termination, observability, and multi-process database transactions. These
concerns are kept visible instead of hidden behind a framework.

A production implementation should:

1. derive `account_id` from authenticated credentials rather than request JSON;
2. keep reward definitions in trusted configuration or a database;
3. enforce unique `(account_id, reward_id)` and `(account_id, idempotency_key)` constraints;
4. update the ledger and insert the claim in one database transaction;
5. retain an auditable immutable transaction identifier;
6. apply authorization, abuse controls, monitoring, and transport security.

## Why this belongs beside the Android lab

The hardened Android variant can detect some offline cache edits, but a process
owner can still instrument client logic. This reference makes the missing trust
boundary executable: value and replay decisions occur outside the client, and
the client receives a result rather than declaring one.
