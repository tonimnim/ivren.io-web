# Real-time claims

A route can relay eligibility (270), claim status (276) and prior authorization (278) requests to a payer, and answer on the connection they arrived on. It uses CAQH CORE's SOAP envelope.

Nothing is queued or tried again: the system that asked is waiting. A reply that does not match its request is not passed on.

## The route

It carries X12, lists only the types it relays, and has one destination:

```json
"claims_preflight": "x12",
"request_reply": { "timeout_seconds": 20, "per_minute": 120 }
```

The timeout can be up to 60 seconds, and the rate up to 6,000 a minute.

| End | Transport | Its `core` block | Credential |
| --- | --- | --- | --- |
| Source | `soap` | `receiver_id` | `core-requester`, which your system signs in with |
| Destination | `soap` | `sender_id`, `receiver_id` | `core-submitter`, which the payer gave you |

The source, for example:

```json
"core": {
  "receiver_id": "PAYER",
  "credential": { "binding": "requester", "purpose": "core-requester" }
}
```

Requests for prior authorization also need a [client certificate](/docs/tls-and-certificates#mutual-tls).

The [approved target](/docs/approved-targets) must allow what the route sends: **Eligibility check**, **Claim status check** or **Prior authorization request**.

## Batches

For a payer that takes files, set `"mode": "batch"` in the destination's `core` block. It submits 837, 270, 276 and 278 files. A `soap` source with `retrieve` and `interval_seconds`, from a minute to a day, collects the results. The target must allow **CORE batch submit** and **CORE batch pickup**.

## Prior authorization over FHIR

For an EHR that builds a Da Vinci PAS request itself, the route carries FHIR 4.0.1 and the type `Bundle`. The EHR posts to an `https` source with a `pas` block and signs in with the secret you bind to it. Ivren relays the request unchanged to the payer's PAS server.

When a payer answers that a request is pending, nothing more happens until the EHR asks again.

## What Ivren does not do

It does not decide eligibility or authorization, and it claims no conformance to a payer's companion guide.
