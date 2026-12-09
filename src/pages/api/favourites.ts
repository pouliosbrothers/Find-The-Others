// A visitor's saved items (December 9, 2026).
// GET lists their item IDs; POST saves one; DELETE removes one. Body: { "key": "innovators/eqt" }.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { accountsEnabled, isFavKey } from '../../lib/accounts';
import { currentUser, hintCookie } from '../../lib/auth';

export const prerender = false;

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers } });

// Signed out (or the session ran out): also clear the hint, so the page stops asking.
const signedOut = () => json({ error: 'signed-out' }, 401, { 'Set-Cookie': hintCookie(false) });

export const GET: APIRoute = async ({ request }) => {
  if (!accountsEnabled) return new Response(null, { status: 404 });
  const user = await currentUser(request);
  if (!user) return signedOut();
  const { results } = await env.DB.prepare('select "itemKey" from "favourite" where "userId" = ? order by "createdAt" desc')
    .bind(user.id)
    .all<{ itemKey: string }>();
  return json({ email: user.email, keys: results.map((r) => r.itemKey) });
};

async function change(request: Request, save: boolean) {
  if (!accountsEnabled) return new Response(null, { status: 404 });
  const user = await currentUser(request);
  if (!user) return signedOut();
  const { key } = (await request.json().catch(() => ({}))) as { key?: unknown };
  if (!isFavKey(key)) return json({ error: 'bad-key' }, 400);
  const sql = save
    ? 'insert or ignore into "favourite" ("userId", "itemKey") values (?, ?)'
    : 'delete from "favourite" where "userId" = ? and "itemKey" = ?';
  await env.DB.prepare(sql).bind(user.id, key).run();
  return json({ ok: true });
}

export const POST: APIRoute = ({ request }) => change(request, true);
export const DELETE: APIRoute = ({ request }) => change(request, false);
