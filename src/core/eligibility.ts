export function getEligibleHeroes(candidates: number[],banned: number[]): number[] {
    return candidates.filter(heroId => !(banned.includes(heroId)));
}

