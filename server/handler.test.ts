// @vitest-environment node
import { describe, expect, it } from "vitest";
import trpcFunction from "../api/trpc";

describe("the Vercel function", () => {
  // Checks: a query sent to /api/trpc over HTTP reaches the router.
  // Expected: 200 with the greeting.
  it("answers at /api/trpc", async () => {
    const input = encodeURIComponent(JSON.stringify({ name: "Ada" }));
    const res = await trpcFunction.fetch(
      new Request(`http://localhost/api/trpc/hello?input=${input}`),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ result: { data: { greeting: "Hello, Ada!" } } });
  });
});
