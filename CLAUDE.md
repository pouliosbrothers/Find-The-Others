# CLAUDE.md

*Persistent context for Claude Code. Read at the start of every coding session. Keep it tight. Update when decisions change.*

Last updated: October 21, 2026 (new mission and goals; ten content collections; content model now defined in `TAXONOMY.md`; Costi and Leo profile pages replace family bios; hosting Vercel → Cloudflare; animation Framer Motion → View Transitions + CSS + Motion; brand colours, fonts, logo and homepage layout approved; project scaffolded on Astro 7 + Tailwind v4, file map updated to match). October 28, 2026: supporting colour shades added; `imageAlt` field added. December 6, 2026: Leo removed from the site; Library gains a `newsletter` format and optional `duration`. Site renamed **Find the Others** (logo "Find / the Others." and badge "FTO."); domain stays pouliosbrothers.com until a new one is bought. Later December 6, 2026: the site moves to **fto.earth** (owned, registered at GoDaddy); pouliosbrothers.com will redirect there once fto.earth is live; email stays info@pouliosbrothers.com for now. December 7, 2026: header menu becomes three drop-downs (Learn, Find the Others, Get involved); hero second button becomes "Join our community". December 9, 2026: **accounts and favourites** approved (first server code, database, and login; see "Accounts and favourites" below), built but switched off on the live site until the family agrees an age rule and the privacy wording.

---

## Who we are

We're the Poulios family, building **Find the Others** (at fto.earth; formerly pouliosbrothers.com) — a destination for young people starting their environmental journey, and a showcase for Costi's own work.

- **Costi** — 15, brother. Some Python; usually drives coding sessions.
- **Leo** — 11, brother. Learning as we go; writes content.
- **Spyros** — dad. Ops, Stripe, logistics.
- **Sara** — mom. Content and editorial.

We are not professional developers. We work in short weekend sessions. **You (Claude Code) do the heavy lifting; we decide what to build and review your changes.**

---

## The mission

Rebuild pouliosbrothers.com as **Find the Others**: a vibrant place where young people start and develop their environmental journey. They can:

- **Learn** the basics of key climate and environmental topics and sectors.
- **Get involved** in real projects, internships, and programmes around the world.
- **Read** seminal research (Library) and the latest news and developments (Feed).
- **Give** to projects, charities, and causes.
- **Discover innovation** — the startups, investors, and people driving each sector.
- **Follow our story** — Costi's blogs, adventures, and projects.
- **Post their project** — young people and organisations share projects and opportunities (approved by us).

It must still read as genuinely impressive to adult strangers (admissions officers, press, mentors, funders), and become a real destination for young people entering the climate field and for climate organisations promoting their work and looking for young talent.

Goals: credibility, attracting traffic, cool youthful design, growth in followers, donations, partnerships, and press. This is the big picture — we build it gradually and are not chasing traffic or live listings in the early phases.

Full context lives in `PROJECT_PLAN.md` (at repo root; mirrored in Notion). If something in this file conflicts with the plan, the plan wins — flag the conflict so we can update this file.

---

## Current phase

**Phase 1 — Minimum viable site.** Goal: clean, readable site live at `fto.earth` with our real content: Library, Feed, and Learn first; then Costi's profile, our projects, journal, a small Library and Feed, and a few off-the-shelf Learn explainers. Plain is fine. Ugly-but-honest beats unlaunched-and-pretty.

Phases at a glance (details in `PROJECT_PLAN.md` section 7):
- **Phase 1:** profiles, projects, journal, library, feed, explainers
- **Phase 2:** brand and design polish
- **Phase 3:** innovators, causes, Notion curation inbox
- **Phase 4:** opportunities (Get involved), Post your project + submission form

All ten collections are defined in the schema from Phase 1, even if their pages come later.

When a task sounds out of Phase 1 scope (fancy animation, WebGL, filterable library, live data dashboards, submission forms), **default to the minimum viable version and flag it for the Revisit Later log** (section 10 of `PROJECT_PLAN.md`).

---

## Tech stack (decisions already made)

