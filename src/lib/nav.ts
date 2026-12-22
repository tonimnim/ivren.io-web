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

export const docsNav: { title: string; href: string }[] = [
  { title: "Quick start", href: "/docs/quick-start" },
  { title: "Importing your estate", href: "/docs/importing-your-estate" },
  { title: "The console", href: "/docs/console" },
  { title: "CLI reference", href: "/docs/cli-reference" },
  { title: "Licensing and activation", href: "/docs/licensing-activation" },
  { title: "Security architecture", href: "/docs/security-architecture" },
  { title: "FAQ", href: "/docs/faq" },
];
