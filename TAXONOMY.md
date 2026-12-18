# Find the Others — Content Taxonomy (v3)

*Draft: October 21, 2026. Once approved, this becomes the source of truth for every content type and tag on the site, and CLAUDE.md links to it.*

---

## 1. Site sections and content types

| Section | Content type (collection) | What one item is | Phase |
| --- | --- | --- | --- |
| Our story | `profiles` | Costi profile page | 1 |
| Our story | `projects` | One of our own projects (e.g. El Gouna cleanup) | 1 |
| Our story | `journal` | Our blogs, adventures, essays | 1 |
| Library | `library` | Lasting reference material: reports, papers, books, videos, podcasts, datasets, newsletters | 1 |
| Feed | `feed` | Latest news and developments, with our take | 1 |
| Learn | `explainers` | A beginner explainer on one topic or sector (Phase 1: off-the-shelf pieces we already have) | 1 |
| Innovation | `innovators` | A startup, investor, nonprofit, research group or person | 3 |
| Give | `causes` | A charity, project or campaign people can donate to | 3 |
| Get involved | `opportunities` | An internship, programme, volunteering role, competition etc. | 4 |
| Post your project | `submissions` | A project or opportunity posted by a young person or an organisation, approved by us. Two sub-sections (Young people / Organisations) plus a submission form | 4 |

All ten are defined now, including the ones built in later phases.

---

## 2. Shared tags (used on every content type)

### Topics: pick 1 primary + up to 3 more

| Tag | Covers |
| --- | --- |
| `energy` | Renewables, grids, storage, nuclear, efficiency |
| `water` | Freshwater, sanitation, drought, water tech |
| `blue-economy` | Oceans, coasts, fisheries, marine industries |
| `nature` | Biodiversity, forests, conservation, rewilding |
| `agrifood` | Agriculture, diets, food waste, alt proteins |
| `circular-economy` | Plastic, recycling, waste, packaging, materials |
| `built-environment` | Buildings, cities, urban planning, cooling |
| `transport` | EVs, aviation, shipping, public transport |
| `industry` | Steel, cement, chemicals, manufacturing |
| `adaptation` | Extreme heat, floods, resilience |
| `policy` | Treaties, government action, climate justice |
| `finance` | Climate investing, carbon markets, impact loans |
| `philanthropy` | Foundations, grants, catalytic capital |
| `careers` | Education, skills, climate jobs |

*Emissions, air quality and carbon removal have no tag of their own — tag them by the sector they belong to (e.g. `industry`, `energy`, `nature`).*

### Regions: pick 1 or more

`global` · `europe` · `americas` · `asia` · `middle-east` · `global-south`

### Level (for `explainers` and `library`)

`beginner` · `intermediate` · `advanced`

On cards, `beginner` is shown as "explainer" (December 7, 2026). The stored value stays `beginner`.

### Approver (submissions only)

`Costi` · `Spyros`

*December 6, 2026: items no longer have a curator or a last-reviewed date; cards show the content's source instead.*

---

## 3. Base fields (every item)

```yaml
title: "…"
summary: "…"            # 1–2 sentences
date: YYYY-MM-DD         # when it was published
topics: [energy, …]      # first one = primary
regions: [europe, …]
commentary: "…"          # our take — optional
image: "…"               # optional
imageAlt: "…"            # required if there is an image: what the photo shows, in one sentence
featured: false
draft: false
```

---

## 4. Extra fields by content type

### `profiles`
```yaml
name: Costi
tagline: "…"
interests: [topics…]
links: { instagram, youtube, linkedin, … }   # optional
# No ages shown.
```

### `projects` (our own)
```yaml
status: planned | active | completed
location: "El Gouna, Egypt"
startDate / endDate: YYYY-MM-DD
people: [Costi]
partners: ["…"]
metrics: ["…"]         # real numbers only, never invented
donateUrl: "…"         # optional
```

### `journal`
```yaml
author: Costi
kind: blog | adventure | essay
```