- **Framework:** Astro
- **Styling:** Tailwind CSS
- **Content:** Markdown (MDX only when a page needs embedded components)
- **Content structure:** Astro content collections with Zod schemas
- **Language:** TypeScript where Astro supports it; plain JS is fine for tiny components
- **Hosting:** Cloudflare Workers & Pages (free tier; static build, deploys from GitHub). Since December 9, 2026 the `@astrojs/cloudflare` adapter is on: every page is still prebuilt, and only `src/pages/api/*` runs as code (`prerender = false`). Settings in `wrangler.jsonc`. Cloudflare's build must run **Build command** `npm run build`, then **Deploy command** `npx wrangler deploy` (set in the Worker's Settings → Build). Domains (fto.earth, pouliosbrothers.com) stay registered at GoDaddy, DNS managed by Cloudflare.
- **Version control:** GitHub (**public repo** — the code is part of our credibility story)
- **Analytics:** Cloudflare Web Analytics (Phase 2+)
- **Newsletter:** Substack embed
- **Forms:** Formspree
- **Accounts (December 9, 2026):** Better Auth with an emailed 6-digit code (no passwords), Cloudflare D1 database `fto` (tables in `migrations/`), codes emailed through Resend from login@fto.earth. Secrets `BETTER_AUTH_SECRET` and `RESEND_API_KEY` live only in Cloudflare's secret settings and the gitignored `.dev.vars`.
- **Email:** info@pouliosbrothers.com via Cloudflare Email Routing, forwarding to Costi's personal Gmail. Use info@ as the only public contact address — never put the personal Gmail address in code, content, or commits.
- **Donations:** Stripe Payment Link + PayPal (Phase 2+)
- **Animation:** Astro View Transitions and CSS first; Motion (vanilla JS, not the React version) only where those aren't enough. Used sparingly (Phase 2+). Respect `prefers-reduced-motion`.

**Don't swap the stack without discussing.** If a simpler tool exists for a specific task, suggest it — don't just substitute.

---

## Expected project structure

```
/
├── CLAUDE.md              ← this file
├── PROJECT_PLAN.md        ← strategic doc
├── BRAND_BRIEF.md         ← designer brief
├── TAXONOMY.md            ← content types, tags, and fields (source of truth)
├── scripts/
│   └── build-logos.mjs    ← generates every logo file from the brand fonts
├── public/                ← favicons, og-default.png, site.webmanifest
│   └── brand/             ← logo files (wordmarks, lockups, badge, social avatar)
├── src/
│   ├── components/        ← reusable UI pieces (Header, Footer, PlaceholderPage)
│   ├── content.config.ts  ← Zod schemas for all ten collections (Astro 7 location)
│   ├── navigation.ts      ← main menu links, Subscribe link, contact email
│   ├── lib/               ← accounts.ts (switch, item IDs), auth.ts (sign-in)
│   ├── scripts/           ← favourites.ts (hearts, sign-in box, Saved list)
│   ├── pages/api/         ← the only routes that run as code (auth, favourites, account)
│   ├── content/
│   │   ├── taxonomy.ts    ← tag lists from TAXONOMY.md (topics, regions, level, approvers)
│   │   ├── profiles/      ← Costi's profile page (custom design)
│   │   ├── projects/      ← our own projects
│   │   ├── journal/       ← our blogs, adventures, essays
│   │   ├── library/       ← lasting reference material
│   │   ├── feed/          ← latest news and developments
│   │   ├── explainers/    ← Learn section
│   │   ├── innovators/    ← startups, investors, people (Phase 3)
│   │   ├── causes/        ← Give section (Phase 3)
│   │   ├── opportunities/ ← Get involved (Phase 4)
│   │   └── submissions/   ← Post your project, approved entries only (Phase 4)
│   ├── layouts/           ← BaseLayout (head tags, header, footer)
│   ├── pages/             ← routes
│   └── styles/
│       └── global.css     ← Tailwind import, brand fonts, brand tokens (@theme)
├── migrations/            ← database tables (D1)
├── wrangler.jsonc         ← Cloudflare settings (no secrets)
└── astro.config.mjs
```

