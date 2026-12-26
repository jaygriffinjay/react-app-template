import { handleTrpc } from "../server/handler.js";

/** The API on Vercel, as a function. vercel.json sends everything under /api/trpc/ here. */
export default { fetch: handleTrpc };
