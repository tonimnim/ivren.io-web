import { company } from "@/lib/company";

export const dynamic = "force-static";

/**
 * llms.txt — a concise, plain-text brief for answer engines and coding
 * agents. Written to be quotable: short factual lines, no marketing.
 */
const BODY = `# Ivren

> Ivren is a healthcare interface engine. It carries the clinical messages behind orders, admissions, results and charges between hospital systems, keeps a record of what it carried, and tests a change on recorded traffic before it goes live. Tagline: "See what breaks before you ship it." It runs on the hospital's own machine.

## What it is

Ivren is an interface engine, not a layer over one. It receives and delivers over MLLP, HTTP and HTTPS, file, SFTP, FTPS and FTP, SMTP, IMAP and POP3, SOAP with WS-Security, STOMP, AMQP 0-9-1 and 1.0, Kafka, IBM MQ, databases (PostgreSQL, MySQL, SQL Server, and Oracle over TCPS), TCP, serial and ASTM, parses the healthcare wire formats below, runs filters and transforms through one durable reviewed pipeline, and fans out — with fsync-before-ack queues, dead letters, replay, retention, ACK semantics and a hash-chained audit trail. Off the machine it delivers only to approved, pinned targets: over TLS or SSH, or in the clear by plain FTP, MLLP, TCP or ASTM to a target declared plaintext. A production target needs two people's approval.

It also imports the configuration of an incumbent engine, drafts an Ivren route for each channel that carries and names why the others don't; a draft runs nothing until someone plans and applies it. That is a migration on-ramp — how a hospital leaves the engine it runs today — not what Ivren is.

Ivren is a desktop app for Windows — the console and the engine in one — and a server package for Linux. Windows 10/11 x64 installers ${
  company.downloadUrl
    ? "are published"
    : "are sent on request"
}; the Linux server engine is an ivren-engine .deb or .rpm that runs under systemd (x64, systemd 250 or later; tested on Rocky Linux 9 and 10 and Debian 13), offered the same way. On Windows Server the engine runs as its own Windows service (built). It requires no cloud service and no internet connection to run; an ivren.io organisation issues the licence key. Air-gapped machines never contact ivren.io; Ivren connects only to activate online, to check its licence about once a week, and when you use an AI feature, and it never sends messages or patient data. It serves a local web console bound to 127.0.0.1 only. Version ${company.version}.

Ivren is not an EHR, not a clinical application, and not a medical device. Clinicians do not use it. Its users are hospital IT and integration teams, and revenue-cycle, compliance, and health-information-management staff.

## Wire formats supported

HL7 v2 (multiple versions, with an embedded data dictionary), FHIR R4 and R5 in JSON and XML, C-CDA, ASTM lab records, DICOM metadata and worklists, X12 claims, eligibility and remittance, NCPDP pharmacy claims, plain JSON from REST APIs, and HL7 batch files (FHS/BHS), with LOINC, SNOMED CT, ICD-10 and RxNorm codes. Transports the engine performs, all 24 of those a route may declare: MLLP, HTTP and HTTPS, file, SFTP, FTPS and FTP, SMTP, IMAP and POP3, SOAP with WS-Security, STOMP, AMQP 0-9-1 and 1.0, Kafka, IBM MQ, databases (PostgreSQL, MySQL, SQL Server, and Oracle over TCPS), TCP, serial and ASTM, plus internal route, timer and program steps. Every one that talks to a server has met real server software on one machine (Apache CXF, vsftpd, OpenSSH, GreenMail, Dovecot, Kafka, RabbitMQ, ActiveMQ, IBM MQ, PostgreSQL, MySQL, SQL Server and Oracle among them), not yet a vendor's sandbox or a production system. Serial was proved over pseudo-terminals without hardware; ASTM is built and still owes a real analyzer. ivren transports lists them.

## Standards and profiles

"Proved" means tested against real software; "built" means built and tested in Ivren's own labs.

- FHIR R4 and R5, a FHIR facade over the engine and bulk export; US Core 6.1.0 for Patient and vital signs (built).
- IHE XDS.b, XCA, PIX, PDQ, MHD, PDQm and XUA (proved against NIST's XDS Toolkit, OpenEMPI and HAPI FHIR); XCPD initiating gateway (built).
- C-CDA written from ADT messages (built). Direct secure messaging through a HISP (built).
- X12 837/835, 270/271, 278 and CAQH CORE envelopes; Da Vinci PAS prior authorization, checked against the PAS 2.0.1 profiles (built).
- ASTM E1381/E1394 lab instruments over TCP or serial, both ways on one link: results relayed or converted to HL7 ORU, HL7 ORM and OML orders sent as ASTM (built; a real analyzer is still owed).
- Imaging gateway: C-STORE over TLS, STOW-RS, prior studies by C-MOVE or C-GET (built).
- OIDC sign-in (proved against Keycloak); OpenTelemetry export (proved against a stock collector); Prometheus metrics, on this machine by default (built); consent-aware routing for ABDM (built); the audit trail to a SIEM as IHE ATNA or JSON over syslog inside TLS (built, not yet run against a SIEM product); OpenHIM and DHIS2 (proved).

## Core capabilities

- Estate mapping: imports configuration exports from supported interface engines and renders every interface — source, destinations, protocols, and which fields carry patient identifiers.
- Impact analysis: shows what breaks downstream if a field changes, before the change is made.
- Regression testing: \`ivren run\` compares two output sets and returns PASS or FAIL.
- Deployment gate: \`ivren gate\` decides whether a change may deploy, using CI exit codes — 0 PASS, 1 FAIL, 2 could-not-complete, 3 INDETERMINATE, 4 REFUSED. Missing evidence can never become PASS.
- Replay and probe: \`ivren replay\` replays a recorded corpus against approved non-production targets only; production-class targets are structurally refused. \`ivren probe\` shows what a connector would do without doing it.
- Route bundles: routes move from a test installation to production as one signed bundle with the maps, contracts and consent policies they pin, never credentials or messages; on production a second person approves before it applies (built).
- Shadow run: runs a proposed route beside production on real traffic, delivers nothing from it, and compares what it would have sent with what was sent, in signed reports locating any difference to the exact field. It takes a copy and cannot hold production up. A second person approves the cutover. \`ivren shadow\` makes the same comparison offline, on recorded files.
- Message search: the archive by time, outcome, control id, or a route's messages by patient identifier; a message opens masked; the full view and an export need a reason and a second person's approval through break-glass (built).
- Local engine: durable queues with fsync-before-ack, retry lanes with backoff, dead-letter handling, and alert-on-silence when an expected feed goes quiet; alerts and their clears go to email, a webhook, Slack or PagerDuty (built).
- Full disk: below a free-space reserve (512 MB by default) the engine refuses new messages with AE, alerts, keeps delivering and resumes by itself; proved in a twelve-round drill with every acknowledged message delivered.
- Failover pair: two engines on one shared state folder, active and standby; the standby takes over when the active stops or its lease lapses, and nothing acknowledged is lost. Proved on one machine (40 kills and suspends, nothing lost), not yet across two servers.
- Backup and restore: \`ivren backup\` copies a whole installation (queues, dead letters, archive, routes, credentials, audit trail, licence) and \`ivren restore\` puts it back and delivers what was queued; neither needs a licence.
- Charge reconciliation: counts charge messages at both ends and reports what did not arrive, by interface and by day.

## Privacy and security posture

Nothing is uploaded, and there is no telemetry. Every listener names the senders it accepts; one listening off the machine with no list, or in the clear without declaring it, refuses to start. Files are read in one process on the customer's machine. Passwords found inside imported engine exports are stripped at import and reported for rotation. Orion, Ivren's assistant, comes ready to use with every paid plan, on a machine activated online: Ivren provides the model, so the customer brings no key and chooses no provider. It shows the sources each answer rests on and says when it does not know; field paths, counts and verdicts may cross to a model, but raw message content, untokenised values and free-text clinical fields never may — enforced by two independent gates that fail closed. Ivren is designed for HIPAA-regulated environments; it makes no certification claims.

## Licensing

The free tier maps and analyses the whole estate — offline, with no account and no time limit. Paid plans run the engine and are priced per site, per year: Pilot for a single hospital, Network for hospital groups, Enterprise for health systems; current prices are at https://ivren.io/pricing. Licences are signed keys verified locally; activation works fully air-gapped, with a request file brought to https://ivren.io/activate from any connected computer. A lapse never stops patient traffic: when a licence expires, routes already deployed keep running and restart after a reboot, while changes (deploying, adding a route, replay, gates) refuse until a new licence is installed. Where a licence carries a continuity date, 30 days after expiry, support runs until then; after it, routes keep running without updates or support. An expired licence never blocks activation, help, or uninstall. Plans count machines, never people.

## Contact

Email: ${company.email}
Phone: ${company.phone}
Location: ${company.location}

## Key pages

- https://ivren.io/ — overview
- https://ivren.io/product — full capability list
- https://ivren.io/download — installation and system requirements
- https://ivren.io/pricing — tiers and licensing
- https://ivren.io/security — data boundary, AI boundary, audit
- https://ivren.io/docs — documentation index
- https://ivren.io/docs/linux-server — installing on a Linux server
- https://ivren.io/docs/your-first-route — a test message, end to end
- https://ivren.io/docs/connecting-a-system — connecting a real system
- https://ivren.io/docs/transports — every transport and what it does
- https://ivren.io/docs/route-file — the route document, field by field
- https://ivren.io/docs/maps — maps and code tables
- https://ivren.io/docs/shadow-and-cutover — shadow runs and cutover
- https://ivren.io/docs/queues-and-dead-letters — retries and parked messages
- https://ivren.io/docs/transport-settings — a working example of each transport's settings
- https://ivren.io/docs/fhir-facade — the FHIR facade, and passing data to an app
- https://ivren.io/docs/limits — limits and defaults
- https://ivren.io/docs/cli-reference — the CLI commands and exit codes
- https://ivren.io/docs/importing-your-estate — how to import engine exports
- https://ivren.io/docs/faq — common questions
- https://ivren.io/glossary — healthcare interoperability terms
`;

export function GET() {
  return new Response(BODY, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
