import Link from "next/link";
import { company } from "@/lib/company";

const LINKS = [
  { label: "Security", href: "/security" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Changelog", href: "/changelog" },
];

export function DocsFooter() {
  return (
    <footer className="border-t border-hairline-soft">
      <div className="mx-auto flex w-full max-w-[1312px] flex-col gap-3 px-6 py-5 text-[13px] text-ink-label md:flex-row md:items-center md:justify-between lg:px-5">
        <p>
          © 2026 {company.legalName}. Ivren is not a medical device and is not
          intended for clinical decision-making.
        </p>
        <nav aria-label="Site" className="flex gap-5">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
