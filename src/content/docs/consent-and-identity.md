# Consent and patient identity

## Consent

The **Consent** screen holds patients' directives: permits and denials, which kinds of data they cover and when they apply. A route with a consent policy decides each message from them. The screen shows a fingerprint of each patient, never the identifier.

**Record a directive.** Press **Record**, give the assigning authority and the identifier, and choose permit or deny and the classes. The engine reads the change before its next message. Only owners and administrators can.

**Import directives.** FHIR R5 consents, and consent artefacts from India's ABDM once their signature verifies:

```shell
ivren consent registry import -state $state -fhir consent.json -fhir-release 5.0.0 -actor NAME
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

Where a consent has parts Ivren cannot map, the whole file is refused and nothing is recorded.

**Join spellings.** Two systems may write the same assigning authority differently. Ivren matches a directive only when the spelling agrees, unless you join them under **Authority aliases**. The engine counts spellings it does not recognise, so a feed that never matches shows up.

## Put a policy on a route

```shell
ivren consent classify -estate estate.json -namespace NS -route KEY -release 2.5.1 -dir ./consent
ivren consent pin -policy policy.json -dir ./consent
```

`classify` writes which fields hold which kind of data. `pin` prints the entry to paste into the route.

## Patient identity

The **Patient identity** screen shows where your systems disagree about who a patient is:

- one identifier with different names, birth dates or sex,
- names sent the wrong way round,
- a message missing the identifier its system always sends,
- a system whose identifiers suddenly change shape,
- two identifiers that look like one person.

A finding names the systems, routes and fields, never the patient. If you hold the identifier, **Check a patient** shows the findings for it.

Ivren never merges or corrects a record. That happens in the system that holds it.
