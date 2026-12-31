# Moving from another engine

Move one interface at a time, with evidence, while the old engine keeps running.

1. [Import](/docs/importing-your-estate) the old engine's configuration.
2. Read which channels carry, and which must be rebuilt.
3. Take the draft routes and finish them.
4. [Shadow](/docs/shadow-and-cutover) each one beside the old engine.
5. Cut over when the shadow has been clean for long enough.

## What carries

The **Migration** screen judges every channel in the import and leads with the ones that will not carry.

| Verdict | Meaning |
| --- | --- |
| Carries | A draft route is ready. |
| Carries, review | A draft is ready, and something needs a person first. |
| Does not carry | Part of it has no equivalent. The step is named. |
| Disabled | It was switched off in the old engine. |

Every channel is counted. None is dropped silently.

Channels usually stop at a script, a database lookup or a step written for the old engine. Ivren does not run scripts, so that work is rebuilt with [filters and transforms](/docs/routes), a [map](/docs/maps), or a reviewed program.

## How the parts correspond

| In most engines | In Ivren |
| --- | --- |
| Channel, thread or interface | Route |
| Source connector or listener | Source |
| Destination connector or client | Destination |
| Filter | Filter |
| Transformer or translator | Transforms, or a map on a destination |
| Script | Transforms or a map, or a program when neither can do it |

## Take the drafts

Press **Draft routes** to download every draft in one file, or make the same file from a prompt:

```shell
ivren import ./export -o estate.json
ivren migrate draft -estate estate.json -o drafts.json
```

A draft runs nothing. It is planned and applied like any other change.

## What review means

Common reasons are a missing HL7 version, a destination on another machine that needs an approved target, a login to add on the Credentials card, a Z segment, or a listener that took messages unencrypted.

## Carries on paper, until shown

A channel is shown to carry only when a shadow run has compared Ivren's output with what the old engine really sent, and it stayed clean. Until then the screen says so.

## Send us an export

To ask us about an export, redact it on your own computer first:

```shell
ivren import redact ./export -o ./redacted -map names.csv
```

Host names and addresses become made-up ones, and passwords and keys are removed. `names.csv` maps the made-up names back to the real ones and stays with you. Read the copy before you send it, because a name in an ordinary short string can survive.
