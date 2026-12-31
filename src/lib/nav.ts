export type NavLink = {
  label: string;
  href: string;
};

export const mainNav: NavLink[] = [
  { label: "Product", href: "/product" },
  { label: "Download", href: "/download" },
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
  { label: "Company", href: "/company" },
];

/** Header nav, on desktop and in the mobile sheet. */
export const headerNav: NavLink[] = [
  { label: "Product", href: "/product" },
  { label: "Download", href: "/download" },
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
  { label: "Company", href: "/company" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Product", href: "/product" },
      { label: "Download", href: "/download" },
      { label: "Pricing", href: "/pricing" },
      { label: "Security", href: "/security" },
      { label: "Changelog", href: "/changelog" },
      { label: "Sign in", href: "/login" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "Glossary", href: "/glossary" },
      { label: "Licensing and billing", href: "/licensing" },
      { label: "Brand and press", href: "/brand" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Company", href: "/company" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Security.txt", href: "/.well-known/security.txt" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
      { label: "EULA", href: "/eula" },
      { label: "Refund policy", href: "/refund" },
    ],
  },
];

export type DocsPage = { title: string; href: string; description: string };

/** The docs sidebar, the docs index and the previous/next order. */
export const docsGroups: { title: string; pages: DocsPage[] }[] = [
  {
    title: "Getting started",
    pages: [
      {
        title: "Quick start",
        href: "/docs/quick-start",
        description: "Install it, create the administrator, and open it.",
      },
      {
        title: "Install on a Linux server",
        href: "/docs/linux-server",
        description: "The .deb and .rpm, as a systemd service.",
      },
      {
        title: "Your first route",
        href: "/docs/your-first-route",
        description: "From no routes to a test message delivered, on one machine.",
      },
      {
        title: "Importing your estate",
        href: "/docs/importing-your-estate",
        description: "Export from your current engine and load it into Ivren.",
      },
      {
        title: "Moving from another engine",
        href: "/docs/moving-from-another-engine",
        description: "What carries over, and how to move one interface at a time.",
      },
      {
        title: "FAQ",
        href: "/docs/faq",
        description: "Short answers to common questions.",
      },
    ],
  },
  {
    title: "Connect systems",
    pages: [
      {
        title: "Connecting a system",
        href: "/docs/connecting-a-system",
        description: "The order of work, and what to ask the other team for.",
      },
      {
        title: "Approved targets",
        href: "/docs/approved-targets",
        description: "Naming and pinning each machine Ivren may deliver to.",
      },
      {
        title: "Credentials",
        href: "/docs/credentials",
        description: "How routes sign in to other systems, and how to rotate a key.",
      },
      {
        title: "Transports",
        href: "/docs/transports",
        description: "Every way a route can receive and send.",
      },
      {
        title: "Transport settings",
        href: "/docs/transport-settings",
        description: "A working example of each transport's settings.",
      },
      {
        title: "Message formats",
        href: "/docs/message-formats",
        description: "HL7, FHIR, X12, CDA and the rest, and what a route can do with each.",
      },
      {
        title: "MLLP and acknowledgements",
        href: "/docs/mllp-and-acknowledgements",
        description: "What AA, AE and AR mean, in both directions.",
      },
      {
        title: "TLS and certificates",
        href: "/docs/tls-and-certificates",
        description: "How connections are secured, and expiry warnings.",
      },
      {
        title: "Databases and brokers",
        href: "/docs/databases-and-brokers",
        description: "SQL databases, Kafka, RabbitMQ, JMS brokers and IBM MQ.",
      },
      {
        title: "Laboratory instruments",
        href: "/docs/laboratory-instruments",
        description: "Results and orders over ASTM and serial.",
      },
      {
        title: "FHIR",
        href: "/docs/fhir",
        description: "Sending to a FHIR server, looking things up, and receiving FHIR.",
      },
      {
        title: "The FHIR facade",
        href: "/docs/fhir-facade",
        description: "A small FHIR API to build an app against, and how to reach it.",
      },
    ],
  },
  {
    title: "Build routes",
    pages: [
      {
        title: "Routes",
        href: "/docs/routes",
        description: "Filters, transforms, duplicates, and holding a route.",
      },
      {
        title: "Route file",
        href: "/docs/route-file",
        description: "The fields of the route document, with an example.",
      },
      {
        title: "Maps and code tables",
        href: "/docs/maps",
        description: "Turning a message into another type, release or FHIR resource.",
      },
      {
        title: "Programs",
        href: "/docs/programs",
        description: "A WebAssembly module, for what a map cannot do.",
      },
      {
        title: "Data contracts",
        href: "/docs/data-contracts",
        description: "Rules every message on a route must meet.",
      },
      {
        title: "Testing with synthetic data",
        href: "/docs/testing-with-synthetic-data",
        description: "Test patients who agree with each other and name nobody real.",
      },
    ],
  },
  {
    title: "Change safely",
    pages: [
      {
        title: "Planning a change",
        href: "/docs/planning-a-change",
        description: "See what a change would do, on recorded traffic.",
      },
      {
        title: "Shadow runs and cutover",
        href: "/docs/shadow-and-cutover",
        description: "Run a new route beside production before it takes over.",
      },
      {
        title: "Delivering to production",
        href: "/docs/production-delivery",
        description: "The two-person approval a production system needs.",
      },
      {
        title: "Moving routes to production",
        href: "/docs/moving-routes",
        description: "One signed bundle, from the test installation to production.",
      },
      {
        title: "Runs and gates",
        href: "/docs/runs-and-gates",
        description: "PASS or FAIL in a build pipeline, against your own policy.",
      },
      {
        title: "History and drift",
        href: "/docs/history-and-drift",
        description: "What changed, and whether what runs is what was approved.",
      },
    ],
  },
  {
    title: "Operate",
    pages: [
      {
        title: "The console",
        href: "/docs/console",
        description: "The screens, and what a finding means.",
      },
      {
        title: "The engine",
        href: "/docs/engine",
        description: "Starting it, running it as a service, and why it refuses to start.",
      },
      {
        title: "Messages",
        href: "/docs/messages",
        description: "Finding a message, opening it masked, and resending it.",
      },
      {
        title: "Queues and dead letters",
        href: "/docs/queues-and-dead-letters",
        description: "Retries, parked messages, and putting them back.",
      },
      {
        title: "Alerts",
        href: "/docs/alerts",
        description: "What raises one, and where it goes.",
      },
      {
        title: "When a feed stops",
        href: "/docs/when-a-feed-stops",
        description: "Finding which side stopped, and whether anything was lost.",
      },
      {
        title: "Planned downtime",
        href: "/docs/planned-downtime",
        description: "Holding a destination while its system is under maintenance.",
      },
      {
        title: "Monitoring",
        href: "/docs/monitoring",
        description: "Prometheus metrics and OpenTelemetry.",
      },
      {
        title: "Backup and restore",
        href: "/docs/backup-and-restore",
        description: "One encrypted file, and how to put it back.",
      },
      {
        title: "Failover pair",
        href: "/docs/failover-pair",
        description: "Two engines on one state folder, and the limits today.",
      },
      {
        title: "Orion",
        href: "/docs/orion",
        description: "Ivren's assistant: what it can see, and what it cannot do.",
      },
    ],
  },
  {
    title: "Healthcare workflows",
    pages: [
      {
        title: "Claims and charges",
        href: "/docs/claims-and-charges",
        description: "Checking claims, following their answers, finding missing charges.",
      },
      {
        title: "Real-time claims",
        href: "/docs/real-time-claims",
        description: "Eligibility, claim status and prior authorization.",
      },
      {
        title: "Documents",
        href: "/docs/documents",
        description: "Showing that a discharge summary arrived.",
      },
      {
        title: "Health information exchange",
        href: "/docs/health-information-exchange",
        description: "XDS, MHD, Direct messaging, OpenHIM and DHIS2.",
      },
      {
        title: "Immunization registries",
        href: "/docs/immunization-registries",
        description: "Reporting to a state registry.",
      },
      {
        title: "Imaging",
        href: "/docs/imaging",
        description: "Following a study from order to safekeeping.",
      },
      {
        title: "Consent and patient identity",
        href: "/docs/consent-and-identity",
        description: "Applying patients' directives, and finding identity conflicts.",
      },
      {
        title: "AI services",
        href: "/docs/ai-services",
        description: "Sending de-identified messages to a vendor's model.",
      },
      {
        title: "Understanding your estate",
        href: "/docs/estate-tools",
        description: "Specifications, several hospitals and code releases.",
      },
      {
        title: "Network captures",
        href: "/docs/network-captures",
        description: "What the network really carried, beside what is configured.",
      },
    ],
  },
  {
    title: "Administer and secure",
    pages: [
      {
        title: "Accounts and sign-in",
        href: "/docs/accounts-and-sign-in",
        description: "Colleagues, roles, single sign-on and recovery.",
      },
      {
        title: "Audit and receipts",
        href: "/docs/audit-and-receipts",
        description: "Who did what, what was delivered, and how to verify both.",
      },
      {
        title: "Safety files",
        href: "/docs/safety-files",
        description: "Hazard logs and safety checklists, drafted from your records.",
      },
      {
        title: "Retention",
        href: "/docs/retention",
        description: "How long each kind of record may be kept.",
      },
      {
        title: "Licensing and activation",
        href: "/docs/licensing-activation",
        description: "Activating online and offline, and what a lapse does.",
      },
      {
        title: "Security architecture",
        href: "/docs/security-architecture",
        description: "What stays, what crosses, and how it is enforced.",
      },
    ],
  },
  {
    title: "Reference",
    pages: [
      {
        title: "CLI reference",
        href: "/docs/cli-reference",
        description: "The commands, what uses the network, and the exit codes.",
      },
      {
        title: "Limits and defaults",
        href: "/docs/limits",
        description: "The numbers people ask for, in one place.",
      },
    ],
  },
];

export const docsNav: DocsPage[] = docsGroups.flatMap((g) => g.pages);
