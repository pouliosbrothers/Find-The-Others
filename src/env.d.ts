// Cloudflare bindings used by the /api routes (December 9, 2026).
declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    BETTER_AUTH_SECRET: string;
    RESEND_API_KEY?: string;
  }
}
