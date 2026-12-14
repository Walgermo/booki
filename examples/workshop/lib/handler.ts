import { actorFor } from "./people";
import { workshop } from "./store";
import { apply, type Write } from "./workshop";

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

/**
 * The write API. Who is calling comes from the bearer token (`person:kari`, or
 * `agent:kari` for the agent working for Kari), never from the body.
 * Web-standard Request and Response, so a test can call it directly.
 */
export async function handleWorkshop(request: Request): Promise<Response> {
  if (request.method !== "POST") return json(405, { ok: false, message: "Use POST." });
  const actor = actorFor(request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? null);
  const lang = request.headers.get("accept-language")?.startsWith("nb") ? "nb" : "en";
  let write: unknown;
  try {
    write = await request.json();
  } catch {
    write = null;
  }
  if (!write || typeof write !== "object") return json(400, { ok: false, message: "The body is not a JSON object." });
  const answer = apply(workshop(), actor, write as Write, lang);
  return json(answer.ok ? 200 : answer.status, answer);
}
