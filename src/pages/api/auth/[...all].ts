// Better Auth's sign-in, sign-out, and session routes (December 9, 2026).
import type { APIRoute } from 'astro';
import { accountsEnabled } from '../../../lib/accounts';
import { getAuth, hintCookie } from '../../../lib/auth';

export const prerender = false;

export const ALL: APIRoute = async ({ request }) => {
  if (!accountsEnabled) return new Response(null, { status: 404 });
  const res = await getAuth().handler(request);
  // Keep the readable "signed in" hint in step with the real login cookie.
  const path = new URL(request.url).pathname;
  if (res.ok && (path.endsWith('/sign-in/email-otp') || path.endsWith('/sign-out'))) {
    const out = new Response(res.body, res);
    out.headers.append('Set-Cookie', hintCookie(path.endsWith('/sign-in/email-otp')));
    return out;
  }
  return res;
};
