# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal Slay the Spire guide site in Traditional Chinese: play guides for all four characters, event advice, elite/boss strategy. Covers **StS1 only**. Static Astro site, no backend; content is Markdown in the repo.

## Commands

Astro 7 needs Node >= 22.23.4; run `nvm use` first (the machine's default Node may be older).

```sh
npm run dev                        # http://localhost:4321/sts-guide/
npm run check                      # type-check .astro/.ts and content schemas
npm test                           # all unit tests (node --test, runs .ts directly)
node --test tests/odds.test.ts     # one file; add --test-name-pattern='both' for one test
npm run build && npm run check:links   # check:links reads dist/, so build first
```

Pushing to `main` runs all of these and deploys to GitHub Pages (`.github/workflows/deploy.yml`).

## Architecture

- `src/content.config.ts` defines three collections with strict zod schemas, so an unknown or missing frontmatter field fails the build. `events` and `enemies` keep facts (options, HP, moves, `advice`) in frontmatter and strategy in the body; pages in `src/pages/` render the frontmatter as tables and then the body. Adding a file to a collection is enough to publish it: detail pages, lists and home-page counts are generated.
- `src/lib/characters.ts` lists the playable characters; the nav, home page and `src/pages/[character]/` routes come from it, with guides in `src/content/guides/<id>/`.
- Interactive widgets are custom elements inside `.astro` components with plain TypeScript, no UI framework. Guides that embed one are `.mdx`; everything else is `.md`. Widget state goes through `src/lib/store.ts` (localStorage).
- `src/lib/odds.ts` holds the draw-probability maths, separate from the component so it can be tested. `src/lib/stages.ts` feeds both the calculator presets and the stage bars.

## Links

The site is served under `/sts-guide/` with trailing slashes. In `.astro` files build links with `url()` from `src/lib/url.ts`. In Markdown use links relative to the page URL, not the file: from any event, enemy or guide page, `../../enemies/hexaghost/` or `../sibling/`. Root-relative links (`/events/…`) break in production.

## Content conventions

- Card, relic, event and enemy names stay in English. `zh` is optional: set it only when the Chinese name is known, never invent a translation.
- Numbers come from slaythespire.wiki.gg; `wiki` is that page's title and becomes the source link. Its API rate-limits quickly, so batch titles in one `action=query` request.
- Ascension changes are written inline: `14 傷害（A3：16）`. Enemy `hp.high` means A8+ for elites and A9+ for bosses.
- Wiki text is CC BY-SA: restate facts in our own words, and do not copy prose or game images.
- Character sections are `## 戰士`, `## 獵手`, `## 機器人`, `## 觀者`, in that order, after the general text (`## 通用打法` for enemies). Add one only when that character plays it differently; don't pad. Keep `advice` valid for every character. Event pages state the conclusion and link to the character's relics guide, which holds the pick counts. Strategy is general player wisdom, not verified data, so don't present it as fact.
