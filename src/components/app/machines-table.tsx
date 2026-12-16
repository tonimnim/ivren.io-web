"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatDateTime } from "@/lib/format";
import type { Machine } from "@/lib/machines";

type Reason = "removed" | "reported_lost";
type Pending = { kind: "remove" | "clear"; machine: Machine } | null;

function stateLabel(m: Machine) {
  if (m.state === "active") return { text: "Active", cls: "border-ok/25 bg-ok-soft text-ok" };
  if (m.state === "lapsed") return { text: "Lapsed", cls: "border-warn/30 bg-warn-soft text-warn" };
  if (m.revoked_reason === "reported_lost") {
    return m.cleared_at
      ? { text: "Lost, cleared", cls: "border-hairline bg-surface text-ink-secondary" }
      : { text: "Reported lost", cls: "border-flag/25 bg-flag-soft text-flag" };
  }
  return { text: "Removed", cls: "border-hairline bg-surface text-ink-secondary" };
}

// Whether a revoked machine has checked in since, and so was told.
function stateHint(m: Machine) {
  if (m.state === "active") return m.activated_at ? `Activated ${formatDate(m.activated_at)}` : null;
  if (m.state === "lapsed") return `Licence expired ${formatDate(m.expires_at)}`;
  const told =
    m.last_checked_in_at &&
    m.revoked_at &&
    Date.parse(m.last_checked_in_at) > Date.parse(m.revoked_at);
  return told ? "Told at its last check-in" : "Changes stop at its next check-in";
}

export function MachinesTable({
  machines,
  mayManage,
}: {
  machines: Machine[];
  mayManage: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState<Pending>(null);
  const [reason, setReason] = useState<Reason>("removed");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function open(kind: "remove" | "clear", machine: Machine) {
    setPending({ kind, machine });
    setReason("removed");
    setError(null);
  }

  async function confirm() {
    if (!pending) return;
    setBusy(true);
    setError(null);
    const id = encodeURIComponent(pending.machine.licence_id);
    const remove = pending.kind === "remove";
    try {
      const res = await fetch(
        `/api/licensing/machines/${id}/${remove ? "revoke" : "clear-lost"}`,
        remove
          ? {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ reason }),
            }
          : { method: "POST" },
      );
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(body.error ?? "That didn't go through. Refresh to see whether anything changed.");
        return;
      }
      toast.success(
        remove
          ? reason === "reported_lost"
            ? "Machine reported lost"
            : "Machine removed"
          : "Machine can activate again",
      );
      setPending(null);
      router.refresh();
    } catch {
      setError("We couldn't confirm the change. Refresh to see whether anything changed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Machine</TableHead>
            <TableHead>Version</TableHead>
            <TableHead>Last check-in</TableHead>
            <TableHead>Licence</TableHead>
            {mayManage && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {machines.map((m) => {
            const label = stateLabel(m);
            const hint = stateHint(m);
            const lost = m.state === "revoked" && m.revoked_reason === "reported_lost" && !m.cleared_at;
            return (
              <TableRow key={m.licence_id}>
                <TableCell className="min-w-[9rem] whitespace-normal">
                  <span className="font-mono text-[12px] break-all text-ink">
                    {m.licence_id}
                  </span>
                </TableCell>
                <TableCell className="font-tabular text-[13px] text-ink-secondary">
                  {m.app_version ?? "—"}
                </TableCell>
                <TableCell className="font-tabular text-[13px] text-ink-secondary">
                  {m.last_checked_in_at ? `${formatDateTime(m.last_checked_in_at)} UTC` : "Not yet"}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col items-start gap-0.5">
                    <Badge variant="outline" className={label.cls}>
                      {label.text}
                    </Badge>
                    {hint && <span className="text-[12px] text-ink-label">{hint}</span>}
                  </div>
                </TableCell>
                {mayManage && (
                  <TableCell className="text-right">
                    {m.state !== "revoked" ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-flag hover:bg-flag-soft hover:text-flag"
                        onClick={() => open("remove", m)}
                      >
                        Remove machine
                      </Button>
                    ) : lost ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-ink hover:bg-surface hover:text-ink"
                        onClick={() => open("clear", m)}
                      >
                        Let it activate again
                      </Button>
                    ) : null}
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <AlertDialog
        open={pending !== null}
        onOpenChange={(next) => {
          if (!next && !busy) setPending(null);
        }}
      >
        <AlertDialogContent className="border-hairline bg-paper shadow-md">
          {pending?.kind === "remove" ? (
            <>
              <AlertDialogHeader>
                <AlertDialogTitle className="text-[15px] font-medium text-ink">
                  Remove this machine?
                </AlertDialogTitle>
                <AlertDialogDescription asChild>
                  <ul className="list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-ink-secondary">
                    <li>It stops accepting changes at its next check-in: within a week, sooner if it checks in earlier.</li>
                    <li>Its routes keep delivering patient traffic.</li>
                    <li>It stops counting toward your plan&apos;s machines now.</li>
                    <li>Its Orion access stops now.</li>
                    <li>A machine with no internet connection never checks in, so it keeps working until its licence expires.</li>
                  </ul>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <RadioGroup
                value={reason}
                onValueChange={(v) => setReason(v as Reason)}
                className="gap-2"
                aria-label="Why"
              >
                <label className="flex cursor-pointer items-start gap-3 rounded-md border border-hairline px-3 py-2.5">
                  <RadioGroupItem value="removed" className="mt-0.5" />
                  <span className="text-[13px] leading-snug">
                    <span className="font-medium text-ink">Removed</span>
                    <span className="block text-ink-secondary">Retired or replaced. It can be activated again any time.</span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-md border border-hairline px-3 py-2.5">
                  <RadioGroupItem value="reported_lost" className="mt-0.5" />
                  <span className="text-[13px] leading-snug">
                    <span className="font-medium text-ink">Lost or stolen</span>
                    <span className="block text-ink-secondary">It can&apos;t activate again until an owner or admin lets it.</span>
                  </span>
                </label>
              </RadioGroup>
            </>
          ) : (
            <AlertDialogHeader>
              <AlertDialogTitle className="text-[15px] font-medium text-ink">
                Let this machine activate again?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-[13px] leading-relaxed text-ink-secondary">
                Its old licence stays revoked. Activating it issues a new licence,
                and it counts toward your plan&apos;s machines again.
              </AlertDialogDescription>
            </AlertDialogHeader>
          )}

          {error && (
            <p role="alert" className="text-[12.5px] leading-relaxed text-flag">
              {error}
            </p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={busy} className="shadow-none hover:bg-surface hover:text-ink">
              Cancel
            </AlertDialogCancel>
            {/* A plain button, so the dialog stays open to show a refusal. */}
            <Button
              variant={pending?.kind === "remove" ? "destructive" : "default"}
              disabled={busy}
              // The site has no dark theme; keep the light fill under a dark OS.
              className={pending?.kind === "remove" ? "dark:bg-destructive dark:hover:bg-destructive/90" : undefined}
              onClick={confirm}
            >
              {busy
                ? "Working…"
                : pending?.kind === "remove"
                  ? "Remove machine"
                  : "Let it activate again"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
