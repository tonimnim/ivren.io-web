# Health information exchange

> The exchange and Direct connections are built. They have been tested against test tools and stand-in servers, not against a live exchange or a real HISP.

## Submit documents

A route that carries CDA documents can submit them to an exchange:

- **XDS.b**, by Provide and Register (ITI-41).
- **MHD**, to an exchange that speaks FHIR (ITI-65).

For XDS.b, use a `soap` destination on a route whose standard is `cda`:

```json
"xds": {
  "source_id": "1.2.3.4",
  "affinity_domain": "1.2.3.5",
  "class_code": { "code": "18842-5", "scheme": "2.16.840.1.113883.6.1", "display": "Discharge summary" },
  "format_code": { "code": "…", "scheme": "…", "display": "…" },
  "facility_type_code": { "code": "…", "scheme": "…", "display": "…" },
  "practice_setting_code": { "code": "…", "scheme": "…", "display": "…" },
  "content_type_code": { "code": "…", "scheme": "…", "display": "…" },
  "registry": { "address": "https://xds.example.org/registry", "target": "state-hie" },
  "repositories": [
    { "id": "1.2.3.6", "address": "https://xds.example.org/retrieve", "target": "state-hie" }
  ],
  "pix": {
    "address": "pix.example.org:2576",
    "target": "state-pix",
    "sending_application": "IVREN",
    "receiving_application": "PIX"
  }
}
```

The exchange gives you the IDs and codes. Some parts are optional:

| Block | Adds |
| --- | --- |
| `registry`, `repositories` | **Find** and open |
| `pix` | The patient ID service |
| `pdq` | **Look up**, by name and birth date. Same shape as `pix` |
| `gateways` | Other communities (XCA) |
| `xua` | A signed statement of who asks |

For MHD, use an `https` destination with an `mhd` block: the same IDs and codes, `patients`, and `responder` for **Find**. An MHD server that asks Ivren to sign in is not supported yet.

Each approved target lists what it allows, such as **XDS provide**, **XDS query** and **PIX query**.

If a document carries only your own patient ID, Ivren asks the exchange's patient identity service for the right one. If that finds none, or more than one, the document is parked. The registry's answer settles the delivery, and a refusal parks it with the registry's code.

## Find and open a document

On **HIE documents**, choose the exchange and the community, give the patient's ID and press **Find**. **Look up** finds the ID from a name and birth date where the exchange offers it. Text documents such as a CDA summary open on screen.

Only owners and administrators can use it. Nothing found or opened is kept, and each request is recorded before it is sent.

## Say who is asking

Where an exchange requires it, each request carries a signed SAML assertion (XUA) that says who asks, for which organisation and for what purpose. The exchange must trust your signing certificate.

## Direct secure messaging

Ivren sends and receives Direct messages through your organisation's HISP, over its mail server. The HISP signs, encrypts and decides who is trusted. Ivren is not a HISP and holds no Direct certificate.

To send, use an `smtp` destination and add `direct` to its [mail settings](/docs/transport-settings#mail):

```json
"direct": { "delivery": "tracked", "window": "1h" }
```

`delivery` is `tracked`, or `failures` to hear only about those. `window` is how long to wait for the delivery notice, from a minute to a day.

To receive, use an `imap` or `pop3` source with `"direct": true` in `mail`. You need this route even if you only send, because delivery notices arrive on it.

The Documents screen shows, for each recipient, what was sent, delivered, overdue and failed. No alert is raised for a failed Direct message yet, so check the screen.

## National platforms

**Health exchange** connects to two platforms.

- **OpenHIM.** Press **Connect** and give the core's address, a login, a name such as `urn:mediator:ivren-kisumu`, and the host OpenHIM reaches this engine by. You need at least one route that receives over HTTP or HTTPS. Ivren registers as a mediator.
- **DHIS2.** Give the server, a login and an organisation unit, and choose daily, weekly or monthly. Each data value counts delivered HL7 v2 messages, such as tests in a month by age band. **Send again** corrects a closed period.

 Both have been run against the real OpenHIM and DHIS2 software in a lab. A period that began before counting did is shown as partial and never sent.

## Not built

- Joining TEFCA. That needs an agreement with a QHIN. Once you have one, Ivren can register as a UDAP client of a participant's FHIR API.
- Answering another community's patient discovery. Ivren only asks.
- The XDR alternative to Direct mail.
