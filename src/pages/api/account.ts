// Delete my account: removes the email, every saved item, and every login session (December 9, 2026).
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { accountsEnabled } from '../../lib/accounts';
import { currentUser, hintCookie } from '../../lib/auth';

export const prerender = false;

export const DELETE: APIRoute = async ({ request }) => {
  if (!accountsEnabled) return new Response(null, { status: 404 });
  const user = await currentUser(request);
  if (!user) return new Response(null, { status: 401, headers: { 'Set-Cookie': hintCookie(false) } });
  await env.DB.batch([
    env.DB.prepare('delete from "favourite" where "userId" = ?').bind(user.id),
    env.DB.prepare('delete from "session" where "userId" = ?').bind(user.id),
    env.DB.prepare('delete from "account" where "userId" = ?').bind(user.id),
    env.DB.prepare('delete from "verification" where "identifier" like ?').bind(`%${user.email}%`),
    env.DB.prepare('delete from "user" where "id" = ?').bind(user.id),
  ]);
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  headers.append('Set-Cookie', hintCookie(false));
  // Clear Better Auth's login cookies too (both the local and the secure-prefixed names).
  for (const name of ['better-auth.session_token', '__Secure-better-auth.session_token', 'better-auth.session_data', '__Secure-better-auth.session_data'])
    headers.append('Set-Cookie', `${name}=; Path=/; Max-Age=0; SameSite=Lax; Secure; HttpOnly`);
  return new Response(null, { status: 204, headers });
};