Tailwind v4 has no `tailwind.config.mjs`: brand colours and fonts live in the `@theme` block in `src/styles/global.css`. Schemas live in `src/content.config.ts`, not `src/content/config.ts` (Astro 7).

---

## Content model

**`TAXONOMY.md` is the source of truth** for every collection, tag, and field. Enforce it via Zod in `src/content.config.ts`. Quick reference:

- **Topics** (1 primary + up to 3): `energy`, `water`, `blue-economy`, `nature`, `agrifood`, `circular-economy`, `built-environment`, `transport`, `industry`, `adaptation`, `policy`, `finance`, `philanthropy`, `careers`. Emissions and carbon removal are tagged by sector. On cards, `built-environment` shows as "built" (display only, via `topicTag()` in `taxonomy.ts`; December 9, 2026). Feed items gain an optional `duration` (reading time in minutes), shown on Newsfeed rows in place of tags (December 9, 2026). Innovators gain optional `logo`, `logoOnDark`, `investorType` (`private-equity` added the same day; tags on the page: Venture Capital, Corporate Ventures, Growth Equity / PE (`private-equity`), Real Assets / Infra (`infrastructure`), Accelerators (`accelerator`), plus Impact Investors, Foundations, and Catalytic to come), optional `alsoInvestorType` (a second tag for the same fund, e.g. Katapult Ocean under both Venture Capital and Accelerators), and `investStages`; the accelerators come from the family's Brace ecosystem sheet, chosen by the family, public facts only (December 9, 2026); The Investors page (`/investors`) lists the funds marked FTO reel in the family's Notion funds tracker, with each fund's own logo downloaded from its website (family approved, December 9, 2026). Only public facts come from the tracker; its notes, contacts, and LPs never go on the site. The Heroes (`/heroes`, December 13, 2026) are innovators with `kind: person`: a card each, opening a profile at `/heroes/<file name>` (Markdown body about 400 words: intro, "What they've done", "Why they matter"), plus `role`, `born`, `died`, `country`, `photos`, and `references`. Photos come from Wikimedia Commons under public domain or Creative Commons licences, with the credit and licence shown under each; any other photo needs the family's say-so and the photographer's permission, and shows its credit and where it was found (`via`, December 13, 2026); a hero without a free photo shows their initials. Every fact must be backed by a listed reference. Books (`/books`, December 18, 2026) are library items with `format: book`: a card each, opening a page at `/books/<file name>` with the cover, the author's hero photo linking to their profile (`heroes`), what it argues, "Why it was written" (only from sources that say so; otherwise the context sources do support), "Who it's for", and "Where to find it" (publisher, then Bookshop.org before Amazon, then Audible where an audiobook exists). Covers are the publishers' own. Book fields: `subtitle`, `authors`, `heroes`, `published`, `publisher`, `isbn`, `links`, `references` (see `TAXONOMY.md`).
- **Regions:** `global`, `europe`, `americas`, `asia`, `middle-east`, `global-south`.
- **Level:** `beginner`, `intermediate`, `advanced`.
- **No curator or last-reviewed date** on items (removed December 6, 2026); cards show the content's source. `Costi` and `Spyros` remain only as approvers of submissions. Leo is no longer part of the site.

Base fields on every item: `title`, `summary`, `date`, `topics`, `regions`, `commentary`, `image`, `imageAlt` (required whenever `image` is set), `featured`, `draft`. Learn explainers can also carry `source`, `sourceUrl`, `pdf` (a file in `public/learn/`, shown in a viewer) and `pages`. Each collection adds its own fields (see `TAXONOMY.md` section 4).

One deliberate gap from `TAXONOMY.md`: `submissions` has no `contactEmail` field (the repo is public, so contact details stay in Formspree; the submissions schema is strict and rejects unknown fields).

Use exactly these vocabularies. **Don't invent new tags without updating `TAXONOMY.md` first.** Consistent taxonomy now = filterable library later.

