# AI services

A route can send a copy of its messages, de-identified or limited by consent, to a vendor's model and carry the answer back as a message. Ivren routes, receipts and watches the exchange. It never reads, scores or interprets an answer.

This is separate from [Orion](/docs/orion), which is Ivren's own assistant.

## Set one up

Add an `ai` block to an HTTPS destination that has an approved target:

- the service's name, and the model and version your reviewer approved,
- the feed: `consented` or `deidentified`,
- the answer header that names the model version,
- the route its answers return on,
- how many seconds to wait for an answer, up to 90,
- the response time you expect, and how many missing answers raise an alert.

If that header does not name the approved version, the answer is withheld and the message is parked. If you set no header, versions are not compared. A vendor that answers later can be polled, or can call back, for up to a day.

## What is sent

An HL7 v2 route needs a consent policy that strips or refuses identifiers, demographics, financial fields and unclassified fields. The engine does not start without it. On a consented feed, a patient's own permit can let through a class the policy says it may.

A de-identified feed then goes further. Every date is cut to the year, names, identifiers, contact details, notes and narrative are removed, and message IDs are replaced. A copy that cannot be de-identified is parked, not sent. FHIR and CDA feeds are always de-identified.

This follows HIPAA's Safe Harbor method. Expert determination is out of scope.

## Watch it

**AI services** shows each service's model and version, how many requests were answered, typical and slow response times over the last fifteen minutes, and the last twenty exchanges. It never shows a message or an answer.

## Imaging

The imaging gateway can send de-identified copies of studies to a vendor and file the results in your archive. The pixels are not changed. An image marked as having text burned into it is never sent, and neither is an unmarked ultrasound or secondary capture. An image wrongly marked as clean would be sent, so check what your modalities write.
