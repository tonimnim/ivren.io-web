# Audit and receipts

Ivren keeps two records. The audit trail says who did what. Delivery receipts say what was delivered.

## The audit trail

It records sign-ins, account and policy changes, engine starts and stops, and views, searches and exports. A protected action is recorded before it happens, and a refused one is recorded too.

Each entry carries a digest of the one before, so changing or removing one breaks the chain at a known entry. That is tamper-evident, not tamper-proof. The chain alone cannot show that nothing was cut from the end.

## Verify and search

The **Audit** screen says whether the chain is intact. **Search the trail** finds entries by kind of act, outcome, person and date. Each search is recorded.

```shell
ivren audit verify -actor NAME
ivren audit search -h
```

"The chain could not be checked" means no answer came back. It does not mean the chain is broken.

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

On **Evidence**, choose **Draft** to build a hazard log from the estate and the engine's own records, in a DCB0160, DCB0129 or HIPAA risk analysis layout. The layouts are Ivren's, not official forms. A file is always marked as a generated draft and claims no compliance. Only the safety role approves or rejects one.