Submissions: nothing auto-publishes, everything is approved by us, and young people's contact details are never shown on the site.

---

## Search

*Added December 9, 2026.* A magnifying glass in the header (between the menus and Subscribe; beside the menu button on phones), or "/" anywhere, opens a search box. It searches every card: investors, Newsfeed, Library, Research, and Learn. The index is `/search-index.json`, built ahead of time by `src/pages/search-index.json.ts` and loaded only when search first opens. Investors match on city and country, including other names in `src/content/countries.ts` (e.g. "United Kingdom", "Britain"). A new collection page should add its items to the index. HQ countries must be listed in `countries.ts`, or the build stops with a message naming the missing one. On investor tiles the country shows as a small flag (alt text and tooltip give its name) with the HQ city to its right; flag files come from the `flag-icons` package (MIT, added December 9, 2026), and a new country also needs a line in `src/content/flags.ts`. Never use emoji flags.

---

## Accounts and favourites

*Approved December 9, 2026.* Every item card has a heart (`FavouriteHeart.astro`) in its top-right corner, across from the title. Clicking it while signed out opens the sign-in box (email, then a 6-digit code). Saved items show on `/saved`, which also has Sign out and Delete my account. `/favourites` stays "Our favourites", the family's own picks.

- **Switch:** `PUBLIC_ACCOUNTS_ENABLED=true` at build time turns it all on (set in the gitignored `.env` locally). **Off on the live site** until the family decides the age rule and approves `/privacy`. While off, there are no hearts and no Saved link, `/saved` and `/privacy` say "coming soon", and `/api` returns 404.
- **Item IDs:** an item is saved as `<collection>/<file name>`, e.g. `innovators/eqt` (`favKey()` in `src/lib/accounts.ts`). Renaming a content file loses everyone's save of it.
- **New card pages:** add the heart when a collection's page is built (`favKey` prop on `ContentCard`, or `FavouriteHeart` beside the link, never inside it), and add the collection to the index in `src/pages/saved.astro`.
- **Privacy:** we store only the email, the saved items, and login sessions (IP address and browser type, for sign-in and rate limits). No passwords, no sharing, no advertising. Deleting an account removes everything at once.
- **Before going live:**
  - Spyros sets up Resend (sending domain fto.earth) and adds the two secrets.
  - Cloudflare creates the `fto` database on the first deploy.
  - Run `npx wrangler d1 migrations apply fto --remote` once.
  - Then set `PUBLIC_ACCOUNTS_ENABLED=true` in the Cloudflare build settings.

---

## Brand tokens

Colors and typography are chosen (from our Claude Design canvas). All fonts are free Google Fonts.

**Logo (approved October 21, 2026; words changed to Find the Others December 6, 2026):**
- *Wordmark (W2-3):* stacked — "Find" (Fraunces 600, cream) over an indented "the Others" (Fraunces italic 400, brass) + hot-pink full stop, with a cyan bar running under the whole of "the Others" (not the full stop; lengthened December 6, 2026). On cream backgrounds use deeper shades: royal blue text, brass #A86E0E, pink #D6246E, cyan #0B7FA8.
- *Badge (B1-4):* royal blue circle, "FTO" in Bricolage Grotesque 800, brass, + hot-pink full stop. Used for favicon, avatars, and beside the wordmark in the header.
- All logo files (favicons, app icons, social card, `public/brand/`) are generated by `scripts/build-logos.mjs` from the brand fonts (letters drawn as shapes; Fraunces optical size 66, WONK and SOFT off). To change wording or colours, edit the top of that script and run `node scripts/build-logos.mjs`. The Claude Design canvas ("Find the Others — Brand Directions") shows the same logo on its "Logo-Final" board.

