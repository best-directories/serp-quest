# SERP QUEST — 16-Bit Pixel-Art SEO Learning RPG

**Play free in browser:** https://best-directories.github.io/serp-quest/

Climb from **Page 10 Cavern** to **Rank #1 Citadel** in a hand-crafted 16-bit SNES/GBA-inspired pixel-art RPG that teaches practical, modern SEO and AI search optimization through turn-based boss battles.

![SERP QUEST Banner](./press-kit/banner-1280x720.png)

## What You Battle (5 Worlds, 5 Bosses, 40 Real-World Questions)

1. **World 1 — Page 10 Cavern** (*Crawlability & Technical SEO*) — Boss: **Duplicate Slime**
   `robots.txt` vs `meta noindex`, `301` vs `302`, canonical hints, XML sitemaps, JS rendering, `404` vs `410`, crawl budget traps.
2. **World 2 — Orphan Hollow** (*On-Page & Semantic Craft*) — Boss: **Orphan Specter**
   Orphan pages, search intent matching, clean H1/H2/H3 outlines, meta CTR, keyword cannibalization, descriptive internal anchors, thin content myths.
3. **World 3 — Forge of Vitals** (*Core Web Vitals & Architecture*) — Boss: **Core Web Vitals Golem**
   INP (replacing FID), hero LCP `fetchpriority`, CLS prevention, faceted navigation crawl traps, programmatic SEO vs doorway spam, mobile-first indexing.
4. **World 4 — Schema Spire** (*Structured Data & GEO / AI Search*) — Boss: **Crawl-Budget Dragon**
   JSON-LD `SoftwareApplication` / `BreadcrumbList` / `Organization.sameAs`, visible-content rules, GEO citable data, `/llms.txt`, entity co-citations.
5. **World 5 — Rank #1 Citadel** (*Backlinks, Authority & SERP Mastery*) — Boss: **The Algorithm Boss**
   Referring domains vs sitewide links, `rel="sponsored"` / `ugc` / `nofollow`, natural anchor profiles, linkable assets, disavow restraint, DR vs real signals.

## Features

- **Pure 16-Bit Pixel Engine (`480x270` logical canvas)**: Hand-plotted pixel sprites, custom proportional `5x7` bitmap font, animated parallax battle arenas, hit flashes, screen shake, floating damage numbers, and pixel confetti.
- **100% Self-Contained & Offline**: Zero external CDN scripts, fonts, or audio assets. Runs cleanly inside sandboxed HTML5 game portals (itch.io, GameJolt, Newgrounds) and GitHub Pages.
- **Synthesized Chiptune WebAudio**: Original looping Overworld, Battle, and Victory tracks plus retro SFX (muted until first gesture, toggle with `M`).
- **Tactical RPG Quiz Mechanics**: 3+ streak **Critical Hits**, **50/50 Prune** (`F`), **Field Hint** (`H`), a parchment **Field Note** after every question, an unlockable **SEO Field Codex**, **Endless Arcade Mode**, and an instant downloadable **960x540 Pixel Rank Certificate PNG**.

## Controls

- `1`–`4` or **Mouse / Touch**: Pick answer
- `F`: Use **50/50 Prune** lifeline (eliminates two wrong options)
- `H`: Open **Field Hint** crawl log
- `Arrow Keys` / `WASD` + `Enter`: Navigate menus, world map, and choices
- `M`: Toggle chiptune audio
- `Esc`: Return to World Map / Title / Close modal

## Local Development & Build

```bash
# Bundle dist/ and generate seo-pixel-quest-html5.zip (index.html at zip root)
npm run build

# Run headless Chromium playtest + zero-error / zero-external-request verification + screenshots
npm run verify

# Render pixel-art cover (630x500) and banner (1280x720) directly from the sprite engine
npm run presskit
```

## Credits & Resources

Built by [SaaSCity.io](https://saascity.io) — an interactive city map and launch directory for SaaS and AI tools.

- [Free SaaS & SEO Tools](https://saascity.io/free-tools) — Domain Rating checker, robots.txt generator, LLM pricing & founder calculators
- [Directory Submission Skill](https://saascity.io/agent-directory-submission-skill) — open guides and verified launch directory maps
- [Best Directories for SEO](https://saascity.io/best-directories-for-seo) — audited SaaS & SEO launch directories benchmarked by live Domain Rating

## License

MIT License — see [LICENSE](./LICENSE).
