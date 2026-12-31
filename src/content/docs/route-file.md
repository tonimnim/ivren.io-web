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
| `claims_preflight`, `claim_loop`, `request_reply` | For [claims](/docs/claims-and-charges). |

## Source

| Field | What it is |
| --- | --- |
| `transport`, `address` | How and where it receives. |
| `peers` | Who may connect: IP addresses, ranges, or `["any"]`. |
| `plaintext` | `true` when it listens in the clear off this machine. |
| `target` | The approved target, for a source that connects out, such as SFTP. |
| `credential` | The `binding` and `purpose` of a credential. |
| `any_ack_is_delivery` | For senders that count any reply as delivered. |
| `stay_connected` | Keeps a quiet MLLP connection open. |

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
| `store_and_forward` | Allows 1,000 attempts instead of 12, for a link that often fails partway. Required for an ASTM line used in both directions. |

Each transport also has its own block, named after it, such as `database`, `kafka`, `soap`, `mail`, `files` or `tcp`.

## Pinned files

Maps, contracts and consent policies are separate files beside the route document. The route names each one with its digest. If the file changes, the digest no longer matches and the engine refuses it, so what was reviewed is what runs.
