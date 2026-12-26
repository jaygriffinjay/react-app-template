import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./router.js";

/** Answers a tRPC request. The local Bun server and the Vercel function both use it, so the API is
 * at /api/trpc in dev and in production. */
export function handleTrpc(req: Request) {
  return fetchRequestHandler({ endpoint: "/api/trpc", req, router: appRouter });
}
