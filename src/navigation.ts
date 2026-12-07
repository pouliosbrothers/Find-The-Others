// Main menu, used by the header and footer.
// `soon` marks sections whose real pages come in a later phase.

export type NavItem = { label: string; href: string; soon?: boolean };

// The header's three drop-down menus (December 7, 2026).
export type NavMenu = { label: string; links: NavItem[] };

export const mainNav: NavMenu[] = [
  {
    label: 'Learn',
    links: [
      { label: 'Newsfeed', href: '/feed' },
      { label: 'Basics', href: '/learn' },
      { label: 'Blogs', href: '/library#newsletters' },
      { label: 'Podcasts', href: '/podcasts', soon: true },
      { label: 'Videos', href: '/library#videos' },
      { label: 'Films', href: '/films', soon: true },
      { label: 'Books', href: '/books', soon: true },
      { label: 'Research', href: '/research', soon: true },
      { label: 'Our favourites', href: '/favourites', soon: true },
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

// "Exploration pathways." cards on the homepage (December 7, 2026). `group` sets each card's shade:
// learn (1-3), discover (4-5), together (6-7), you (8).
export type PathwayGroup = 'learn' | 'discover' | 'together' | 'you';

export const sections: { label: string; href: string; blurb: string; group: PathwayGroup }[] = [
  { label: 'The Basics', href: '/learn', group: 'learn', blurb: 'Explainers for key climate topics.' },
  { label: 'The Library', href: '/library', group: 'learn', blurb: 'Key reports, books, videos, films, podcasts, and blogs.' },
  { label: 'The Newsfeed', href: '/feed', group: 'learn', blurb: 'The latest climate news and developments that matter.' },
  { label: 'The Innovators', href: '/innovation', group: 'discover', blurb: 'The startups, investors, and people driving each sector.' },
  { label: 'The Non-profits', href: '/give', group: 'discover', blurb: 'Charities, projects, and causes worth backing.' },
  { label: 'Our community', href: '/community', group: 'together', blurb: 'Friends and collaborators from around the world.' },
  { label: 'Our Journey', href: '/story', group: 'together', blurb: 'Our projects, blogs, and adventures in climate.' },
  { label: 'Your Journey', href: '/get-involved', group: 'you', blurb: 'Explore a career or involvement in climate.' },
];

// Our Substack publication. The newsletter form sends visitors to its sign-up page with their email filled in.
// Set to null to hide the newsletter section and Subscribe button.
export const substackUrl: string | null = 'https://pouliosbrothers.substack.com';

export const subscribeHref = '/#newsletter';

export const contactEmail = 'info@pouliosbrothers.com';
