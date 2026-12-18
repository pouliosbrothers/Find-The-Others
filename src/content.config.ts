// Content collections: one per content type in TAXONOMY.md (the source of truth).
// If a Markdown file breaks these rules, `npm run build` stops and says why.
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPICS, REGIONS, LEVELS, APPROVERS, PEOPLE } from './content/taxonomy';

const topic = z.enum(TOPICS);
const region = z.enum(REGIONS);
const level = z.enum(LEVELS);
const approver = z.enum(APPROVERS); // who approved a submission
const person = z.enum(PEOPLE);
const date = z.coerce.date(); // YYYY-MM-DD

// Base fields on every item (TAXONOMY.md section 3)
const base = (image: SchemaContext['image']) =>
  z.object({
    title: z.string(),
    summary: z.string(), // 1–2 sentences
    date,
    topics: z.array(topic).min(1).max(4), // first one = primary
    regions: z.array(region).min(1),
    commentary: z.string().optional(),
    image: image().optional(),
    imageAlt: z.string().optional(), // required whenever there is an image (see altRule)
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  });

// Every image needs a description for screen readers.
const altRule = [
  (d: { image?: unknown; imageAlt?: string }) => !d.image || !!d.imageAlt?.trim(),
  { message: 'imageAlt is required when there is an image', path: ['imageAlt'] },
] as const;

const md = (folder: string) => glob({ pattern: '**/*.md', base: `./src/content/${folder}` });

// Extra fields by content type (TAXONOMY.md section 4)

const profiles = defineCollection({
  loader: md('profiles'),
  schema: ({ image }) =>
    base(image).extend({
      name: person,
      tagline: z.string(),
      interests: z.array(topic),
      links: z.record(z.string(), z.url()).optional(), // instagram, youtube, linkedin…
      // No ages shown.
    }).refine(...altRule),
});

const projects = defineCollection({
  loader: md('projects'),
  schema: ({ image }) =>
    base(image).extend({
      status: z.enum(['planned', 'active', 'completed']),
      location: z.string(),
      startDate: date,
      endDate: date.optional(),
      people: z.array(person),
      partners: z.array(z.string()).default([]),
      metrics: z.array(z.string()).default([]), // real numbers only, never invented
      donateUrl: z.url().optional(),
    }).refine(...altRule),
});

const journal = defineCollection({
  loader: md('journal'),
  schema: ({ image }) =>
    base(image).extend({
      author: person,
      kind: z.enum(['blog', 'adventure', 'essay']),
    }).refine(...altRule),
});

const library = defineCollection({
  loader: md('library'),
  schema: ({ image }) =>
    base(image).extend({
      format: z.enum(['report', 'paper', 'book', 'video', 'podcast', 'data', 'newsletter']),
      duration: z.number().int().positive().optional(), // minutes: running time for videos and podcasts, reading time for reports and papers
      source: z.string(),
      sourceUrl: z.url(),
      level,
      // Added December 18, 2026 for the Books page (format: book). The cover is `image`; the write-up is the Markdown body.
      subtitle: z.string().optional(),
      authors: z.array(z.string()).optional(),
      heroes: z.array(z.string()).optional(), // file names in innovators/ (kind: person): their photo shows, linked to their hero page
      published: z.number().int().optional(), // year first published
      publisher: z.string().optional(),
      isbn: z.string().optional(), // ISBN-13 of an in-print edition
      links: z.array(z.object({ label: z.string(), kind: z.enum(['publisher', 'buy', 'audiobook']), url: z.url() })).optional(),
      references: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.url(), year: z.number().int().optional() })).optional(),
    }).refine(...altRule),
});

const feed = defineCollection({
  loader: md('feed'),
  schema: ({ image }) =>
    base(image).extend({
      format: z.enum(['news', 'article', 'announcement', 'event']),
      source: z.string(),
      sourceUrl: z.url(),
      duration: z.number().int().positive().optional(), // reading time in minutes
    }).refine(...altRule),
});

const explainers = defineCollection({
  loader: md('explainers'),
  schema: ({ image }) =>
    base(image).extend({
      level,
      readingTime: z.number().int().positive(), // minutes
      related: z.array(z.string()).default([]), // library / innovators / opportunities slugs
      // optional, for someone else's document (e.g. a PDF primer)
      source: z.string().optional(),
      sourceUrl: z.url().optional(),
      pdf: z.string().regex(/^\/learn\/.+\.pdf$/).optional(), // a file in public/learn/
      pages: z.number().int().positive().optional(),
    }).refine(...altRule),
});

