# Health information exchange

> The exchange and Direct connections are built. They have been tested against test tools and stand-in servers, not against a live exchange or a real HISP.

## Submit documents

A route that carries CDA documents can submit them to an exchange:

- **XDS.b**, by Provide and Register (ITI-41).
- **MHD**, to an exchange that speaks FHIR (ITI-65).

If a document carries only your own patient ID, Ivren asks the exchange's patient identity service for the right one. If that finds none, or more than one, the document is parked. The registry's answer settles the delivery, and a refusal parks it with the registry's code.

## Find and open a document

On **HIE documents**, choose the exchange and the community, give the patient's ID and press **Find**. **Look up** finds the ID from a name and birth date where the exchange offers it. Text documents such as a CDA summary open on screen.

Only owners and administrators can use it, with a fresh authenticator code. Nothing found or opened is kept, and each request is recorded before it is sent.

## Say who is asking

Where an exchange requires it, each request carries a signed SAML assertion (XUA) that says who asks, for which organisation and for what purpose. The exchange must trust your signing certificate.

## Direct secure messaging

Ivren sends and receives Direct messages through your organisation's HISP, over its mail server. The HISP signs, encrypts and decides who is trusted. Ivren is not a HISP and holds no Direct certificate.

The Documents screen shows, for each recipient, what was sent, delivered, overdue and failed. No alert is raised for a failed Direct message yet, so check the screen.

## National platforms

**Health exchange** connects to OpenHIM as a mediator, and reports aggregate counts to DHIS2, such as tests delivered in a month by age band. Both have been run against the real OpenHIM and DHIS2 software in a lab. A period that began before counting did is shown as partial and never sent.

## Not built

- Joining TEFCA. That needs an agreement with a QHIN. Once you have one, Ivren can register as a UDAP client of a participant's FHIR API.
- Answering another community's patient discovery. Ivren only asks.
- The XDR alternative to Direct mail.
