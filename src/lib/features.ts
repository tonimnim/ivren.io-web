export type Feature = {
  name: string;
  description: string;
};

export type FeatureGroup = {
  /** Anchor on the product page. */
  key: string;
  title: string;
  summary: string;
  items: Feature[];
};

/*
 * "Built" means built and tested in Ivren's own labs. A claim of a test
 * against real software says which software, and what has not been tried yet.
 */
export const featureGroups: FeatureGroup[] = [
  {
    key: "run",
    title: "It moves the messages.",
    summary:
      "Listeners, one pipeline, and delivery to every system that needs the message.",
    items: [
      {
        name: "24 transports",
        description:
          "MLLP, HTTP and HTTPS, file, SFTP, FTPS and FTP, SMTP, IMAP and POP3, SOAP with WS-Security, STOMP, AMQP 0-9-1 and 1.0, Kafka, IBM MQ, PostgreSQL, MySQL, SQL Server, Oracle over TCPS, TCP, serial and ASTM. Each one that talks to a server has met real server software on one machine, not yet a vendor's sandbox or a production system. Serial has been tested without hardware, and ASTM still needs a real analyzer.",
      },
      {
        name: "On disk before it's acknowledged",
        description:
          "A message is on disk before Ivren acknowledges it. Each destination has its own queue and retries with backoff. What can't be delivered goes to dead letters, where you can see it and send it again.",
      },
      {
        name: "Approved targets only",
        description:
          "Off the machine, Ivren delivers only to targets you approved and pinned: over TLS or SSH, or in the clear to a target declared plaintext. A production target needs a second person.",
      },
      {
        name: "Maps that report what they drop",
        description:
          "Ivren checks a declared field map before it runs and names the fields it would lose.",
      },
      {
        name: "An alert when a feed goes quiet",
        description:
          "Ivren learns how often each feed speaks, hour by hour, or you set the interval. When one stops, the alert goes to email, a webhook, Slack or PagerDuty, and so does the all-clear (built).",
      },
      {
        name: "Search and resend",
        description:
          "Find a message by time, outcome, control id or patient identifier, and send one copy again. Messages open masked. Seeing one in full, or exporting up to 200, takes a reason and a second person's approval, lasts 30 minutes and is watermarked (built).",
      },
      {
        name: "A full disk",
        description:
          "Below a reserve, 512 MB by default, Ivren refuses new messages so the senders hold them, raises an alert, keeps delivering, and starts again by itself when there is room. We filled the disk twelve times under load. Every acknowledged message was delivered.",
      },
      {
        name: "A failover pair",
        description:
          "Two engines share one state folder. When the active one stops, the standby takes over. A message in flight at that moment may arrive twice. We killed or suspended the active engine 40 times on one machine and lost nothing. It has not run across two servers yet.",
      },
      {
        name: "A service, not a window",
        description:
          "On Windows Server the engine is its own service. It restarts after a failure and keeps running with nobody signed in (built). The Linux package runs it under systemd, checked on Debian 13 and Rocky Linux 9 and 10, and is coming soon.",
      },
      {
        name: "Backup and restore",
        description:
          "One command copies the whole installation: queues, archive, routes, credentials, audit trail and licence. Another puts it back and delivers what was waiting. Neither needs a licence. In a sandbox test, all 200 queued messages were delivered after the restore.",
      },
    ],
  },
  {
    key: "prove",
    title: "It tests the change.",
    summary: "On recorded traffic, before the change reaches a live system.",
    items: [
      {
        name: "Compare",
        description:
          "ivren run compares two sets of output and says PASS or FAIL.",
      },
      {
        name: "Gate",
        description:
          "ivren gate decides whether a change may deploy: 0 PASS, 1 FAIL, 2 could not complete, 3 INDETERMINATE, 4 REFUSED. Missing evidence is never a PASS.",
      },
      {
        name: "Replay",
        description:
          "Send a recording to an approved test target. A target marked production is refused.",
      },
      {
        name: "Probe",
        description: "See what a connector would do, without it doing it.",
      },
      {
        name: "Route bundles",
        description:
          "Move routes from test to production as one signed file, with the maps, contracts and consent rules they use. It never carries a credential or a message. On production a second person approves it before it applies (built).",
      },
    ],
  },
  {
    key: "map",
    title: "It knows your interfaces.",
    summary: "All of them, on one screen, including the ones you inherited.",
    items: [
      {
        name: "The whole estate",
        description:
          "Every interface with its source, its destinations, its protocol and the fields that identify a patient. See which certificates are about to expire, which feeds run unencrypted, and which interfaces depend on each.",
      },
      {
        name: "What a change would break",
        description:
          "See what breaks downstream if a field changes, before you change it.",
      },
      {
        name: "The console",
        description:
          "It opens on your machine, at 127.0.0.1, and people see the screens their role allows. Sample data comes with it, so you can look around before you bring a file. It works from the keyboard.",
      },
      {
        name: "Eight roles",
        description:
          "Owner, admin, engineer, operator, auditor, revenue, safety and registrar, enforced on the server. Every sensitive view and change goes into a hash-chained audit trail.",
      },
    ],
  },
  {
    key: "migrate",
    title: "It takes over slowly.",
    summary: "One interface at a time, while the old engine keeps running.",
    items: [
      {
        name: "Import",
        description:
          "Ivren reads your current engine's export and drafts a route for each channel it can carry. For the rest it says why not. Passwords in the export are removed and listed so you can change them. One broken file doesn't stop the others.",
      },
      {
        name: "Shadow run",
        description:
          "Run a new route on the messages your old engine received. Ivren delivers nothing. It compares what it would have sent with what the old engine wrote, and signs a report naming each field that differs. Switch when the report reads zero.",
      },
    ],
  },
  {
    key: "connect",
    title: "It speaks the standards.",
    summary: "The formats and profiles a hospital gets asked for.",
    items: [
      {
        name: "Formats",
        description:
          "HL7 v2 with twelve versions of the dictionary built in, FHIR R4 and R5 in JSON and XML, C-CDA, DICOM, X12, NCPDP, ASTM, plain JSON and HL7 batch files, with LOINC, SNOMED CT, ICD-10 and RxNorm codes.",
      },
      {
        name: "FHIR",
        description:
          "A FHIR facade over the engine, and bulk export. US Core 6.1.0 for Patient and vital signs, not a full US Core server.",
      },
      {
        name: "Health information exchange",
        description:
          "IHE XDS.b, XCA, PIX, PDQ, MHD, PDQm and XUA, tested against NIST's XDS Toolkit, OpenEMPI and HAPI FHIR. XCPD as an initiating gateway is built.",
      },
      {
        name: "Payers",
        description:
          "X12 837, 835, 270, 271 and 278, with CAQH CORE envelopes. Da Vinci PAS prior authorization over FHIR, checked against the PAS 2.0.1 profiles (built, not yet run against a payer's live endpoint).",
      },
      {
        name: "Documents",
        description:
          "C-CDA documents written from ADT messages, and Direct secure messaging through your HISP with delivery tracked for each recipient (built).",
      },
      {
        name: "Lab and imaging",
        description:
          "ASTM analyzers over TCP or serial, both ways: results in, orders out (built, still needs a real analyzer). Imaging over C-STORE with TLS and STOW-RS, with prior studies fetched by C-MOVE or C-GET. Images are relayed, never kept as an archive.",
      },
      {
        name: "Your own systems",
        description:
          "Sign-in through your identity provider with OIDC, tested against Keycloak. OpenTelemetry, tested against a stock collector. Prometheus metrics, and consent-aware routing for India's ABDM (built). The audit trail to your SIEM over TLS (built, not yet run against a SIEM product). OpenHIM and DHIS2, tested live.",
      },
    ],
  },
  {
    key: "orion",
    title: "It answers questions.",
    summary:
      "Orion is Ivren's assistant. It comes with every paid plan, on a machine activated online. Ivren provides the model, so there is no key to bring.",
    items: [
      {
        name: "It shows its sources",
        description:
          "Every answer lists what Orion looked up, and each statement is checked against that before you see it. When it doesn't know, it says so.",
      },
      {
        name: "It knows this installation",
        description:
          "Ask whether the engine is running, what a queue is doing, or where a message went. You see only what your own role can open.",
      },
      {
        name: "It suggests, you decide",
        description:
          "Orion can suggest a route change, or starting or stopping the engine. A person decides. It changes nothing by itself.",
      },
      {
        name: "Messages stay out of it",
        description:
          "Each question is checked on your computer first, and a pasted HL7 message is refused. Conversations stay on that computer, sealed with the installation's key.",
      },
    ],
  },
  {
    key: "money",
    title: "It counts the charges.",
    summary: "For the people who find out at month end.",
    items: [
      {
        name: "Charge reconciliation",
        description:
          "Charges travel as messages, and a dropped one is never billed. Ivren counts both ends and lists what didn't arrive, by interface and by day.",
      },
      {
        name: "Claims checks",
        description:
          "Check X12 and NCPDP claims before you submit them, and fix the ones that would bounce.",
      },
    ],
  },
];
