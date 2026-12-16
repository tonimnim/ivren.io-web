import { forwardMachineAction } from "@/lib/machine-actions";

// Let a machine reported lost activate again; its old licence stays revoked.
export async function POST(
  request: Request,
  { params }: { params: Promise<{ licenceId: string }> },
) {
  const { licenceId } = await params;
  return forwardMachineAction(request, licenceId, "clear-lost");
}
