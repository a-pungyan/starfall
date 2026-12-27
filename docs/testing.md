# Test strategy

## First exercise • eligibility

Andrea writes the first test. Put a Vitest case in tests/eligibility.test.ts and a temporary stub in src/core/eligibility.ts. Define a function taking candidate IDs and banned IDs, returning eligible IDs in the original order.

First fixture: candidates [12, 68, 34], bans [68]. Write the exact expected array before coding. A check that only asserts absence of 68 would also pass for a broken function that always returns an empty array.

1. Red · Start with a stub returning all candidates. Run npm.cmd test and confirm an assertion fails because the banned ID remains. A missing import does not count.
2. Green · Implement only enough to pass. Run again.
3. Refactor · Improve naming, test no bans, all banned, and input immutability. Add ally and enemy exclusions as new failing cases.

## Risk coverage

| Tool | Check |
|---|---|
| Vitest | Eligibility, alias ties, smoothing, rank order, empty data, stable destinations, no overlaps |
| Pytest | Deduplication, missing ranks, patch boundaries, pair counts, malformed outcomes |
| React Testing Library | Keyboard navigation, toggling bans, clearing a draft without losing favourites |
| Playwright | Select → assign → ban → reload → verify recovery. Check tooltip placement near edges. |
| Browser profiling | Compare 30 visible heroes against expanded groups. Record frame times, input delay and settlement time. |
| Manual review | Can a player find a counter quickly and explain why? Verify warning icons without colour, reduced motion and muted audio. |

Add CI checks after the first working test and before merging feature work. Report tests actually run, failures and untested risks.
