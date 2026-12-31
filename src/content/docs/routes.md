# Routes

A route is one interface: a source, optional filters and transforms, and one or more destinations. All the routes an engine runs are in one JSON document. The [route file](/docs/route-file) page lists its fields.

## What happens to a message

1. The source receives it and Ivren writes it to disk. Only then is the sender told `AA`.
2. The route's filters decide whether it goes on.
3. The route's transforms change it.
4. Each destination gets its own copy, with its own filters, transforms and map.
5. Each copy is queued and delivered on its own. A slow destination does not hold up the others.

## Edit routes

On **Routes**, press **Edit routes**. Change the document, press **Plan** to rehearse it on recorded traffic, then **Apply**. See [Planning a change](/docs/planning-a-change).

Editing needs the owner, administrator or engineer role. On an installation declared as production, only an owner or administrator can apply.

## Filters

A filter tests one field. A message that fails a route's filter is not delivered, and that is not an error. A copy that fails a destination's filter skips that destination only.

| Compare | Passes when the field |
| --- | --- |
| `equals`, `not_equals` | is, or is not, one value |
| `in`, `not_in` | is, or is not, in a list |
| `prefix` | starts with a value |
| `present`, `absent` | has, or has no, value |

```json
"filters": [
  { "field": "MSH-9.2", "compare": "in", "values": ["A01", "A03"] },
  { "field": "PID-3.1", "compare": "present" }
]
```

Every filter in the list must pass. The file is configuration, so never put a patient identifier in a filter.

## Transforms

| Do | Effect |
| --- | --- |
| `set` | Writes a fixed value. |
| `copy` | Copies one field into another. |
| `clear` | Empties a field. |
| `translate` | Replaces a value using a table. |

```json
"transforms": [
  { "do": "copy", "target": "PID-18.1", "from": "PID-3.1" },
  {
    "do": "translate",
    "target": "PV1-2",
    "mappings": [
      { "from": "I", "to": "INPATIENT" },
      { "from": "O", "to": "OUTPATIENT" }
    ],
    "on_miss": "park"
  }
]
```

`on_miss` has no default. Choose `keep`, `clear` or `park` for a value the table does not hold.

To change a message's type, release or standard, use a [map](/docs/maps).

## Chain routes

A destination with the `route` transport hands its copy to another route. Use it to split work, or to share one step between feeds.

## Hold duplicates

Dedupe holds a copy of a message the route already took, judged by its control ID.

```json
"dedupe": { "window_seconds": 600 }
```

It is off unless you add it, because some systems reuse control IDs and a correction can arrive with the ID of the message it corrects. A held copy waits in Dead letters, and replaying it from there delivers it. It works on HL7 v2 routes.

## Hold a route

| State | New messages | Delivery |
| --- | --- | --- |
| Paused | Accepted and queued | Held |
| Stopped | Not accepted; they stay with the sender | Held |

```shell
ivren engine pause adt-to-lab -state $state -actor NAME
ivren engine start adt-to-lab -state $state -actor NAME
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

Both states survive a restart. For planned work on a destination, use [Planned downtime](/docs/planned-downtime) instead.

## Export a list

**Export CSV** on Routes writes one row for each route and destination. It holds configuration, never message content.
