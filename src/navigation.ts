// Main menu, used by the header and footer.
// `soon` marks sections whose real pages come in a later phase.

export type NavItem = { label: string; href: string; soon?: boolean };

export const mainNav: NavItem[] = [
  { label: 'Our story', href: '/story' },
  { label: 'Learn', href: '/learn' },
  { label: 'Library', href: '/library' },
  { label: 'Feed', href: '/feed' },
  { label: 'Innovation', href: '/innovation', soon: true },
  { label: 'Give', href: '/give', soon: true },
  { label: 'Get involved', href: '/get-involved', soon: true },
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