**Homepage layout (approved October 21, 2026)** — boards "Homepage · desktop" and "Homepage · phone" on the Claude Design canvas. Section order: header (badge + wordmark, three drop-down menus — Learn, Find the Others, Get involved — set in `src/navigation.ts`, brass Subscribe; December 7, 2026, replacing the 7-item nav) → hero ("Start your climate journey *here.*", two CTAs — Start learning and Join our community (`/community`, December 7, 2026), then the Timothy Leary "Find the others" quote on a drawn parchment sheet, full width beneath the headline block, in place of the photo, `HeroQuote.astro`, December 6, 2026) → sector photo ribbon (14 topics, one large AI-generated photo per slide, slides every 6s as a continuous belt, white dots + arrows + pause) → "Exploration *pathways.*" section cards (8 cards, labels and order in `src/navigation.ts`; desktop cards shaded by group: 1-3 raised blue, 4-5 faint cyan tint, 6-7 faint brass tint, 8 reversed — royal blue text on sand, the What we're reading background; no "coming soon" tags; December 7, 2026, replacing "Seven ways *in.*") → "What we're *reading.*" on cream (Learn / Library / Feed cards) → newsletter signup on brass → footer. *Changed October 28, 2026: the homepage doesn't feature any single project. The hero photo has no project caption. Projects live on the Projects page. December 6, 2026: Leo removed from the site, and "Who we are" hidden from the homepage (component kept for later) so the homepage leads with climate content.* Headline pattern: Bricolage Grotesque 800 with the last word in Fraunces italic brass. On phone: menu button, swipeable sector ribbon, single column. December 6, 2026: the topic ticker became the sector photo ribbon (`SectorRibbon.astro`; AI-generated photos in `src/assets/sectors/<topic>.jpg`; no on-page AI label, at the family's choice; loops as a continuous belt). Flag any deviation from these values for approval before committing. Check text contrast passes AA whenever two of these colors are combined.

```css
/* colors — CHOSEN October 21, 2026 ("Blue B") */
--color-ground: #0A2472;      /* royal blue — main background */
--color-text: #F7F3EA;        /* cream — text on ground */
--color-secondary: #E8B04B;   /* brass — headline highlights, primary buttons */
--color-accent: #4FD1FF;      /* cyan — logo badge, tags, links */
--color-pop: #FF4F9A;         /* hot pink — sparing pops: "new" labels, small highlights */

/* supporting shades — ADDED October 28, 2026 (from the homepage boards; small text in warm cream/beige, not grey) */
--color-ground-deep: #06164A;   /* footer */
--color-ground-raised: #0F2C82; /* cards on ground */
--color-line: #22398A;          /* borders on ground */
--color-line-strong: #3B57B8;   /* tag outlines, dashed "coming soon" borders */
--color-text-soft: #E9E1CF;     /* secondary text on blue (9.5:1 or better) */
--color-text-muted: #CFC3A8;    /* captions, dates, metadata on blue (7:1 or better) */
--color-paper: #FBF8F1;         /* cards on cream */
--color-paper-line: #E2DACB;    /* borders on cream */
--color-paper-shade: #E9E2D3;   /* image placeholders on cream */
--color-sand: #E4DAC6;          /* ADDED December 6, 2026 — background behind cards in cream sections (cards 1.31:1 against it; royal text 10:1, ink-soft 6.8:1, brass-deep headline words 3.09:1 large only) */
--color-ink-soft: #33437A;      /* secondary text on cream (8.5:1) */
--color-parchment-brass: #7A4A06; /* ADDED December 6, 2026 — "Find the others" on the hero parchment (5.6:1 on its pale centre; brand brass shades fail on aged paper) */
--color-parchment-ink: #5C3A0A;   /* ADDED December 6, 2026 — quote credit on the hero parchment */
/* Limits: deep brass #A86E0E on cream is 3.87:1 — large headline words only. Hot pink is a label background (with royal blue text), never text on cards. */

/* type — CHOSEN October 21, 2026 (combo "C · Serif logo, bold headlines") */
--font-logo: 'Fraunces', Georgia, serif;              /* wordmark, weight 600 */
/* Fraunces everywhere: font-variation-settings: 'WONK' 0, 'SOFT' 0; (load the WONK and SOFT axes from Google Fonts) */
--font-display: 'Bricolage Grotesque', sans-serif;    /* headlines (800), section labels and buttons (700) */
--font-highlight: 'Fraunces', Georgia, serif;         /* italic 400, for highlighted words in headlines only */
--font-body: 'Inter', system-ui, sans-serif;          /* body and interface */
--font-mono: 'JetBrains Mono', monospace;             /* tags, dates, metadata */
--font-rounded: 'Nunito', system-ui, sans-serif;      /* ADDED October 28, 2026 — extra bold (800), topic name pills in the homepage sector ribbon only */
```

---

## Writing & tone

When generating profile copy, hero copy, project descriptions, alt text, meta descriptions:

- **Editorial and confident, not corporate.** Think *The Atlantic*, not a nonprofit newsletter.
- **Youthful but not childish.** No exclamations, no "awesome," no emojis in content.
- **Specific over inspirational.** "Collected 47 kg of plastic across three beaches" beats "made a real difference."
- **Sentence case for headings** (not Title Case).
- **Oxford comma.**
- **Em dash over double hyphen** (—, not --).
- **No AI tells:** no "delve," "tapestry," "in today's rapidly evolving landscape," "at the intersection of," "navigate the complexities."
- **If you don't know a fact (a metric, a date, a name, a quote), ask — don't invent.**

---

## Coding conventions

- **Components:** PascalCase filenames (`ProjectCard.astro`).
- **Utilities / helpers:** camelCase.
- **Tailwind classes** over custom CSS unless a case really warrants it.
- **Accessibility is not optional.** Semantic HTML, alt text on every image, keyboard navigation, visible focus states, contrast that passes AA.
- **Performance:** images via Astro's `<Image />` component; no heavy JS on pages that don't need it; prefer static generation to SSR unless a feature requires otherwise.
- **No browser storage** (localStorage, sessionStorage) unless explicitly requested — keep the site stateless. Exception (December 9, 2026): signed-in visitors get Better Auth's login cookie (scripts can't read it) and a `fto_signed_in=1` hint cookie, so visitors who never sign in make no `/api` requests.
- **No tracking beyond Cloudflare Web Analytics.**
- **Small commits, clear messages.** `feat: add El Gouna project page`, not `update stuff`.

