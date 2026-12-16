import { z } from "zod";
import { NextResponse } from "next/server";
import { forwardMachineAction } from "@/lib/machine-actions";

// Remove one machine: "removed", or "reported_lost" for lost or stolen.
const BodySchema = z.object({ reason: z.enum(["removed", "reported_lost"]) });

export async function POST(
  request: Request,
  { params }: { params: Promise<{ licenceId: string }> },
) {
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Choose removed or reported lost." }, { status: 400 });
  }
  const { licenceId } = await params;
  return forwardMachineAction(request, licenceId, "revoke", { reason: parsed.data.reason });
}
