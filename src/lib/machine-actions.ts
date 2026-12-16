import { NextResponse } from "next/server";
import { authHeader, CONTROL_PLANE_URL } from "@/lib/control-plane";
import { getSession } from "@/lib/session";
import { isSameOrigin } from "@/lib/same-origin";

/**
 * Remove a machine, or let one reported lost activate again, on the control
 * plane. Who may do it is the control plane's rule; this checks the request
 * came from our own page and turns each refusal into a sentence.
 */
export type MachineAction = "revoke" | "clear-lost";

const LICENCE_ID = /^[A-Za-z0-9_-]{1,64}$/;

const NO_STORE = { "Cache-Control": "no-store" };

function refusal(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: NO_STORE });
}

/** "in 3 minutes" from a Retry-After in seconds; a vaguer phrase without one. */
export function retryPhrase(retryAfter: string | null): string {
  const seconds = Number(retryAfter);
  if (!Number.isFinite(seconds) || seconds <= 0) return "in a few minutes";
  if (seconds < 90) return "in a minute";
  const minutes = Math.ceil(seconds / 60);
  if (minutes < 90) return `in ${minutes} minutes`;
  return `in ${Math.ceil(minutes / 60)} hours`;
}

function messageFor(action: MachineAction, status: number, retryAfter: string | null, error: unknown): string {
  const verb = action === "revoke" ? "remove machines" : "let a machine activate again";
  switch (status) {
    case 401:
      return `Your session has ended. Sign in again to ${verb}.`;
    case 403:
      return action === "revoke"
        ? "Removing machines belongs to owners and admins."
        : "Letting a lost machine activate again belongs to owners and admins.";
    case 404:
      return "This machine's licence changed or is already gone. Refresh to see the current list.";
    case 409:
      return error === "not_reported_lost"
        ? "This machine wasn't reported lost, so it can already activate."
        : "That change isn't allowed right now. Refresh and try again.";
    case 429:
      return `Too many changes at once. Try again ${retryPhrase(retryAfter)}.`;
    case 503:
      return "Licensing is unavailable on our side right now. Nothing changed.";
    default:
      return "That didn't go through. Refresh to see whether anything changed.";
  }
}

export async function forwardMachineAction(
  request: Request,
  licenceId: string,
  action: MachineAction,
  body?: unknown,
) {
  if (!isSameOrigin(request)) {
    return refusal("That request didn't come from ivren.io.", 403);
  }
  const token = await getSession();
  if (!token) return refusal(messageFor(action, 401, null, null), 401);
  if (!LICENCE_ID.test(licenceId)) return refusal(messageFor(action, 404, null, null), 404);

  let res: Response;
  try {
    res = await fetch(
      `${CONTROL_PLANE_URL}/licensing/licences/${encodeURIComponent(licenceId)}/${action}`,
      {
        method: "POST",
        headers: { ...authHeader(token), "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
        cache: "no-store",
      },
    );
  } catch {
    return refusal("We couldn't confirm the change. Refresh to see whether anything changed.", 502);
  }

  const payload = (await res.json().catch(() => null)) as Record<string, unknown> | null;
  if (res.ok && payload && typeof payload.license_id === "string") {
    return NextResponse.json(
      { reason: payload.reason ?? null, cleared_at: payload.cleared_at ?? null },
      { headers: NO_STORE },
    );
  }
  const detail = payload?.detail as Record<string, unknown> | undefined;
  const message = messageFor(action, res.status, res.headers.get("retry-after"), detail?.error);
  const response = refusal(message, res.ok ? 502 : res.status);
  const retryAfter = res.headers.get("retry-after");
  if (res.status === 429 && retryAfter) response.headers.set("Retry-After", retryAfter);
  return response;
}