---

## How we want to work with you

- **Plan mode first for anything non-trivial.** If the change spans more than two files or introduces a new dependency, map the approach before touching files.
- **Ask permissions mode by default** — we review diffs.
- **If a task is ambiguous, ask.** One clarifying question beats an assumption.
- **When you implement a shortcut, say so.** End the task summary with: *"🚀 Shortcut: [what we skipped]. Add to Revisit Later log."* We'll update `PROJECT_PLAN.md` together.
- **Don't auto-install dependencies** without naming them and saying why.
- **Don't delete hand-written content** (essays, bios, drafts) without explicit confirmation.
- **Don't refactor what isn't broken.** If existing code works, leave it alone unless we ask.

---

## Always do

- Semantic tags, alt text, focus states on every UI change.
- Use the content collection schema — no ad-hoc frontmatter.
- Keep routes fast (< 100 KB JS where possible).
- Assume the repo is public — **no secrets, no API keys, no private email addresses in code.**
- Run `npm run build` locally before we deploy.

## Never do

- Add SSR, databases, or auth without discussion. (Accounts and favourites were discussed and approved on December 9, 2026; anything beyond them still needs discussion.)
- Use emoji or decorative Unicode in code or in content.
- Invent facts, metrics, quotes, or attributions.
- Change brand tokens, file structure, or content schema without flagging it here first.
- Commit `.env`, `.env.local`, or any file containing keys.

---

## Reference docs

- `PROJECT_PLAN.md` — strategic plan, phased roadmap, Revisit Later log.
- `BRAND_BRIEF.md` — what we told the designer.
- `TAXONOMY.md` — content types, tags, and fields.
- Live site: [fto.earth](https://fto.earth) (temporary address while DNS switches: find-the-others.findtheothers.workers.dev). [pouliosbrothers.com](https://pouliosbrothers.com) shows the old site until it is redirected to fto.earth.

---

*This file is a living contract. When we make a new decision, update it here. Date the change at the top.*
