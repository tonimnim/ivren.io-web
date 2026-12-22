import { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { company } from "@/lib/company";

/** Auth frame. Someone here is signing in, so the page is the form. */
export function AuthShell({
  title,
  intro,
  children,
  footer,
}: {
  title: string;
  intro: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col px-5 py-6 sm:px-8 lg:px-16">
      <Logo />

      <main className="flex flex-1 items-center py-12">
        <div className="mx-auto w-full max-w-[24rem]">
          <h1 className="display-md">{title}</h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {intro}
          </p>

          <div className="mt-8">{children}</div>

          <p className="mt-7 text-sm text-ink-secondary">{footer}</p>
        </div>
      </main>

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-label">
        <span>© 2026 {company.legalName}</span>
        <Link href="/privacy" className="transition-colors hover:text-ink">
          Privacy
        </Link>
        <Link href="/terms" className="transition-colors hover:text-ink">
          Terms
        </Link>
      </footer>
    </div>
  );
}
