import { z } from "zod";
import { authHeader, CONTROL_PLANE_URL } from "@/lib/control-plane";

/**
 * The organisation's machines, read for the Machines page. Server-only: it
 * carries the session token.
 *
 * "missing" is a control plane that does not serve the list yet (404), which
 * is not the same sentence as licensing being down.
 */
const MachineSchema = z.object({
  licence_id: z.string(),
  state: z.enum(["active", "lapsed", "revoked"]),
  revoked_reason: z.enum(["removed", "reported_lost"]).nullable(),
  activated_at: z.string().nullable(),
  expires_at: z.string().nullable(),
  last_checked_in_at: z.string().nullable(),
  app_version: z.string().nullable(),
  revoked_at: z.string().nullable(),
  cleared_at: z.string().nullable(),
});

const ListSchema = z.object({
  machines: z.array(MachineSchema),
  revocations_truncated: z.boolean(),
});

export type Machine = z.infer<typeof MachineSchema>;

export type MachinesState =
  | { kind: "unavailable" }
  | { kind: "missing" }
  | { kind: "refused" }
  | { kind: "list"; machines: Machine[]; truncated: boolean };

export async function readMachines(token: string): Promise<MachinesState> {
  try {
    // Plain fetch: the generated client predates this endpoint.
    const res = await fetch(`${CONTROL_PLANE_URL}/licensing/machines`, {
      headers: authHeader(token),
      cache: "no-store",
    });
    if (res.status === 404) return { kind: "missing" };
    if (res.status === 401 || res.status === 403) return { kind: "refused" };
    if (!res.ok) return { kind: "unavailable" };
    const parsed = ListSchema.safeParse(await res.json());
    if (!parsed.success) return { kind: "unavailable" };
    return {
      kind: "list",
      machines: parsed.data.machines,
      truncated: parsed.data.revocations_truncated,
    };
  } catch {
    return { kind: "unavailable" };
  }
}
