import "server-only";
import { headers } from "next/headers";

/**
 * The developer credit (link to Quiztr) is only shown on the Huma-Num
 * instance, and in local dev (`next dev`) so it can be worked on. Celluloid is
 * self-hostable, so other instances and staging never show it. Decided on the
 * server so the link is part of the rendered HTML and never causes a
 * hydration mismatch.
 */
const DEVELOPER_CREDIT_HOST = "celluloid.huma-num.fr";

export async function shouldShowDeveloperCredit() {
  if (process.env.NODE_ENV === "development") {
    return true;
  }
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  // x-forwarded-host may list several hosts; the first is the client-facing one
  const hostname = host.split(",")[0].trim().split(":")[0].toLowerCase();
  return hostname === DEVELOPER_CREDIT_HOST;
}
