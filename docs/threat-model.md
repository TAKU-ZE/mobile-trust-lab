# Threat model

## System under study

The lab application models a mobile client that displays a wallet balance, player level, premium entitlement, and a one-time reward. The two variants expose the same user workflow but place trust in different locations.

## Assets

- balance and progression integrity;
- premium entitlement integrity;
- one-time reward replay protection;
- administrative component access;
- confidentiality and integrity of application traffic and backups.

## Adversary model

The relevant adversary controls their own Android device and application process. They may inspect application files, invoke exported components, instrument runtime methods, restore backups, and modify local state. They do not possess a trusted backend signing key or administrative permission.

## Trust boundaries

1. UI to application business logic.
2. Business logic to local persistence.
3. Android application sandbox to exported components.
4. Mobile client to a trusted service.

The vulnerable variant incorrectly treats boundary 2 as authoritative. The hardened variant makes local tampering evident with an Android Keystore-backed HMAC and restricts boundary 3. The reference reward service demonstrates boundary 4 by keeping reward values, balances, and replay decisions outside the client.

## Security properties

- A local edit must not silently grant value or entitlement.
- A repeated reward request must be idempotent at the authoritative service.
- Sensitive components must be non-exported or permission protected.
- Release builds must disable debugging, backup, and cleartext traffic.

## Residual risk

Local HMAC protection raises the cost of offline editing but does not establish server authority. A process owner can still instrument code paths and influence presentation. Production balances, entitlements, and replay decisions therefore belong on a trusted service with authenticated, idempotent transactions.

The included service is an executable invariant model. It does not claim production authentication, persistence, transport security, or multi-process transaction safety.
