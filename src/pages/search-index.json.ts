// The search index (December 9, 2026): every card on the site, built ahead of time.
// The search box loads it the first time someone opens search.
import { getCollection } from 'astro:content';
import { splitHq } from '../content/countries';
import { topicTag } from '../content/taxonomy';

const kindLabel = (t?: string) =>
  ({ corporate: 'Corporate Ventures', 'private-equity': 'Growth Equity / PE', infrastructure: 'Real Assets / Infra', accelerator: 'Accelerator' })[t ?? ''] ?? 'Venture Capital';
const stageLabel: Record<string, string> = { seed: 'seed', 'series-a-b': 'series A/B', growth: 'growth', debt: 'debt', 'all-stages': 'all stages' };
const topicWords = (topics: string[]) => topics.flatMap((t) => [t.replace(/-/g, ' '), topicTag(t as never)]);

// Lower case, no accents: "Zürich" matches "zurich".
const norm = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join(' ').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export async function GET() {
  const live = <T extends { data: { draft?: boolean } }>(items: T[]) => items.filter((i) => !i.data.draft);
  const [investors, feed, library, explainers] = await Promise.all([
    getCollection('innovators').then(live),
    getCollection('feed').then(live),
    getCollection('library').then(live),
    getCollection('explainers').then(live),
  ]);

  const items = [
    ...investors
      .filter((e) => e.data.kind === 'investor')
      .map(({ id, data }) => {
        const { city, country } = splitHq(data.hq, data.title);
        const kind = [kindLabel(data.investorType), data.alsoInvestorType && kindLabel(data.alsoInvestorType)].filter(Boolean).join(" ");
        return {
          k: 'Investor',
          t: data.title,
          m: [city, country?.name].filter(Boolean).join(', ') || kind,
          h: data.website,
          s: norm(data.title, data.summary, city, country?.key, country?.name, country?.also, kind, 'investor fund',
            data.investStages?.map((s) => stageLabel[s]).join(' '), ...topicWords(data.topics)),
          id,
        };
      }),
    // The Heroes (December 13, 2026)
    ...investors
      .filter((e) => e.data.kind === 'person')
      .map(({ id, data }) => ({
        k: 'Hero',
        t: data.title,
        m: data.role ?? '',
        h: `/heroes/${id}`,
        s: norm(data.title, data.summary, data.role, data.country, 'hero heroes person people', ...topicWords(data.topics)),
        id,
      })),
    ...feed.map(({ data }) => ({
      k: 'News',
      t: data.title,
      m: data.source,
      h: data.sourceUrl,
      s: norm(data.title, data.summary, data.source, 'news story', data.format, ...topicWords(data.topics)),
    })),
    ...library.map(({ id, data }) => ({
      k: data.format === 'book' ? 'Book' : data.format === 'report' || data.format === 'paper' ? 'Research' : 'Library',
      t: data.title,
      m: data.format === 'book' ? [data.authors?.join(', '), data.published].filter(Boolean).join(' · ') : [data.format, data.source].filter(Boolean).join(' · '),
      h: data.format === 'book' ? `/books/${id}` : data.sourceUrl,
      s: norm(data.title, data.subtitle, data.summary, data.source, ...(data.authors ?? []), data.format, 'library research books', ...topicWords(data.topics)),
    })),
    ...explainers.map(({ data }) => ({
      k: 'Learn',
      t: data.title,
      m: data.source ?? 'Explainer',
      h: data.pdf ?? data.sourceUrl ?? '/learn',
      s: norm(data.title, data.summary, data.source, 'learn explainer', ...topicWords(data.topics)),
    })),
  ].map(({ id, ...rest }: { id?: string } & Record<string, unknown>) => rest);

  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
}
