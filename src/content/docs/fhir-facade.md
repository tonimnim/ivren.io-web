# The FHIR facade

A small FHIR API in the shape of your own estate, for building and testing an app against. It serves Patient, Encounter and Observation, to read and search. An element is there only if one of your interfaces reads the field behind it, so [import your estate](/docs/importing-your-estate) first.

The patients are made up unless an owner or administrator turns on live data.

## Where it answers

> The facade answers only on the computer the console runs on, and only while the console is open. It has no address on your network, and a reverse proxy in front of it is refused.

| | |
| --- | --- |
| R4 | `http://127.0.0.1:PORT/fhir/r4` |
| R5 | `http://127.0.0.1:PORT/fhir/r5` |

The **FHIR facade** screen shows the port. `ivren ui` uses 7749. The desktop app picks a new one each time it opens.

To reach it from another computer, forward the same port over SSH, as for [the console on a Linux server](/docs/linux-server#open-the-console).

A phone app or a website cannot use it directly. To pass data to one, [send it to your own server](#pass-data-to-an-app).

## Connect

1. Press **New client**, name it, and pick what it may read.
2. Copy the ID and the secret. The secret is shown once.
3. Ask for a token, which lasts an hour:

```shell
curl -u ID:SECRET -d grant_type=client_credentials http://127.0.0.1:7749/fhir/r4/token
```

4. Send it with each request:

```shell
curl -H "Authorization: Bearer TOKEN" http://127.0.0.1:7749/fhir/r4/Patient
```

**Revoke** ends a client's tokens at once. **Try it** sends a request from the screen.

`/metadata` and `/.well-known/smart-configuration` need no token. The permissions are `system/Patient.rs`, `system/Encounter.rs`, `system/Observation.rs` and `system/Group.rs`.

## Search

| Resource | Search by |
| --- | --- |
| Patient | `_id`, `identifier`, `family`, `birthdate`, `gender` |
| Encounter | `_id`, `patient`, `subject` |
| Observation | `_id`, `patient`, `subject`, `code` |

A page holds 50 results. `_count` asks for up to 200, and `_offset` for the next page. Answers are JSON, or XML with `_format=xml`. A search it does not list is refused, not ignored.

Over R4, resources claim US Core 6.1.0 profiles for Patient and vital signs when they meet them. It is not a complete US Core server.

## Live data

An owner or administrator turns on live data by typing a confirmation, then presses **Mark live** on each client that may read it. Other clients keep the made-up patients.

A live client reads one patient at a time, and has to know the identifier. It searches for the patient, then uses the ID that comes back:

```text
Patient?identifier=urn:ivren:authority:AUTHORITY|ID
Observation?patient=THE-ID-RETURNED
```

- An answer covers the patient's newest 50 messages. It is not a whole record.
- A client can make 30 requests at once, then two a second.
- Every request is written to the audit trail before it is answered.

## Export a group

1. Press **New group**. Name it, choose the purpose, and list the members, one `authority|identifier` on each line. Up to 10,000.
2. The client asks for the export, with `Prefer: respond-async`:

```text
GET /fhir/r4/Group/ID/$export
```

3. It asks again at the address in `Content-Location` until the list of files comes back.

There is one NDJSON file for each resource type. `_type`, `_since` and `_until` narrow it. Files are kept for an hour.

Live data must be on, and the client needs the **Group** permission. Consent is checked for each member. An export can be de-identified, and one for public health always is.

## Pass data to an app

An app on a phone or on the internet should talk to a server of your own, and that server to Ivren:

- **To the app.** A route sends HL7, FHIR or JSON to your server over [HTTPS](/docs/transports#http-and-https), as an [approved target](/docs/approved-targets).
- **From the app.** Your server posts FHIR or JSON to an HTTPS source on a route. Ivren takes messages only from the addresses you list, so a phone cannot post to it directly.

Signing patients in, and showing each one only their own data, is your app's work.
