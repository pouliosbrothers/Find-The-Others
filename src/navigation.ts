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
      { label: 'Find the Heroes', href: '/heroes', soon: true },
      { label: 'Find the Startups', href: '/innovation', soon: true },
      { label: 'Find the NGOs', href: '/ngos', soon: true },
      { label: 'Find the Projects', href: '/projects' },
    ],
  },
  {
    label: 'Get involved',
    links: [
      { label: 'Give', href: '/give', soon: true },
      { label: 'Invest', href: '/invest', soon: true },
      { label: 'Work on a project', href: '/get-involved', soon: true },
      { label: 'Post your project', href: '/post-your-project', soon: true },
      { label: 'Join our community', href: '/community', soon: true },
    ],
  },
];

// "Seven ways in." cards on the homepage, in the order of the approved board.
export const sections: (NavItem & { blurb: string })[] = [
  { label: 'Learn', href: '/learn', blurb: 'The basics of each climate topic and sector, explained simply.' },
  { label: 'Library', href: '/library', blurb: 'Key reports, books, videos, podcasts, and newsletters, with our take.' },
  { label: 'Feed', href: '/feed', blurb: 'The latest news and developments, filtered by what matters.' },
  { label: 'Our story', href: '/story', blurb: 'Our projects, blogs, and adventures.' },
  { label: 'Innovation', href: '/innovation', soon: true, blurb: 'The startups, investors, and people driving each sector.' },
  { label: 'Give', href: '/give', soon: true, blurb: 'Charities, projects, and causes worth backing.' },
  { label: 'Get involved', href: '/get-involved', soon: true, blurb: 'Projects, internships, and programmes around the world.' },
];

// Our Substack publication. The newsletter form sends visitors to its sign-up page with their email filled in.
// Set to null to hide the newsletter section and Subscribe button.
export const substackUrl: string | null = 'https://pouliosbrothers.substack.com';

export const subscribeHref = '/#newsletter';

export const contactEmail = 'info@pouliosbrothers.com';
