# Borgese Family Cookbook

A small, unofficial site for recipes worth texting someone. Each recipe has its own page, so a link like `/recipes/jesses-turkey-soup/` opens straight to that dish.

Live site: https://danteborgese.github.io/recipes/

## Local

```bash
npm install
npm test
npm run dev
```

The dev server includes the `/recipes/` base path. `npm run build` writes the static site to `dist/`.

## Add a recipe

Create one Markdown file in `src/content/recipes/`. The filename becomes the URL: `src/content/recipes/weeknight-beans.md` is served at `/recipes/weeknight-beans/`.

```yaml
---
title: Weeknight Beans
description: One or two sentences. This is the link-preview text.
summary: Shorter line for the home-page card.
order: 3
eyebrow: Weeknight
hero: poster
ogImage: og/home.jpg
ogImageAlt: Borgese Family Cookbook
ingredientGroups:
  - heading: You'll need
    items:
      - 2 cups dried beans
      - 1 onion, diced
sections:
  - heading: Cook
    steps:
      - title: Soak
        detail: Cover the beans with water and leave them overnight.
      - detail: Simmer until tender, then salt.
---

A short intro can live here, under the frontmatter. Leave it blank if the title says enough.
```

Useful fields:

| Field | What it does |
| --- | --- |
| `title`, `description` | Page title and the text in iMessage and other link previews |
| `summary` or `subtitle` | Card text. The card uses `summary`, then `subtitle`, then `description` |
| `titleLines` | Optional line breaks for a long title |
| `order` | Home-page order, smallest first |
| `hero` | `poster` for a typographic header, or `photo` |
| `badge` | Small label, such as `Gluten Free` |
| `ogImage` | Path inside `public/` for the link preview. Wide photos work best at 1200×630. A smaller photo can set `ogImageWidth` and `ogImageHeight` |
| `stats` | Short timing or temperature chips |
| `callout`, `links`, `ps`, `footnote` | A note, a source link, a postscript, and a footer note |
| `video`, `videoPoster` | Optional video placed above the ingredients. Paths are inside `public/`. Set `videoWidth` and `videoHeight` so the frame keeps its shape |

For a photo, put a JPEG in `public/images/` (strip the camera metadata first, so a phone photo does not publish a location) and set:

```yaml
hero: photo
image: images/weeknight-beans.jpg
imageAlt: What the picture shows
imageWidth: 1200
imageHeight: 1600
imagePosition: center 55%
```

`imagePosition` is the home-card focal point, written as a CSS `object-position`. Use it when a portrait photo would otherwise crop faces. Set `cardImage`, `cardImageAlt`, and `cardImagePosition` when the card should use a different photo than the hero.

A step can carry a small photo with `image`, `imageAlt`, `imageWidth`, and `imageHeight`. If the file is only a few hundred pixels wide, leave it at that size. The page will not stretch a hero wider than 480px when `imageWidth` is 520 or less.

### A recipe that scales

Jesse's soup scales from a 20 lb turkey. Give the page a `scaler` and write measured ingredients as objects. Strings stay fixed ("salt, to taste", "2 bay leaves").

```yaml
scaler:
  label: Turkey weight
  unit: lb
  base: 20
  options: [10, 20, 30]
ingredientGroups:
  - heading: For the Soup
    items:
      - amount: 1.5
        unit: sticks
        unitOne: stick
        name: butter
      - amount: 2
        name: onions, diced
        one: onion, diced
        whole: true
      - Salt, to taste
```

`whole: true` rounds to the nearest half. Without it, amounts render as kitchen fractions (½, ⅓, 1½). `one` and `unitOne` are the singular forms used at 1 and below. The page shows the base amounts without JavaScript, and the buttons update the list.

## Deploy

Pushes to `main` run `.github/workflows/pages.yml`, which builds the site and deploys it with GitHub Actions. The Pages source for the repo is GitHub Actions, not a branch.

No analytics and no cookies.
