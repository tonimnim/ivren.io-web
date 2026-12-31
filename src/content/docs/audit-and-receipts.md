# Audit and receipts

Ivren keeps two records. The audit trail says who did what. Delivery receipts say what was delivered.

## The audit trail

It records sign-ins, account and policy changes, engine starts and stops, and views, searches and exports. A protected action is recorded before it happens, and a refused one is recorded too.

Each entry carries a digest of the one before, so changing or removing one breaks the chain at a known entry. That is tamper-evident, not tamper-proof. The chain alone cannot show that nothing was cut from the end. For that, [keep proof elsewhere](#keep-proof-elsewhere).

## Verify and search

The **Audit** screen says whether the chain is intact. **Search the trail** finds entries by kind of act, outcome, person and date. Each search is recorded.

```shell
ivren audit verify -actor NAME
ivren audit search -actor NAME -category export -from 2027-01-01T00:00:00Z -to 2027-02-01T00:00:00Z
```

Close the console first, because it holds the trail open. Categories include `session`, `identity`, `export` and `audit`. `ivren audit search -h` has the other options.

"The chain could not be checked" means no answer came back. It does not mean the chain is broken.

## Keep proof elsewhere

On **Audit**, under **Outside this computer**, an owner or administrator can set up two things. Both work while the console is open.

- **Time-stamp anchors.** A time-stamp authority (RFC 3161) signs the end of the chain, every hour unless you choose 15 minutes to a day. Give its URL and its certificate.
- **Locked copies.** Sealed parts of the trail go to an S3 bucket made with Object Lock, once a day unless you say. Give the endpoint, bucket, region, access key and how long to keep them, which is seven years unless you change it.

> In **Compliance** mode, nobody can delete a copy before its time is up, you included. In **Governance** mode, someone allowed to bypass the lock can.

**Verify all**, or `ivren audit verify`, then checks the chain against both. Add `-local-only` when the bucket cannot be reached.

## Send it to your SIEM

In Settings, **SIEM**, choose IHE ATNA messages or one JSON line for each entry. Both go as syslog to an approved target that lists `audit.send`, inside TLS unless the setting and the target both say plaintext. **Send test event** says whether it was taken.

If the SIEM is down, entries wait on disk and follow in order. An entry can arrive twice, and each carries its number so the SIEM can tell. No message content or patient identifier is sent.

This has not yet been run against a SIEM product.

## Delivery receipts

The engine writes one signed receipt for every settled delivery: delivered, refused or given up. It names the message by a keyed reference and holds no content.

To answer "did they get it?", open **Receipts** and give the route and the control ID.

Receipts form a chain for each route. **Verify chain** checks it, and so does this, with no connection to the engine:

```shell
ivren receipts verify -route adt-to-lab -dir "$state/receipts"
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

They are kept for 13 months, or until they reach 8 GB.

## Safety files

Ivren can draft a hazard log or a safety checklist from the estate and these records. See [Safety files](/docs/safety-files).
