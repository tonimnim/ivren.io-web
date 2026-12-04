export type Feature = {
  name: string;
  description: string;
};

export type FeatureGroup = {
  key: string;
  title: string;
  summary: string;
  items: Feature[];
};

export const featureGroups: FeatureGroup[] = [
  {
    key: "map",
    title: "Map",
    summary:
      "One estate model across every interface Ivren routes — and every one it imported on the way in.",
    items: [
      {
        name: "Estate mapping",
        description:
          "Every interface Ivren runs, in one model: source, destinations, protocols, and which fields carry patient identifiers. Findings correlate across the whole estate rather than one server's channel list — which certificates expire, which feeds run unencrypted, and exactly which interfaces depend on each.",
      },
      {
        name: "Impact analysis",
        description:
          "See what breaks downstream if a field changes, before you change it. Credentials found inside exports are stripped at import and reported so they can be rotated. A malformed or truncated export is reported as a located finding, never silently skipped.",
      },
      {
        name: "The console",
        description:
          "A local web console served by the binary itself, bound to 127.0.0.1 only. Its screens cover the estate, operations, assurance, money and compliance, and each person sees the ones their role can open. One click loads bundled synthetic sample data so you can see the whole product without supplying a file. Keyboard-accessible.",
      },
    ],
  },
  {
    key: "prove",
    title: "Prove",
    summary:
      "Interfaces as provable artifacts: versioned, tested against recorded traffic, and gated on evidence.",
    items: [
      {
        name: "Regression testing & the deployment gate",
        description:
          "ivren run compares two output sets and decides PASS or FAIL. ivren gate decides whether a change may deploy, with an exit-code vocabulary built for CI: 0 PASS, 1 FAIL, 2 could-not-complete, 3 INDETERMINATE, 4 REFUSED.",
      },
      {
        name: "Replay & probe",
        description:
          "ivren replay replays a recorded corpus against approved, pinned, non-production targets only — a production-class target is structurally refused. ivren probe shows exactly what a connector would do without doing it.",
      },
      {
        name: "Route bundles",
        description:
          "Move routes from a test installation to production as one signed bundle, carrying the maps, data contracts and consent policies they pin and never a credential or a message. Nothing runs until the bundle is planned and applied, and on production a second person approves it first (built).",
      },
      {
        name: "Message tooling",
        description:
          "ivren parse prints an HL7 message's field tree with spec names, backed by an embedded HL7 dictionary spanning multiple versions.",
      },
      {
        name: "Wire-format depth",
        description:
          "Parsers and conformance machinery for HL7 v2 (multiple versions), FHIR R4 and R5 in JSON and XML, C-CDA, ASTM lab records, DICOM metadata and worklists (studies are relayed, held encrypted only while in transit, never kept as an archive of record), X12 claims envelopes, NCPDP pharmacy claims, plain JSON, and HL7 batch files (FHS/BHS), with LOINC, SNOMED CT, ICD-10 and RxNorm codes, plus database-to-database connector modeling. It performs every transport a route may declare: MLLP, HTTP and HTTPS, file, SFTP, FTPS and FTP, SMTP, IMAP and POP3, SOAP with WS-Security, STOMP, AMQP 0-9-1 and 1.0, Kafka, IBM MQ, databases (PostgreSQL, MySQL, SQL Server, and Oracle over TCPS), TCP, serial and ASTM.",
      },
    ],
  },
  {
    key: "run",
    title: "Run",
    summary:
      "The engine itself: listeners, one reviewed pipeline, and durable fan-out that is honest about failure.",
    items: [
      {
        name: "The engine",
        description:
          "Receives and delivers over MLLP, HTTP and HTTPS, file, SFTP, FTPS and FTP, SMTP, IMAP and POP3, SOAP with WS-Security, STOMP, AMQP 0-9-1 and 1.0, Kafka, IBM MQ, databases (PostgreSQL, MySQL, SQL Server, and Oracle over TCPS), TCP, serial and ASTM; filters and transforms through one durable, reviewed pipeline; fan-out to every destination. Behind it: fsync-before-ack queues, per-destination retry lanes with backoff, dead letters, replay and retention. Every transport that talks to a server has met real server software on one machine (Apache CXF, vsftpd, OpenSSH, GreenMail, Dovecot, Kafka, RabbitMQ, ActiveMQ, IBM MQ, PostgreSQL, MySQL, SQL Server and Oracle among them), not yet a vendor's sandbox or a production system. Serial was proved over pseudo-terminals without hardware; ASTM is built, and a real analyzer is still to come. Off the machine it delivers only to approved, pinned targets: over TLS or SSH, or in the clear by plain FTP, TCP or ASTM to a target declared plaintext. A production target needs a second person's approval.",
      },
      {
        name: "A disk that fills",
        description:
          "Below a free-space reserve, 512 MB by default, the engine refuses new messages with AE so senders hold them, raises an alert, keeps delivering, and takes messages again by itself once there is room. Proved in a drill of twelve full-disk rounds under load: every acknowledged message delivered.",
      },
      {
        name: "Failover pair",
        description:
          "Two engines share one state folder, one active and one standby. The standby takes over when the active stops or stops renewing its lease, and the old active steps down by itself. Nothing acknowledged is lost; a message in flight at the failure may arrive twice. Proved on one machine by 40 kills and suspends with nothing lost; not yet run across two servers.",
      },
      {
        name: "Runs as a service",
        description:
          "On Windows Server the engine runs as its own Windows service, restarting after a failure and draining before shutdown, so it keeps running with nobody signed in (built). On Linux the ivren-engine package runs it under systemd as its own user, verified on Debian 13 and on Rocky Linux 9 and 10 with SELinux enforcing; the package is coming soon.",
      },
      {
        name: "Backup and restore",
        description:
          "ivren backup copies a whole installation: queues, dead letters, the message archive, routes, credentials, the audit trail and the licence. ivren restore puts it back in a fresh folder and delivers what was queued. Neither needs a licence. Proved in a sandbox: 200 messages queued at the backup, every one delivered after the restore.",
      },
      {
        name: "Alert-on-silence",
        description:
          "An alert when an expected feed goes quiet — the failure nobody notices, because an empty queue and a green dashboard look identical to a healthy one. Each alert and its clear can go to email, a webhook, Slack or PagerDuty (built).",
      },
      {
        name: "Transforms",
        description:
          "Declarative field mapping with static “silent drop” analysis — finding fields a mapping loses before it runs.",
      },
      {
        name: "Message search & resend",
        description:
          "Search the archive by time, outcome and control id, or a route's messages by patient identifier, and resend one copy to its destination. A message opens masked. The full view, and an export of up to 200 messages, each need a reason and a second person's approval, last 30 minutes and are watermarked; an export is sealed under a key shown once (built).",
      },
      {
        name: "Offline licensing",
        description:
          "License keys with air-gapped activation: an activation request can be carried out on paper or USB and the signed license pasted back. A lapse never stops deployed routes, and never locks you out of activate, help, or uninstall.",
      },
    ],
  },
  {
    key: "connect",
    title: "Connect",
    summary:
      "The profiles hospitals are asked for: FHIR, IHE exchange, payers, documents, lab instruments and imaging.",
    items: [
      {
        name: "FHIR",
        description:
          "FHIR R4 and R5, in JSON and XML. A FHIR facade over the engine and bulk export. US Core 6.1.0 for Patient and vital signs, not a full US Core server.",
      },
      {
        name: "Health information exchange",
        description:
          "IHE XDS.b, XCA, PIX, PDQ, MHD, PDQm and XUA, each proved against reference software (NIST's XDS Toolkit, OpenEMPI, HAPI FHIR). XCPD as an initiating gateway is built.",
      },
      {
        name: "Documents",
        description:
          "C-CDA documents written from ADT messages. Direct secure messaging through your HISP, with delivery followed per recipient (built).",
      },
      {
        name: "Payers",
        description:
          "X12 837 and 835, 270 and 271, 278 and CAQH CORE envelopes. Da Vinci PAS prior authorization over FHIR, checked against the PAS 2.0.1 profiles (built; a payer's live endpoint is still to come).",
      },
      {
        name: "Lab instruments and imaging",
        description:
          "ASTM E1381 and E1394 with analyzers over TCP or a serial port, both ways on one link: results relayed or turned into HL7 ORU, and HL7 ORM and OML orders sent as ASTM orders (built; a real analyzer is still to come). An imaging gateway: C-STORE over TLS, STOW-RS, and prior studies fetched by C-MOVE or C-GET.",
      },
      {
        name: "Around the engine",
        description:
          "Sign-in through your own identity provider (OIDC, proved against Keycloak), OpenTelemetry export proved against a stock collector, Prometheus metrics on this machine by default (built), consent-aware routing for India's ABDM (built), the audit trail sent to your SIEM as IHE ATNA or JSON over syslog inside TLS (built, not yet run against a SIEM product), and OpenHIM and DHIS2, proved live.",
      },
    ],
  },
  {
    key: "migrate",
    title: "Migrate",
    summary:
      "The on-ramp off your current engine — proved one interface at a time, not promised.",
    items: [
      {
        name: "Import an existing estate",
        description:
          "Ivren reads the configuration exports of the engine you run today and builds the estate model from them. Nobody else reads anyone else's configuration — each engine knows only its own channels — which is what makes leaving one normally a rewrite. For each channel Ivren says whether it carries, drafts an Ivren route for those that do and names why the others don't. A draft runs nothing until someone plans it on the Routes screen or shadows it.",
      },
      {
        name: "Shadow-run migration",
        description:
          "Run a proposed Ivren route over the same inbound messages your existing engine received, deliver nothing, and compare what Ivren would have sent with what the incumbent wrote out, in a signed divergence report that locates any difference to the exact field. Cut over one interface at a time when the report reads zero.",
      },
      {
        name: "Role-based access",
        description:
          "Eight roles, closed and enforced on the server: owner, admin, engineer, operator, auditor, revenue for the revenue cycle, safety for the clinical safety officer who signs the safety file, and registrar for health information management. Every sensitive view and change is recorded in a hash-chained audit trail.",
      },
    ],
  },
  {
    key: "orion",
    title: "Orion",
    summary:
      "Ivren's assistant, ready to use with every paid plan on a machine activated online. Ivren provides the model; there is no key to bring.",
    items: [
      {
        name: "Answers from what it looked up",
        description:
          "Orion answers from what it looked up and says when it does not know. Every answer lists its sources, and each statement is checked against them before it is shown.",
      },
      {
        name: "Knows this installation",
        description:
          "Whether the engine is running, what routes and queues are doing, which alerts are open, what became a dead letter and where a message went, by its control id. Each person sees only what their own role can open.",
      },
      {
        name: "Suggests, never acts",
        description:
          "Orion can suggest starting or stopping the engine, or a route change, which opens in the route editor for a person to plan and decide. It changes nothing by itself.",
      },
      {
        name: "Message content stays home",
        description:
          "Every question and lookup is checked on the hospital's computer first, and a pasted HL7 message is refused. Conversations are kept on that computer, sealed with the installation's key.",
      },
    ],
  },
  {
    key: "money",
    title: "Money",
    summary:
      "Give revenue-cycle and compliance staff their own reasons to care about the interface layer.",
    items: [
      {
        name: "Charge reconciliation",
        description:
          "Hospital charges travel as interface messages. When a feed drops them, that's unbilled revenue nobody connects to the IT queue. Ivren counts both ends and reports exactly what didn't arrive, by interface and by day.",
      },
      {
        name: "Claims pre-flight",
        description:
          "X12 and NCPDP claims validation before submission — catch a rejectable claim before the clearinghouse does.",
      },
    ],
  },
];
