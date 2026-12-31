# Data contracts

A data contract is a set of rules the messages on a route must meet, such as "PID-3.1 is eight characters" or "PID-8 is M, F or U". Ivren checks each message of the types it names. Contracts work on HL7 v2 routes.

## Observe or enforce

| Mode | A message that breaks a blocking rule |
| --- | --- |
| `observe` | Goes on, and is flagged. |
| `inline` | Is held. |

A contract that names no mode observes. Start there, see what it flags, then enforce. A rule with the severity `review` or `informational` never holds a message.

A contract that flags or holds messages raises an [alert](/docs/alerts).

## Write one

```json
{
  "schema": "ivren.data-contract/1",
  "id": "site.adt-demographics",
  "version": "1",
  "interface_id": "adt-to-lab",
  "mode": "observe",
  "hl7v2_profile": {
    "schema": "ivren.hl7v2.profile/1",
    "id": "site.adt",
    "version": "1",
    "hl7_version": "2.5.1",
    "applies_to": ["ADT^A01"],
    "requirements": [
      { "id": "pid", "kind": "segment", "path": "PID", "cardinality": "1..1", "severity": "blocking" },
      { "id": "mrn", "kind": "length", "path": "PID-3.1", "length": "8..8", "severity": "blocking" },
      { "id": "sex", "kind": "value_set", "path": "PID-8", "values": ["M", "F", "U"], "severity": "review" }
    ]
  }
}
```

| Kind | Checks |
| --- | --- |
| `segment` | How many times a segment appears |
| `field` | How many times a field appears |
| `length` | A value's length |
| `value_set` | A value is one of a list |

`interface_id` must be the route's `key`. A message type that is not in `applies_to` is not checked. In `inline` mode, a message in a different HL7 release from `hl7_version` is held, because its blocking rules cannot be decided.

Paths are checked against the HL7 dictionary when the contract loads, so a mistyped path is refused instead of never failing.

Counts are written `1..1`, `0..1` or `1..*`.

## Pin it on a route

Keep the file in a `contracts` folder beside the route document, named after the contract's `id`, and run:

```shell
ivren contract pin -contract contracts/site.adt-demographics.json
```

It prints the `data_contract` entry to paste into the route, with the file's digest. If the file changes, the digest no longer matches and the route is refused until the contract is pinned again.

## What a finding says

A finding names the rule and the field position. It never shows the value.