const innovators = defineCollection({
  loader: md('innovators'),
  schema: ({ image }) =>
    base(image).extend({
      kind: z.enum(['startup', 'investor', 'nonprofit', 'research', 'person']),
      website: z.url().optional(), // optional since December 13, 2026: some heroes have no website
      hq: z.string(), // City, Country ("" for heroes)
      founded: z.number().int().optional(), // YYYY
      stage: z.enum(['pre-seed', 'seed', 'series-a', 'growth', 'public']).optional(), // startups only
      // Added December 9, 2026 for the Investors page:
      logo: image().optional(), // the organisation's own logo, from its website
      logoOnDark: z.boolean().default(false), // true for a white logo, shown on a royal blue tile
      investorType: z.enum(['venture', 'corporate', 'private-equity', 'infrastructure', 'accelerator', 'network']).optional(), // investors only
      // Added December 9, 2026: a second kind, so a fund shows under two tags (e.g. a venture fund that also runs an accelerator).
      alsoInvestorType: z.enum(['venture', 'corporate', 'private-equity', 'infrastructure', 'accelerator', 'network']).optional(),
      investStages: z.array(z.enum(['seed', 'series-a-b', 'growth', 'debt', 'all-stages'])).optional(), // investors only
      // Added December 13, 2026 for The Heroes (kind: person). The profile itself is the Markdown body.
      role: z.string().optional(), // e.g. "Naturalist and broadcaster"
      born: z.number().int().optional(), // year
      died: z.number().int().optional(), // year
      country: z.string().optional(),
      // Free-to-use photos (Wikimedia Commons), first = portrait for the card. Credit and licence are shown under each one.
      photos: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string(),
            credit: z.string(),
            licence: z.string().optional(), // left out for a photo used with permission rather than under a free licence
            licenceUrl: z.url().optional(),
            sourceUrl: z.url(),
            via: z.string().default('Wikimedia Commons'), // where the photo was found
          }),
        )
        .optional(),
      references: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.url(), year: z.number().int().optional() })).optional(),
    }).refine(...altRule),
});

const causes = defineCollection({
  loader: md('causes'),
  schema: ({ image }) =>
    base(image).extend({
      kind: z.enum(['charity', 'project', 'campaign', 'fund']),
      organisation: z.string(),
      country: z.string(),
      registeredCharity: z.boolean(),
      donateUrl: z.url(),
      ours: z.boolean().default(false), // true for our own projects
    }).refine(...altRule),
});

const opportunities = defineCollection({
  loader: md('opportunities'),
  schema: ({ image }) =>
    base(image).extend({
      kind: z.enum(['internship', 'volunteering', 'programme', 'competition', 'course', 'fellowship', 'event']),
      organisation: z.string(),
      location: z.string(), // City, Country
      remote: z.boolean(),
      ageMin: z.number().int().optional(),
      ageMax: z.number().int().optional(),
      cost: z.enum(['free', 'paid', 'stipend', 'fee']),
      status: z.enum(['open', 'rolling', 'closed']),
      deadline: date.optional(), // optional if rolling
      applyUrl: z.url(),
      submittedBy: z.enum(['us', 'organisation']),
    }).refine(...altRule),
});

// Approved entries only. Strict: any field not listed here fails the build,
// so private details (like a contact email) can never slip into this public repo.
// Contact details stay in Formspree.
const submissions = defineCollection({
  loader: md('submissions'),
  schema: ({ image }) =>
    z.strictObject({
      ...base(image).shape,
      postedBy: z.enum(['young-person', 'organisation']), // decides which sub-section it appears in
      kind: z.enum(['project', 'opportunity']),
      name: z.string(), // project / organisation name shown on site
      location: z.string(),
      remote: z.boolean(),
      lookingFor: z.array(z.enum(['volunteers', 'funding', 'mentors', 'partners', 'participants'])).optional(),
      link: z.url(),
      // Only if kind = opportunity:
      deadline: date.optional(),
      ageMin: z.number().int().optional(),
      ageMax: z.number().int().optional(),
      applyUrl: z.url().optional(),
      approvedBy: approver,
      approvedDate: date,
    }).refine(...altRule),
});

export const collections = {
  profiles,
  projects,
  journal,
  library,
  feed,
  explainers,
  innovators,
  causes,
  opportunities,
  submissions,
};
