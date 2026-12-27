# Architecture and open decisions

## ADR 1 • Keep rendering separate

The map needs continuous motion while the directory changes infrequently. React owns controls and local input. Zustand stores hero IDs, draft and filters. Pure core selectors calculate eligibility and scores. PixiJS consumes a layout snapshot and animates it without writing frame coordinates into React. This adds an integration boundary but lets us test ranking without a browser.

Proposed folders: src/features for directory, drafting and map UI, src/core for scoring and search, src/engine for placement and movement, src/shared for common UI, src/assets for approved artwork, scripts for Python and tests for cross-feature checks. Create them as needed.

## ADR 2 • Weekly snapshots

Python provider adapter → validated match records → pair aggregates → versioned JSON → browser. Local calculation allows instant draft changes. Weekly updates sacrifice freshness. Keep credentials outside the client. Add a backend only when accounts or protected data require one.

### Proposed contracts

| Record | Required information |
|---|---|
| Hero | Stable ID, display name, aliases, sprite key, movement, scale |
| Match | Source, match ID, start time, patch if known, bracket if known, mode, two rosters, outcome |
| Pair | Hero IDs, ally or opponent, perspective, bracket, patch, games, wins, baseline rates, freshness |
| Draft | Schema version, focus ID, ally IDs, enemy IDs, banned IDs, positions, recommendation mode |
| Explanation | Pair, mechanic tags, ability IDs, summary, principle, advice, source, patch and review state |

Keep long external match IDs as strings. Validate team uniqueness, roster IDs and outcomes. Ignore corrupt saved state safely. Store preferences separately so New Draft cannot erase them.

### Data feasibility gate

Investigate OpenDota public matches first and STRATZ second. Check access, attribution, quotas, redistribution and historical coverage. Inspect actual samples for ordinary unranked play. Record missing ranks separately. Verify both lineups and winner before counting pairs. Deduplicate matches. A complete 5v5 match has 20 unordered allied pairs and 25 opposing pairs before adding reverse perspectives. Never silently substitute pro results for unranked games.

### Proposed scoring sequence

1. Filter eligible heroes before scoring. Aggregate games by patch and bracket. Weight prior evidence less after relevant changes.
2. Smooth observed win rate with (wins + prior strength × baseline) / (games + prior strength). Rates use 0–1. The earlier 100-match prior was illustrative.
3. Compare smoothed performance with baseline. Put relative advantage and raw rate on comparable scales. Blend 70% advantage and 30% raw rate. Validate how much sparse raw rates can distort this blend.
4. Combine 50% counter strength, 30% safety and 20% synergy. Test a severe-threat penalty separately. Avoid penalizing the same bad matchup three times.
5. Apply mode and position rules. Preserve danger indicators and display sample reliability. Never interpret missing data as a verified neutral matchup.

Open decisions include normalization, prior strength, confidence thresholds, absent ally or enemy components, threat penalties, ring cutoffs and ghost slot counting. Record examples before locking these. No live ranking claims until validated.
