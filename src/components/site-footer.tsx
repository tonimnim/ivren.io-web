import Link from "next/link";
import { Logo } from "@/components/logo";
import { footerColumns } from "@/lib/nav";
import { company } from "@/lib/company";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline-soft">
      <div className="mx-auto w-full max-w-[1360px] px-5 py-14 sm:px-8 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="text-sm leading-relaxed text-ink-secondary">
            <Logo />
            <p className="mt-5">The interface engine for hospitals.</p>
            <p>A product of {company.parent}, {company.location}.</p>
            <p className="mt-4">
              <a href={`mailto:${company.email}`} className="hover:text-ink">
                {company.email}
              </a>
              <br />
              <a href={company.phoneHref} className="hover:text-ink">
                {company.phone}
              </a>
            </p>
            <SocialLinks className="mt-4 -ml-2.5" />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold text-ink">{col.title}</p>
                <ul className="mt-3 space-y-2">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink-secondary transition-colors duration-150 hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 space-y-2 text-xs leading-relaxed text-ink-label">
          <p>
            Ivren is not a medical device and is not intended for clinical
            decision-making.
          </p>
          <p>
            All product names and trademarks referenced anywhere on this site
            are the property of their respective owners. Ivren is independent
            and is not affiliated with or endorsed by any of them.
          </p>
          <p>© 2026 {company.legalName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
