// Sign-in with an emailed 6-digit code, via Better Auth (December 9, 2026).
// Runs only inside the /api routes on Cloudflare. No passwords are stored.
import { betterAuth } from 'better-auth';
import { emailOTP } from 'better-auth/plugins';
import { env } from 'cloudflare:workers';

// A cookie the page's script can read, so visitors who have never signed in make no /api requests.
// It holds no personal data: just "1". The real login cookie can't be read by scripts.
export const HINT_COOKIE = 'fto_signed_in';
export const SESSION_DAYS = 30;
export const hintCookie = (on: boolean) =>
  `${HINT_COOKIE}=${on ? '1' : ''}; Path=/; Max-Age=${on ? SESSION_DAYS * 86400 : 0}; SameSite=Lax; Secure`;

async function sendCode(email: string, code: string) {
  if (!env.RESEND_API_KEY) {
    // Local development: no email account yet, so the code prints in the terminal.
    if (import.meta.env.DEV) return console.log(`[fto] Sign-in code for ${email}: ${code}`);
    throw new Error('RESEND_API_KEY is not set');
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Find the Others <login@fto.earth>',
      to: email,
      subject: `Your Find the Others code: ${code}`,
      text: `Your sign-in code is ${code}.\n\nIt works for 10 minutes. If you didn't ask for it, you can ignore this email.\n\nFind the Others\nhttps://fto.earth`,
    }),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}`);
}

export function getAuth() {
  return betterAuth({
    database: env.DB,
    secret: env.BETTER_AUTH_SECRET,
    basePath: '/api/auth',
    // The addresses the site answers on; anything else is refused.
    baseURL: {
      allowedHosts: ['fto.earth', 'www.fto.earth', '*.workers.dev', 'localhost:4321'],
      fallback: 'https://fto.earth',
    },
    session: { expiresIn: SESSION_DAYS * 86400, updateAge: 86400 },
    // Limits on every auth request, kept in the database so they hold across Cloudflare's servers.
    rateLimit: { enabled: true, storage: 'database', window: 60, max: 20 },
    // Cloudflare passes the visitor's IP in this header; rate limits key on it.
    advanced: { ipAddress: { ipAddressHeaders: ['cf-connecting-ip'] } },
    plugins: [
      emailOTP({
        otpLength: 6,
        expiresIn: 600,
        allowedAttempts: 5,
        storeOTP: 'hashed',
        sendVerificationOTP: ({ email, otp }) => sendCode(email, otp),
      }),
    ],
  });
}

// The signed-in user for a request, or null.
export async function currentUser(request: Request) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  return session?.user ?? null;
}