### `library`
```yaml
format: report | paper | book | video | podcast | data | newsletter
duration: 19               # minutes, optional (running time for videos and podcasts; reading time for reports and papers)
source: "IPCC"         # publisher / channel
sourceUrl: "…"
level: beginner | intermediate | advanced
# Books only (format: book; added December 18, 2026). The cover is `image`; the write-up is the Markdown body
# (what it argues, "Why it was written", "Who it's for"), shown at /books/<file name>.
subtitle: "…"              # optional
authors: ["Amory B. Lovins"]
heroes: [amory-lovins]     # optional: innovators file names (kind: person); their photo and name link to their hero page
published: 2011            # year first published
publisher: "Chelsea Green Publishing"
isbn: "9781603585385"      # ISBN-13 of an in-print edition
links:                     # where to find it, grouped on the page
  - { label: "Bookshop.org", kind: buy, url: "…" }   # kind: publisher | buy | audiobook
references:                # sources for the write-up
  - { title: "…", publisher: "…", url: "…", year: 2011 }
```

### `feed`
```yaml
format: news | article | announcement | event
source: "Carbon Brief"
sourceUrl: "…"
duration: 9               # reading time in minutes, optional (added December 9, 2026; shown on Newsfeed rows)
```

### `explainers` (Learn)
```yaml
level: beginner | intermediate | advanced
readingTime: 5           # minutes
related: [library / innovators / opportunities slugs]
# Optional, for someone else's document (e.g. a PDF primer):
source: "2150"           # who made it
sourceUrl: "…"           # their website
pdf: "/learn/….pdf"      # the file in public/learn/, shown in a viewer on the card
pages: 14                # page count
```

### `innovators`
```yaml
kind: startup | investor | nonprofit | research | person
website: "…"
hq: "City, Country"
founded: YYYY            # optional
stage: pre-seed | seed | series-a | growth | public   # startups only
# Added December 9, 2026 (Investors page):
logo: "../../assets/innovators/<slug>.svg"   # optional; the organisation's own logo, from its website
logoOnDark: false        # true for a white logo, shown on a royal blue tile
investorType: venture | corporate | private-equity | infrastructure | accelerator | network   # investors only (private-equity added December 9, 2026)
# Added December 13, 2026 (The Heroes, kind: person; website becomes optional, hq is ""):
role: "Naturalist and broadcaster"
born: YYYY               # optional
died: YYYY               # optional
country: "…"             # optional
photos:                  # free-to-use photos from Wikimedia Commons, first = portrait for the card
  - { src, alt, caption, credit, licence, licenceUrl, sourceUrl }
references:              # 4-6 sources behind the profile
  - { title, publisher, url, year }
alsoInvestorType: (same values as investorType)                            # optional second kind, so a fund shows under two tags (added December 9, 2026)
investStages: [seed, series-a-b, growth, debt, all-stages]                  # investors only
```

### `causes` (Give)
```yaml
kind: charity | project | campaign | fund
organisation: "…"
country: "…"
registeredCharity: true | false
donateUrl: "…"
ours: false              # true for our own projects
```

### `opportunities` (Get involved)
```yaml
kind: internship | volunteering | programme | competition | course | fellowship | event
organisation: "…"
location: "City, Country"
remote: true | false
ageMin: 14               # optional
ageMax: 25               # optional
cost: free | paid | stipend | fee
status: open | rolling | closed
deadline: YYYY-MM-DD     # optional if rolling
applyUrl: "…"
submittedBy: us | organisation
```

### `submissions` (Post your project)
```yaml
postedBy: young-person | organisation      # decides which sub-section it appears in
kind: project | opportunity
name: "…"                # project / organisation name shown on site
location: "City, Country"
remote: true | false
lookingFor: [volunteers, funding, mentors, partners, participants]   # optional
link: "…"                # website or social page
# Only if kind = opportunity:
deadline: YYYY-MM-DD
ageMin / ageMax: …
applyUrl: "…"
# Private (collected by the form, never published):
contactEmail: "…"
approvedBy: Costi | Spyros
approvedDate: YYYY-MM-DD
```

---

## 5. Rules

1. Use only the tags above. New tags go through this file first.
2. Use lowercase, hyphenated slugs for tags (`blue-economy`, not `Blue Economy`).
3. Topic is required. The first topic in the list is the primary one.
4. Curated items need a working `sourceUrl`, `applyUrl` or `donateUrl`.
5. Opportunities and causes get checked at least every 3 months, and closed opportunities are hidden automatically.
6. All submissions (young people and organisations) are reviewed and approved by us before they go live. Nothing auto-publishes.
7. Young people's personal contact details are never published.
