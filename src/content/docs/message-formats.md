# Message formats

A route carries one standard. A job that needs two is two routes, because a field path belongs to one standard.

## What a route can carry

| Standard | Versions | Filter | Transform | Map |
| --- | --- | --- | --- | --- |
| HL7 v2 | 2.1 to 2.8.2 | yes | yes | yes |
| FHIR | R4 (4.0.0, 4.0.1) and R5 (5.0.0) | no | no | no |
| JSON | any document | yes | yes | no |
| X12 | 5010 claims and other transactions | no | no | no |
| NCPDP | D.0 pharmacy claims | no | no | no |
| CDA | R2 and C-CDA document types | no | no | no |
| ASTM | E1394 records | no | no | no |
| Document | any file, such as a PDF | no | no | no |

A map reads HL7 v2 and writes HL7 v2 or FHIR.

## How to write it in a route

| Standard | `standard` | `version` | `types`, for example |
| --- | --- | --- | --- |
| HL7 v2 | `hl7v2` | `2.5.1` | `{ "code": "ADT", "trigger": "A01" }` |
| FHIR | `fhir` | `4.0.1` | `{ "code": "Patient" }` |
| JSON | `json` | none | none |
| X12 | `x12` | `005010X222A1` | `{ "code": "837" }` |
| NCPDP | `ncpdp` | `D0` | `{ "code": "B1" }` |
| CDA | `cda` | `R2` | `{ "code": "discharge-summary" }` |
| ASTM | `astm` | `E1394` | `{ "code": "result" }` |
| Document | `document` | none | none |

With no `types`, the route takes every type. An HL7 type with no `trigger` takes every trigger. A message of a type that is not listed is refused.

## HL7 v2

Every HL7 v2 route names its release, because the same position can mean different things in different releases. Ivren never guesses one. `ivren versions` lists the releases your build knows.

| Type | Carries |
| --- | --- |
| ADT | Admissions, transfers, discharges and updates |
| ORM, OMG, OML | Orders |
| ORU | Results |
| SIU | Scheduling |
| MDM | Clinical documents |
| DFT | Charges |
| VXU | Immunizations |
| MFN | Master files |

## FHIR

Resources travel as JSON or XML. A route converts XML to JSON on arrival, and a destination can declare `xml` to receive XML. A resource that is not valid in the route's release is refused, not converted.

## JSON

Filters and transforms name fields by path, such as `order.status` or `order.items[0].code`. A document no step changed is delivered as the bytes that arrived. A document that names the same key twice is parked.

## X12 and NCPDP

Claims routes check each claim and relay it byte for byte. Other X12 routes, such as eligibility, claim status and remittance, relay an interchange when every transaction in it is on the route's list and its control totals add up. See [Claims and charges](/docs/claims-and-charges).

## CDA and documents

A CDA route relays documents of the types it lists, unchanged. Ivren can also write C-CDA documents from HL7 v2. A route whose standard is `document` relays any file as it is. See [Documents](/docs/documents).

## Moving between standards

| From | To | How |
| --- | --- | --- |
| HL7 v2 | Another HL7 v2 type or release | A [map](/docs/maps) |
| HL7 v2 | FHIR | A map |
| HL7 v2 | C-CDA | A destination that declares `cda` |
| ASTM results | HL7 ORU^R01 | A destination that declares `hl7` |
| HL7 orders | ASTM | A destination that declares `astm` |

## Look inside a message

```shell
ivren parse message.hl7
ivren cda inspect document.xml
```

`parse` prints the field tree. Add `-raw` for the values as sent, or `-names=false` to leave out the field names. `cda inspect` lists templates, sections and findings without printing what the document says. Both run on this machine and need no licence to understand an estate.
