# Content guide

How to add content so it appears on the site. Each item is one Markdown (`.md`) file. The part between the two `---` lines is the **frontmatter**: labelled fields the site reads. Everything below the second `---` is the body text, written normally.

The full list of allowed fields and tags is in `TAXONOMY.md`. If a file uses a wrong tag or misses a required field, `npm run build` stops and names the file and the field, so mistakes can't slip onto the live site.

**On the local preview** (`npm run dev`), any homepage piece still missing shows a pink dashed box saying what it is waiting for and which file to create. Those boxes never appear on the live site.

## Rules for every file

- **Dates** are written `YYYY-MM-DD`, e.g. `2026-10-28`.
- **`topics`**: 1 to 4 from this list, the main one first: `energy`, `water`, `blue-economy`, `nature`, `agrifood`, `circular-economy`, `built-environment`, `transport`, `industry`, `adaptation`, `policy`, `finance`, `philanthropy`, `careers`.
- **`regions`**: one or more of `global`, `europe`, `americas`, `asia`, `middle-east`, `global-south`.
- **Real facts only.** If you don't know a number, leave it out.
- **Photos:**
  - Put the file in `src/assets/photos/`, using the original from the phone or camera.
  - Point to it from the frontmatter with `image: ../../assets/photos/<file name>`.
  - Add `imageAlt:`, one sentence saying what the photo shows. It's required whenever there is an image.
- To hide a finished file without deleting it, add `draft: true`.

---

## Homepage hero photo

A photo for the top of the homepage, not tied to any project. Save it as **`src/assets/photos/hero.jpg`** (`.png` or `.webp` also work). It appears in the big box at the top automatically. The description screen readers hear is set in `src/components/home/Hero.astro` (`photoAlt`); tell Claude what the photo shows so it can be updated.

---

## Costi's profile (later: personal pages come after the climate content)

Create **`src/content/profiles/costi.md`**. It will fill the Our story page; the homepage "Who we are" section is hidden for now.

```yaml
---
title: Costi Poulios
summary: [One or two sentences about Costi, for search results and link previews.]
date: 2026-10-28
topics: [blue-economy]          # 1 to 4 topics Costi works on, main one first
regions: [global]
name: Costi
tagline: [One line on what Costi focuses on, shown on the homepage card.]
interests: [blue-economy, energy]
image: ../../assets/photos/costi.jpg
imageAlt: [What the photo shows, e.g. "Costi on a beach at sunset"]
links:
  instagram: [https://… — optional, delete this block if none]
---

[The longer profile text goes here. No ages.]
```


---

## Projects: for the Projects page, not the homepage

One file per project, e.g. **`src/content/projects/el-gouna.md`**. These aren't on the homepage; they'll fill the Projects page when we build it.

```yaml
---
title: [Project name]
summary: [One or two sentences: what it was and why.]
date: [YYYY-MM-DD it happened or started]
topics: [circular-economy]
regions: [middle-east]
status: completed                # planned, active, or completed
location: [Town, Country]
startDate: [YYYY-MM-DD]
people: [Costi]
partners: ["[Partner name, if any]"]
metrics:
  - "[Real result, e.g. 'Collected 47 kg of litter in one morning']"
image: ../../assets/photos/[photo-name].jpg
imageAlt: [What the photo shows]
---

[The case study: what, where, why, what happened, what's next.]
```

---

## "What we're reading": one Learn, one Library, and one Feed item

The homepage shows the newest item from each folder. Items with `featured: true` go first.

**Learn explainer**, in `src/content/explainers/<short-name>.md`:

```yaml
---
title: [Explainer title]
summary: [One or two sentences.]
date: 2026-10-28
topics: [water]
regions: [global]
level: beginner
readingTime: 5
---

[The explainer text.]
```

**Learn explainer from someone else's PDF** (like 2150's Climate 101): put the PDF in `public/learn/`, then add these to the explainer's frontmatter. The card shows the PDF in a viewer, with an "Open the PDF" link, and credits the publisher.

```yaml
source: '2150'                     # who published it (quote it if it's only a number)
sourceUrl: https://www.2150.vc     # their website
pdf: /learn/2150-climate-101.pdf   # the file you put in public/learn/
pages: 14
```

**Library item**, in `src/content/library/<short-name>.md`:

```yaml
---
title: [Report or book title]
summary: [Why it matters, in our words.]
date: 2026-10-28
topics: [energy]
regions: [global]
commentary: [Our take, optional]
format: report
source: [Publisher, e.g. IPCC]
sourceUrl: https://…
level: intermediate
---
```

`format` is one of `report`, `paper`, `book`, `video`, `podcast`, `data`, `newsletter`. For a video or podcast, add `duration:` in minutes (e.g. `duration: 19`). On the Library page, items are grouped by format (Newsletters, Videos, …); newsletter cards get a Subscribe link.

**Feed item**, in `src/content/feed/<short-name>.md`:

```yaml
---
title: [Headline]
summary: [Our take on the story.]
date: 2026-10-28
topics: [policy]
regions: [europe]
format: news
source: [Outlet, e.g. Carbon Brief]
sourceUrl: https://…
---
```

`format` is one of `news`, `article`, `announcement`, `event`. Items less than two weeks old get a pink "new" label.

---

## Newsletter

Connected: `substackUrl` in **`src/navigation.ts`** is set to `https://pouliosbrothers.substack.com`. The "Get the digest" form sends people to our Substack sign-up page with their email already filled in, and they confirm there.

---

## Checking your work

1. Run `npm run dev` and open http://localhost:4321. Pink boxes show what's still missing.
2. Run `npm run build`. If it stops, it names the file and the field to fix.
3. Ask Claude to review and commit once it all looks right.
