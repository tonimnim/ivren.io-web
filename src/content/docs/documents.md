# Documents

Ivren tracks clinical documents separately from the messages that carry them, so you can show that a discharge summary arrived.

## What counts

- Each CDA document on a CDA route.
- Each transcription in an `MDM` message.
- Each file embedded in an `OBX`, such as a PDF in a result.
- Each FHIR DocumentReference and document Bundle.
- Each file on a route whose standard is `document`, such as a scanned letter.

## The Documents screen

For the last seven days, for each route, destination and type: how many were sent, acknowledged and waiting, and the gaps.

A **gap** is a document the destination did not acknowledge in time, refused, or never got. The time allowed is an hour unless the route sets its own, from five minutes to a week:

```json
"documents": { "window_seconds": 7200 }
```

A gap raises an alert. **Open** shows the message's journey.

**Changed by the route** means the destination received different bytes from the ones that arrived.

## Proof of delivery

Each delivery has a signed [receipt](/docs/audit-and-receipts) with a keyed digest of each document in it, for up to eight. Any beyond that are counted. Two receipts with the same digest show that two destinations got the same letter. No receipt holds the document or its name.

## Write C-CDA from HL7

A destination on an HL7 v2 route can declare `cda` and receive a C-CDA 2.1 document written from each message:

| From | Becomes |
| --- | --- |
| `MDM` | An unstructured document with the text or PDF as its body |
| `ORU^R01` | A continuity of care document with the results |
| `ADT^A01`, `A03`, `A04`, `A08` | A continuity of care document with the visit, diagnoses and allergies |

```json
"cda": {
  "document_root": "1.2.3.4.1",
  "patient_root": "1.2.3.4.2",
  "custodian_root": "1.2.3.4.3",
  "custodian_name": "North General",
  "language": "en-US"
}
```

The three roots are your organisation's own OIDs. The route must list its message types, and the destination cannot be MLLP. For `MDM`, the triggers are `T02`, `T04`, `T06`, `T08` and `T10`.

What the message does not say is marked unknown, never guessed.
