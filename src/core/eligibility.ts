export function getEligibleHeroes(candidates: number[], banned: number[], alliedPicks: number[] = [], enemyPicks: number[] = []): number[] {
    return candidates.filter(heroId => !((banned.includes(heroId)) && alliedPicks.includes(heroId) && enemyPicks.includes(heroId)));
}

