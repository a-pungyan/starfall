# Decision log • accepted direction

These are design decisions. Completion is tracked separately. When changing a choice, append the date, previous choice, new choice, reason and validation method.

## Experience

| Decision | Agreement and rationale |
|---|---|
| 01 | Draft first, study second. Immediate selection takes priority over animation. |
| 02A–C | Left = good with, right = countered by, bottom = good against. Show the strongest relationship in full colour and secondary appearances as floating ghosts. Neutral heroes stay in the directory after selection under decision 21. |
| 02D–F | Three rings for excellent, good and moderate. Fast chaotic waddles with occasional bumps and overshoot. Subtle asynchronous bouncing and blinking at rest. |
| 03–03B | Click replaces focus. Hover inspects. Shift-click toggles ally, Ctrl-click toggles enemy. Drag to either team. Show shortcut hints. |
| 03C | Preserve the three sections in team drafts and add five overall recommendations above them. |
| 04 | Counter strength 50%, safety 30%, synergy 20%. Validate on examples before trusting ranks. |
| 04A–B | Penalize hard counters. Keep a red glow and warning icon even in Top 5. Hover explains threats. Green and blue hover highlights are secondary to danger. |
| 05 | Statistics rank. Ability data grounds AI drafts. Curated corrections take precedence. Cache explanations before drafting. |
| 05A–D | Optional bracket and Steam personalization. Update weekly, label freshness. Prefer current patch, discount prior matches by change severity, then validate against outcomes. |
| 06–06B | Beginner language. Hover gives a memory cue and icons. Details explain the specific interaction and transferable principle. Clicking a mechanic tag highlights matching heroes. |
| 07–07D | Blue-hour floating forest meadow, three-quarter view near 60 degrees. Aim for 24×24 chibis with slight size variation. Reuse the same sprite at integer enlargement for inspection. |
| 07E–H | Waddle or float. Short cartoon pops with a concurrency cap and mute. Pixel fonts and icons, dark indigo, restrained lavender trim and softly glowing gold accents. |
| 07I–J | Persistent directory, navigation, role and attribute filters on left. Collapsible details on right. Bottom team slots. |

## Build and interactions

| Decision | Agreement and rationale |
|---|---|
| 08–09 | Learn by building a portfolio project in stages, with eventual public release. |
| 10–12 | React, TypeScript and Vite for UI. PixiJS for motion. Weekly Python processing and local browser scoring defer server costs. |
| 13–15 | Replaceable free-first providers. Normalize before combining 70% relative advantage and 30% win rate. Smooth sparse results and show confidence. |
| 16–17 | Local React state, shared Zustand store, PixiJS frame state and localStorage. Feature folders plus separate engine and core. |
| 18–19 | AI-assisted sprites from supplied references, human review, reusable motion presets. |
| 20–21A | Stable destinations, position memory and collision avoidance. Adapt spacing, rows and scale. Up to 3/3/4 per section, expandable. Never label a weak relationship strong to fill space. |
| 21B–C | Idle village of up to 30 favourites, recents and random picks. On selection retain shared sprites, pop exits, sparkle arrivals and illuminate rings concurrently. Target 500–800 ms. |
| 22–23 | Immediate outline. After 200 ms dim others, draw dotted line, hop and anchor a pixel speech bubble with gold name, colour cue, icons and reason. Cancel on exit. |
| 24 | Exact name, aliases including legacy names, partial and typo matches. Personal history breaks ties only. |
| 25 | Best overall, Best for me, My hero pool and Learning opportunities. Manual proficiency overrides optional inferred familiarity. |
| 26 | Multiple positions, strict or flexible filtering, draft-aware suggestions with manual corrections once data supports them. |
| 27–28 | Right-click or bulk bans, crossed-out directory, smoke exits and replacements. Auto-recovery only. No draft archive or sharing planned. |
| 29–30 | Risk-based TDD. Feature branches and conventional commits. Add CI with first tests. Andrea controls Git pushes. |
| 31–32 | Guided development, AI review, living documentation and a private learning journal. |
