import { redirect } from "next/navigation";
import { Logo } from "@/components/logo";
import { RailLinks } from "@/components/app/rail-links";
import { TopBar } from "@/components/app/top-bar";
import { CommandPalette } from "@/components/app/command-palette";
import { Toaster } from "@/components/ui/sonner";
import { visibleBands } from "@/lib/dashboard-nav";
import { Notice } from "@/components/app/notice";
import { readMe } from "@/lib/me";

/**
 * The console shell: exactly one viewport tall, with the rail fixed and
 * only the content column scrolling. Geist throughout, matching the
 * installed console, so the hosted and local surfaces read as one product.
 */
export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const state = await readMe();
  if (state.kind === "signed-out") redirect("/login");
  if (state.kind === "unavailable") return <Unreachable />;
  const me = state.me;

  const bands = visibleBands(me.sections ?? [], me.role ?? null);

  return (
    <div className="app-surface flex h-svh overflow-hidden bg-surface">
      <aside className="hidden w-[236px] shrink-0 flex-col border-r border-hairline bg-paper md:flex">
        <div className="flex h-14 shrink-0 items-center border-b border-hairline px-4">
          <Logo size="rail" href="/dashboard" />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <RailLinks bands={bands} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar orgName={me.name} role={me.role ?? null} bands={bands} />
        <main id="main" className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-6xl p-4 sm:p-6">{children}</div>
        </main>
      </div>

      <CommandPalette bands={bands} />
      <Toaster position="bottom-right" />
    </div>
  );
}

/** The shell when ivren.io can't reach its control plane. Still signed in. */
function Unreachable() {
  return (
    <div className="app-surface flex h-svh flex-col overflow-hidden bg-surface">
      <div className="flex h-14 shrink-0 items-center border-b border-hairline bg-paper px-4">
        <Logo size="rail" href="/dashboard" />
      </div>
      <main id="main" className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-2xl p-4 sm:p-6">
          <Notice tone="warn" title="ivren.io can't reach its server right now">
            You are still signed in. This is ours to fix; refresh in a
            minute. Ivren on your machines keeps delivering messages: it
            doesn&apos;t need ivren.io to run.
          </Notice>
        </div>
      </main>
    </div>
  );
}
