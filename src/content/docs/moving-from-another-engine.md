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

Press a reason under **Will not carry** to see only those channels.

### What each engine brings

| From | Drafted as routes |
| --- | --- |
| Mirth, Open Integration Engine, BridgeLink | HL7 v2 channels with rule-builder filters and message-builder steps |
| Iguana | HL7 v2 channels whose Lua only passes messages on, filters on a fixed value, or sets, copies or clears single fields |
| Cloverleaf | MLLP and file threads that route unchanged by message type |
| Rhapsody | Routes between TCP server, TCP client and directory points |

Drafts from Iguana, Cloverleaf and Rhapsody always ask for a review.

### What must be rebuilt

| In the old engine | Rebuild it with |
| --- | --- |
| JavaScript, XSLT, Tcl, Xlates, mapper variables, iterators, longer Lua | [Transforms](/docs/routes), a [map](/docs/maps) or a [program](/docs/transports) |
| Channel pre and post scripts, response scripts | The same |
| Filters joined by OR | Separate routes or destinations |
| Database, message queue, raw TCP, DICOM and scripted connectors | One of Ivren's own [transports](/docs/transports) |
| Formats other than HL7 v2 | A route in [that format](/docs/message-formats) |
| A chain through a channel that does not carry | That channel first |

Ivren does not run the old engine's scripts.

## How the parts correspond

| In most engines | In Ivren |
| --- | --- |
| Channel, thread or interface | Route |
| Source connector or listener | Source |
| Destination connector or client | Destination |
| Filter | Filter |
| Transformer or translator | Transforms, or a map on a destination |
| Script | Transforms or a map, or a program when neither can do it |

| If you know | In Ivren |
| --- | --- |
| A Corepoint action list | Route |
| A Cloverleaf thread, Xlate, site | Source or destination, map, one installation |
| A Rhapsody communication point, mapper | Source or destination, map |
| An Iguana LLP listener | MLLP source |
| An InterSystems production, business service, routing rule, business operation, DTL | One engine, source, filters, destination, map |

## Take the drafts

Press **Draft routes** to download every draft in one file, or make the same file from a prompt:

```shell
ivren import ./export -o estate.json
ivren migrate draft -estate estate.json -o drafts.json
```

The screen names the drafts after the routes your engine already runs. To get the same file from a prompt, add `-namespace` with the `namespace` in your [route file](/docs/route-file). `-overwrite` replaces an earlier file.

**Draft route** on a channel shows that one draft, ready to copy.

A draft runs nothing. It is planned and applied like any other change.

## What review means

| Reason | What to do |
| --- | --- |
| No HL7 version in the export | The draft says 2.5.1. Put in the version the sender uses. |
| A destination on another machine | Add an [approved target](/docs/approved-targets). |
| A login | Add it on the [Credentials card](/docs/credentials). Passwords are never carried over. |
| A listener that took messages unencrypted | The draft says so. Use TLS where the sender can. |
| A Mirth HTTP listener carrying HL7 | It becomes an HTTPS source. Add a [TLS server identity](/docs/tls-and-certificates), and have the sender post over TLS. |
| Z segments, or steps that were switched off | Check them with whoever knows the interface. |

Ivren acknowledges a message once it is stored, not after every destination has it. Check any sender that relied on the old timing.

## Addresses that change between test and production

When the old engine kept addresses in variables, the **Test environment** button appears beside the drafts. It downloads an `environment.json` that declares each variable with the exported value. From a prompt:

```shell
ivren migrate draft -estate estate.json -o drafts.json -environment environment.json
```

Put it in the test installation's state folder. The routes then [move to production](/docs/moving-routes) carrying the names, and production supplies its own values. A variable that holds a secret is left out. If the drafts use no variables, `-environment` writes nothing and exits with 2.

## Carries on paper, until shown

A channel is shown to carry only when a shadow run has compared Ivren's output with what the old engine really sent, and it stayed clean. Until then the screen says so. **Shown by shadow** marks the ones that have.

## Send us an export

To ask us about an export, redact it on your own computer first:

```shell
ivren import redact ./export -o ./redacted -map names.csv
```

Host names and addresses become made-up ones, and passwords and keys are removed. `names.csv` maps the made-up names back to the real ones and stays with you. Read the copy before you send it, because a name in an ordinary short string can survive.

Tcl and embedded scripts are removed too, unless you add `-keep-code`. Iguana's Lua is kept, with its comments and anything that may be a secret blanked out.
