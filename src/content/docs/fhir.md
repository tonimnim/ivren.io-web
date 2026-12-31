# FHIR

Ivren reads and routes FHIR R4 and R5, writes FHIR from HL7 v2, looks things up on a FHIR server, and can serve a small FHIR API for testing.

## Send HL7 v2 to a FHIR server

1. Add a credential for the server.
2. Add an approved target for it, and another that allows **Token request** if its [token server](/docs/approved-targets#token-servers) is on a different host.
3. Add an HTTPS destination with a [map](/docs/maps) that writes the resource the server expects.

Values are written in the form FHIR gives each element: a reading becomes a number, and an HL7 time becomes a date with its offset. A value the element cannot hold parks the message, naming the rule and the element but not the value.

If the server refuses a resource, the dead letter carries its status, issue code and the element at fault. Its sentences are left out, because they often quote the patient's data.

## Look something up

A FHIR lookup searches a server at delivery and writes what it finds into that destination's copy, such as a patient's ID from a master patient index.

- One match: the elements it names are written.
- None: the route says whether to `keep`, `clear` or `park`. There is no default.
- More than one: the copy is parked. Ivren never guesses between two patients.

```json
"lookup": {
  "address": "https://fhir.example.org/R4",
  "target": "patient-index",
  "credential": { "binding": "patient-index", "purpose": "smart-backend-services" },
  "resource": "Patient",
  "search": [
    { "param": "identifier", "from": "PID-3.1", "system": "urn:oid:1.2.3" }
  ],
  "write": [
    { "element": "Patient.identifier[0].value", "to": "PID-3.1" }
  ],
  "on_miss": "park",
  "budget_ms": 2000
}
```

It works on HL7 v2 routes, with up to 8 search terms and 32 fields to write. The target must allow **FHIR lookup**.

The sender's acknowledgement never waits for a lookup.

A route does not fetch new records from a FHIR server on a schedule.

## Receive FHIR

Give a route the standard `fhir` and an HTTPS source. The sender posts one resource at a time and is answered 202 once it is stored. See [HTTP and HTTPS](/docs/transports#http-and-https).

## Serve FHIR

The [FHIR facade](/docs/fhir-facade) is a small FHIR API in the shape of your estate, for building and testing an app against.
