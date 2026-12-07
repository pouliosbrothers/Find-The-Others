// Main menu, used by the header and footer.
// `soon` marks sections whose real pages come in a later phase.

export type NavItem = { label: string; href: string; soon?: boolean };

// The header's three drop-down menus (December 7, 2026).
export type NavMenu = { label: string; links: NavItem[] };

export const mainNav: NavMenu[] = [
  {
    label: 'Learn',
    links: [
      { label: 'Articles', href: '/feed' },
      { label: 'Basics', href: '/learn' },
      { label: 'Newsletters and blogs', href: '/library#newsletters' },
      { label: 'Videos', href: '/library#videos' },
      { label: 'Our favourite stories', href: '/stories', soon: true },
      { label: 'Podcasts', href: '/podcasts', soon: true },
      { label: 'Research', href: '/research', soon: true },
    ],
  },
  {
    label: 'Find the Others',
    links: [
      { label: 'The Heroes', href: '/heroes', soon: true },
      { label: 'The Startups', href: '/startups', soon: true },
      { label: 'The Investors', href: '/investors', soon: true },
      { label: 'The NGOs', href: '/ngos', soon: true },
      { label: 'The Projects', href: '/climate-projects', soon: true },
    ],
  },
  {
    label: 'Get involved',
    links: [
      { label: 'Donate', href: '/give', soon: true },
      { label: 'Invest', href: '/invest', soon: true },
      { label: 'Work on a Project', href: '/get-involved', soon: true },
      { label: 'Post your project', href: '/post-your-project', soon: true },
      { label: 'Join our community', href: '/community', soon: true },
    ],
  },
];

// "Seven ways to dig in." cards on the homepage (renamed and reordered December 7, 2026).
export const sections: (NavItem & { blurb: string })[] = [
  { label: 'The Basics', href: '/learn', blurb: 'Explainers for key climate topics.' },
  { label: 'The Library', href: '/library', blurb: 'Key reports, books, videos, films, podcasts, and blogs.' },
  { label: 'The Newsfeed', href: '/feed', blurb: 'The latest climate news and developments that matter.' },
  { label: 'The Innovators', href: '/innovation', soon: true, blurb: 'The startups, investors, and people driving each sector.' },
  { label: 'The Non-profits', href: '/give', soon: true, blurb: 'Charities, projects, and causes worth backing.' },
  { label: 'Our Journey', href: '/story', blurb: 'Our projects, blogs, and adventures in climate.' },
  { label: 'Your Journey', href: '/get-involved', soon: true, blurb: 'Explore projects, internships, and programmes around the world.' },
];

// Our Substack publication. The newsletter form sends visitors to its sign-up page with their email filled in.
// Set to null to hide the newsletter section and Subscribe button.
export const substackUrl: string | null = 'https://pouliosbrothers.substack.com';

export const subscribeHref = '/#newsletter';

export const contactEmail = 'info@pouliosbrothers.com';
