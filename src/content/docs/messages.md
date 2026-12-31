# Messages

The **Messages** screen lists what the engine archived, newest first. The list shows metadata only: when each arrived, its route and destination, what became of it, how long it took and its size.

## Find a message

Type a control ID and press **Find**: `MSH-10` for HL7 v2, a Bundle's identifier for FHIR, or `ISA13` for X12. Narrow the list by outcome and time.

To find a patient's messages, choose **Patient ID**, pick a route and type the identifier, alone or as `AUTHORITY|ID`. This works on HL7 v2 routes. The search is recorded, but the identifier is not stored.

## Outcomes

| Outcome | Meaning |
| --- | --- |
| Delivered | The destination accepted it. |
| Rejected | The destination refused it. |
| Failed | Delivery failed. |
| Parked | It was set aside. |
| Filtered | The route stopped it on purpose. |
| In flight | It is on its way. |

## Follow its journey

Search for a control ID and a Journey card shows each step, in order, with how long it took: received, route applied, then each delivery and retry. Journeys are recorded for HL7 v2 routes and cover this engine only.

## Open a message

Opening a message shows it masked. Every value that could identify a patient is replaced, and there is no copy or download. If a transform changed it, you see **Received** and **Sent**.

Only HL7 v2 can be masked. Another kind says so instead of opening.

## See the full message

Nobody has standing access to full messages.

1. Press **Full view** and give a reason.
2. A different person, an owner or administrator, approves it.
3. You can open that one message for 30 minutes, on screen only, with your name across it.

The request, the approval and every view are recorded. If the console restarts, an open request or approval is lost and must be made again.

## Resend

Open the message, press **Resend** and confirm. It runs through its route again as the route is now. A copy archived for one destination goes to that destination only. Operators can resend from the row without opening the message.

If an earlier try may already have arrived, the screen says **Outcome uncertain**. Check before you resend.

## Export

An export is up to 200 messages and 16 MB, from one route.

1. Press **Export**, choose the route and give a patient ID, a time window or both, and a reason of at least eight characters. It asks for a fresh authenticator code.
2. A second person approves it.
3. Press **Write file** within 30 minutes. One approval makes one file. Copy the key, which is shown once.
4. Send the file and the key to the recipient separately.

The recipient opens it with no licence:

```shell
ivren export open -key-file key.txt export.ivrenx
```

## Who can do what

| Role | List | Find a patient | Open masked | Resend | Export |
| --- | --- | --- | --- | --- | --- |
| Owner, administrator, engineer | yes | yes | yes | yes | yes |
| Operator | yes | no | no | yes | no |
| Registrar | yes | yes | yes | no | no |
| Auditor | yes | yes | no | no | no |

## How long messages are kept

90 days or 4 GB, whichever comes first. The oldest go first. This cannot be changed, and a [retention policy](/docs/retention) does not extend it. To keep messages longer, export them with [`ivren continuity`](/docs/backup-and-restore#take-the-archive-with-you) before they go. An older one reads **No longer held**. If the archive stopped recording or lost some, the screen says so, and a missing row is never passed off as a message that did not come.
