import { SERVER_PORT } from "./config";
import { handleTrpc } from "./handler";

// Local development only. On Vercel, api/trpc.ts serves the same router.
const server = Bun.serve({ port: SERVER_PORT, fetch: handleTrpc });

console.log(`tRPC server on ${server.url}`);
