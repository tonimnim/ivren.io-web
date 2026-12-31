# FHIR

Ivren reads and routes FHIR R4 and R5, writes FHIR from HL7 v2, looks things up on a FHIR server, and can serve a FHIR API of its own.

## Send HL7 v2 to a FHIR server

1. Add a credential for the server.
2. Add an approved target for it, and another if the token endpoint is on a different host.
3. Add an HTTPS destination with a [map](/docs/maps) that writes the resource the server expects.

Values are written in the form FHIR gives each element: a reading becomes a number, and an HL7 time becomes a date with its offset. A value the element cannot hold parks the message, naming the rule and the element but not the value.

If the server refuses a resource, the dead letter carries its status, issue code and the element at fault. Its sentences are left out, because they often quote the patient's data.

## Look something up

A FHIR lookup searches a server at delivery and writes what it finds into that destination's copy, such as a patient's ID from a master patient index.

- One match: the elements it names are written.
- None: the route says whether to `keep`, `clear` or `park`. There is no default.
- More than one: the copy is parked. Ivren never guesses between two patients.

The sender's acknowledgement never waits for a lookup.

A route does not fetch new records from a FHIR server on a schedule.

## The FHIR facade

The **FHIR facade** is a test API in the shape of your own estate, for app vendors to build against. It serves Patient, Encounter and Observation in R4 and R5, and an element is there only if one of your interfaces reads the field behind it.

The data is made up unless an owner or administrator turns on live data. To connect a vendor, press **New client** and give them the ID and the secret, which is shown once.

Over R4, resources claim US Core 6.1.0 profiles for Patient and vital signs when they meet them. It is not a complete US Core server.

## Live data

An owner or administrator can turn live data on by typing a confirmation, and marks each client that may read it. A live client reads one patient at a time, by identifier. Every request is written to the audit trail before it is answered.

## Bulk export

A live client can export a group of patients with `Group/[id]/$export`, as one NDJSON file for each resource type. Live data must be on, and the client must have been given the **Group** permission when it was created. You list the members and choose the purpose. Consent is checked for each member, and the export can be de-identified. It covers the facade's three resource types, from each patient's newest 50 messages. It is not a whole record.
