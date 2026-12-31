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
        title: "Importing your estate",
        href: "/docs/importing-your-estate",
        description: "Export from your current engine and load it into Ivren.",
      },
      {
        title: "FAQ",
        href: "/docs/faq",
        description: "Short answers to common questions.",
      },
    ],
  },
  {
    title: "Using Ivren",
    pages: [
      {
        title: "The console",
        href: "/docs/console",
        description: "The screens, and what a finding means.",
      },
      {
        title: "CLI reference",
        href: "/docs/cli-reference",
        description: "The commands, what uses the network, and the exit codes.",
      },
    ],
  },
  {
    title: "Licensing and security",
    pages: [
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
];

export const docsNav: DocsPage[] = docsGroups.flatMap((g) => g.pages);
