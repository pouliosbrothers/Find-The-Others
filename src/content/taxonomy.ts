// Shared tag vocabularies. TAXONOMY.md is the source of truth:
// change it there first, then here.

export const TOPICS = [
  'energy',
  'water',
  'blue-economy',
  'nature',
  'agrifood',
  'circular-economy',
  'built-environment',
  'transport',
  'industry',
  'adaptation',
  'policy',
  'finance',
  'philanthropy',
  'careers',
] as const;

export const REGIONS = [
  'global',
  'europe',
  'americas',
  'asia',
  'middle-east',
  'global-south',
] as const;

export const LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
// How a level reads on cards: "beginner" shows as "explainer" (family's choice, December 7, 2026).
export const levelLabel = (level: (typeof LEVELS)[number]) => (level === 'beginner' ? 'explainer' : level);

// How a topic reads as a tag on cards: "built-environment" shows as "built" (family's choice, December 9, 2026).
export const topicTag = (topic: (typeof TOPICS)[number]) => (topic === 'built-environment' ? 'built' : topic);

// Who can approve a submission (items themselves have no curator).
export const APPROVERS = ['Costi', 'Spyros'] as const;

// People who can appear as profile, journal author, or project member.
export const PEOPLE = ['Costi'] as const;

// Display name and one-line description for each topic (the "Covers" column in TAXONOMY.md).
export const TOPIC_INFO: Record<(typeof TOPICS)[number], { label: string; covers: string }> = {
  energy: { label: 'Energy', covers: 'Renewables, grids, storage, nuclear, efficiency' },
  water: { label: 'Water', covers: 'Freshwater, sanitation, drought, water tech' },
  'blue-economy': { label: 'Blue economy', covers: 'Oceans, coasts, fisheries, marine industries' },
  nature: { label: 'Nature', covers: 'Biodiversity, forests, conservation, rewilding' },
  agrifood: { label: 'Agrifood', covers: 'Agriculture, diets, food waste, alt proteins' },
  'circular-economy': { label: 'Circular economy', covers: 'Plastic, recycling, waste, packaging, materials' },
  'built-environment': { label: 'Built environment', covers: 'Buildings, cities, urban planning, cooling' },
  transport: { label: 'Transport', covers: 'EVs, aviation, shipping, public transport' },
  industry: { label: 'Industry', covers: 'Steel, cement, chemicals, manufacturing' },
  adaptation: { label: 'Adaptation', covers: 'Extreme heat, floods, resilience' },
  policy: { label: 'Policy', covers: 'Treaties, government action, climate justice' },
  finance: { label: 'Finance', covers: 'Climate investing, carbon markets, impact loans' },
  philanthropy: { label: 'Philanthropy', covers: 'Foundations, grants, catalytic capital' },
  careers: { label: 'Careers', covers: 'Education, skills, climate jobs' },
};
