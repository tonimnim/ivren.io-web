# Maps and code tables

A map turns a message into another type, another release or a FHIR resource. It belongs to one destination, so the route's other destinations still get the original.

## How a map works

A map is a list of rules, not a script. Each rule writes one position from the source.

| Operation | Effect |
| --- | --- |
| `copy` | Copies a field. |
| `default` | Copies a field, or writes a fixed value when it is empty or none is named. |
| `concat` | Joins several fields. |
| `join` | Joins every repeat of a field into one, such as a note sent as many `OBX` lines. |
| `split` | Takes part of a field. |
| `lookup` | Translates a code with a table. |
| `drop` | Leaves a field out on purpose. |

Any rule can have a condition. Because a map is not a program, Ivren can say without running it which fields it carries, which it drops on purpose and which it drops because no rule mentions them.

```json
{
  "schema": "ivren.xlate.map/1",
  "id": "site.adt-to-patient",
  "revision": 1,
  "source": {
    "standard": "hl7v2",
    "message_code": "ADT",
    "trigger": "A01",
    "version": "2.5.1",
    "segments": ["MSH", "PID"]
  },
  "target": { "standard": "fhir", "resource_type": "Patient" },
  "tables": [
    {
      "name": "gender",
      "on_miss": "empty",
      "entries": [
        { "from": "F", "to": "female" },
        { "from": "M", "to": "male" }
      ]
    }
  ],
  "rules": [
    { "id": "family", "op": "copy", "from": ["PID-5.1"], "to": "Patient.name[0].family" },
    { "id": "gender", "op": "lookup", "from": ["PID-8"], "to": "Patient.gender", "table": "gender" },
    { "id": "ssn", "op": "drop", "from": ["PID-19"] }
  ]
}
```

FHIR paths count from zero, so the first name is `Patient.name[0]`.

### Conditions

`when` runs a rule only if a field passes a test: `present`, `absent`, `equals`, `not_equals` or `in`.

```json
{
  "id": "inpatient",
  "op": "copy",
  "from": ["PV1-3"],
  "to": "PV1-6",
  "when": { "path": "PV1-2", "test": "equals", "values": ["I"] }
}
```

`pick` has the same shape and chooses one segment among several, such as the `OBX` whose `OBX-3.1` is `8462-4`. None writes nothing, and two refuse the message.

### One message, several resources

`"each": { "segment": "OBX" }` on the map writes one output for each segment, such as one Observation for each result. One message can make up to 500.

### Limits

A map can hold 2,048 rules and 128 tables of 4,096 rows, and be up to 4 MB.

## Add a map to a destination

```json
"map": {
  "file": "maps/adt-to-patient.xlate.json",
  "digest": "<64 hex characters>",
  "emits": "fhir",
  "release": "4.0.1"
}
```

`file` is beside the route document. `emits` is `hl7v2` or `fhir`, and `release` goes with FHIR only. If the digest is wrong, the engine refuses to start and prints the right one.

The engine also refuses a map when:

- the route lists any message type but the one the map reads, or none,
- the route's version is not the map's,
- a field the target requires has no rule,
- it writes FHIR and the destination is MLLP,
- the route carries claims or has a consent policy.

## Start from a template

On **Assisted mapping**, **Templates** adds a ready draft: scheduling to orders (`SIU^S12` to `ORM^O01`), and three that write FHIR for Epic: vital signs, blood pressure and clinical notes. Change the codes to your site's before you use one.

## Draft a map from samples

**Assisted mapping** proposes a map from your own messages.

1. Press **New mapping** and paste or drop sample messages under **From samples**.
2. Choose the type and release to map to, and add **To samples** if the type changes.
3. Press **Propose**, and accept the pairs you agree with.
4. Read **Losses**: identifiers and other fields the map would not carry, and required fields nothing fills.

The samples stay on this computer. Ivren keeps which positions they fill, not their values. If Orion suggests a pair, it is checked against the HL7 dictionary and your samples, and withheld if it cannot be confirmed.

## Put a draft to use

1. Press **Use on route** beside the draft. The route editor opens a plan with the map added. If the map writes FHIR, change `"emits": "hl7v2"` to `"emits": "fhir"` in the editor first.
2. Run a [shadow run](/docs/shadow-and-cutover) that includes it.
3. After a clean period, someone who did not write the draft approves it.

A drafted map does not run before that. Editing it makes a new draft that needs approving again.

## Code tables

The **Map** screen shows each map in use, its tables and every row, with who added it and from which file.

`on_miss` decides what happens to a code the table does not hold:

| Policy | Result |
| --- | --- |
| `pass` | The code goes through unchanged. |
| `empty` | The field is emptied. |
| `default` | A set value is written. |
| `fail` | The message is parked. |

To add rows by hand or from a file, open **Code table**, then **Import CSV**. **Targets are LOINC** checks each code you add.

**Codes no table holds** lists the codes that were missed, and how often. Add a row, save, and restart the engine to run it.

> Messages still queued under the old map move to [Dead letters](/docs/queues-and-dead-letters) at that restart. Let the queue empty first, or replay them afterwards.

Tables also move as CSV with the header `from,to`:

```shell
ivren table export -map lab.xlate.json -table tests -o tests.csv
ivren table import -map lab.xlate.json -table tests -csv tests.csv -on-miss fail -actor NAME
ivren table coverage -state $state
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

An import changes the map file, so its digest changes too. Put the digest the command prints on the route, or the engine refuses the map. Saving on the Map screen does this for you.

## Build a whole interface

**New interface**, on Assisted mapping, builds a route, its maps, a data contract and test cases from a description. Under **Implementation guide** you can add the other system's PDF, which is read on this computer. **Build package** checks the parts and runs the cases. **Accept and plan** takes it to the route editor. Nothing runs until the plan is applied.
