import { cache } from "react";
import { redirect } from "next/navigation";
import { authHeader, controlPlane } from "@/lib/control-plane";
import { getSession } from "@/lib/session";

/**
 * The signed-in org and what this credential may see. Cached per request so
 * the layout and the page share one call rather than two.
 *
 * Signed out means no session or a real 401. A network error or a 5xx is
 * "unavailable": the session may be fine, so nobody is sent to /login.
 */
export const readMe = cache(async () => {
  const token = await getSession();
  if (!token) return { kind: "signed-out" } as const;
  try {
    const { data, response } = await controlPlane.GET("/auth/me", {
      headers: authHeader(token),
    });
    if (data) return { kind: "ok", me: data } as const;
    if (response.status === 401) return { kind: "signed-out" } as const;
    return { kind: "unavailable" } as const;
  } catch {
    return { kind: "unavailable" } as const;
  }
});

/** For a page: /login when signed out, null while unavailable (the layout says so). */
export async function getMe() {
  const state = await readMe();
  if (state.kind === "signed-out") redirect("/login");
  return state.kind === "ok" ? state.me : null;
}
