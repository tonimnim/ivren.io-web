# Route file

The routes an engine runs are one JSON document. The console edits it, and it can live in version control. Unknown fields are refused, so a typing mistake cannot pass silently.

## A complete example

```json
{
  "schema": "ivren.engine.route/v9",
  "namespace": "north-general",
  "routes": [
    {
      "key": "adt-to-lab",
      "name": "ADT to laboratory",
      "owner": "integration-team",
      "enabled": true,
      "content": {
        "standard": "hl7v2",
        "version": "2.5.1",
        "types": [
          { "code": "ADT", "trigger": "A01" },
          { "code": "ADT", "trigger": "A03" }
        ]
      },
      "source": {
        "name": "Ward ADT feed",
        "transport": "mllp",
        "address": "127.0.0.1:2575"
      },
      "filters": [
        { "field": "PID-3.1", "compare": "present" }
      ],
      "destinations": [
        {
          "key": "archive",
          "name": "Archive folder",
          "enabled": true,
          "transport": "file",
          "address": "C:/ivren/adt"
        }
      ]
    }
  ]
}
```

## Document

| Field | What it is |
| --- | --- |
| `schema` | The format's version. This build writes `ivren.engine.route/v9`. |
| `namespace` | The deployment these routes belong to. It is part of every route's identity. |
| `routes` | The routes. |

## Route

| Field | What it is |
| --- | --- |
| `key` | The route's permanent name, used by commands and other routes. |
| `name`, `description`, `owner`, `tags` | For people. |
| `enabled` | Whether the engine runs it. |
| `content` | The `standard`, its `version` and the message `types` accepted. |
| `source` | Where messages come from. |
| `filters`, `transforms` | Applied to every message, before the destinations. |
| `destinations` | Where copies go. |
| `data_contract` | A pinned [data contract](/docs/data-contracts). |
| `consent_policy` | A pinned consent policy. See [Consent and patient identity](/docs/consent-and-identity). |
| `dedupe` | How long to remember control IDs, in `window_seconds`. |
| `documents` | How long a document may wait for its acknowledgement. |
| `claims_preflight` | `x12`, `ncpdp_request` or `ncpdp_response`, on a [claims](/docs/claims-and-charges) route. |
| `claim_loop`, `request_reply` | Following claims to their answers, and [real-time requests](/docs/real-time-claims). |

## Source

| Field | What it is |
| --- | --- |
| `name`, `system` | For people: this connection, and what the other system is called. |
| `transport`, `address` | How and where it receives. |
| `peers` | Who may connect: IP addresses, ranges, or `["any"]`. |
| `plaintext` | `true` when it listens in the clear off this machine. |
| `target` | The approved target, for a source that connects out, such as SFTP. |
| `credential` | The `binding` and `purpose` of a credential. |
| `any_ack_is_delivery` | For senders that count any reply as delivered. |
| `stay_connected` | Keeps a quiet MLLP connection open. |
| `link` | How an ASTM or serial line connects: `listen`, `connect` or `line`. |

## Destination

| Field | What it is |
| --- | --- |
| `key`, `name`, `enabled` | As for a route. |
| `transport`, `address` | How and where it sends. |
| `target` | The approved target. Required for another machine. |
| `credential` | What it signs in with. |
| `plaintext` | `true` for an MLLP or ASTM link with no TLS. The target must say so too. |
| `filters`, `transforms` | Applied to this destination's copy only. |
| `map` | A pinned [map](/docs/maps), the last step before sending. |
| `lookup` | A [FHIR lookup](/docs/fhir) made at each delivery. |
| `connection` | `per_message` for an MLLP receiver that wants a new connection each time. |
| `listen` | For an MLLP receiver that connects to Ivren. |
| `format` | `xml`, to receive FHIR as XML. |
| `program` | A [program](/docs/programs) and its limits. |
| `ai` | An [AI service](/docs/ai-services). |
| `cda` | Writes [C-CDA documents](/docs/documents). |
| `xds`, `mhd` | Submits to a [health information exchange](/docs/health-information-exchange). |
| `mandated_feed` | A [state registry](/docs/immunization-registries) pack. |
| `hl7`, `astm`, `link` | For [laboratory instruments](/docs/laboratory-instruments). |
| `imaging_prefetch` | Asks the [imaging gateway](/docs/imaging) for earlier studies. |
| `store_and_forward` | Allows 1,000 attempts instead of 12, for a link that often fails partway. Required for an ASTM line used in both directions. |

Each transport also has its own block, such as `database`, `kafka` or `soap`. [Transport settings](/docs/transport-settings) shows them all.

## Rules for the document

- It can be up to 1 MB.
- Formats v1 to v9 are read.
- An enabled route needs at least one enabled destination.

## Pinned files

Maps, contracts and consent policies are separate files beside the route document. Contracts go in `contracts/` and consent policies in `consent/`, each named after its ID. The route names each one with its digest. If the file changes, the digest no longer matches and the engine refuses it, so what was reviewed is what runs.
