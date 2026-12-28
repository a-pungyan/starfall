import { test, expect } from "vitest";
import { getEligibleHeroes } from "../src/core/eligibility";

test("excludes banned heroes", () => {
  // Arrange: prepare the inputs
    const candidates = [12,68,34]
    const banned = [68]
  // Act: execute the function
    const eligibleHeroes = getEligibleHeroes(candidates, banned)
  // Assert: check the output
    expect(eligibleHeroes).toEqual([12,34])
});

test("no heroes banned", () => {
    //Arrange
    const candidates = [12,68,34]
    const banned: number[] = []
    //Act
    const eligibleHeroes = getEligibleHeroes(candidates, banned)
    //Assert
    expect(eligibleHeroes).toEqual([12,68,34])
}
)

test("all candidates are banned", () => {
    const candidates = [12,68,34]
    const banned = [12,68,34]

    const eligibleHeroes = getEligibleHeroes(candidates,banned)

    expect(eligibleHeroes).toEqual([])
})

test("multiple heroes are banned", () => {
    const candidates = [12,68,34]
    const banned = [12,68]
    
    const eligibleHeroes = getEligibleHeroes(candidates,banned)

    expect(eligibleHeroes).toEqual([34])
})

test("no candidates exist", () => {
    const candidates: number[] = []
    const banned = [12,68,34]
    
    const eligibleHeroes = getEligibleHeroes(candidates,banned)

    expect(eligibleHeroes).toEqual([])
})

test("banned hero not candidate", () => {
    const candidates = [12,68,34]
    const banned = [11]
    
    const eligibleHeroes = getEligibleHeroes(candidates,banned)

    expect(eligibleHeroes).toEqual([12,68,34])
})

test("excludes already picked heroes", () => {
    //Arrange
    const candidates = [12,68,34,11,25]
    const banned = [68]
    const alliedPicks = [34]
    const enemyPicks = [25]
    //Act
    const eligibleHeroes = getEligibleHeroes(candidates,banned,alliedPicks,enemyPicks)

    //Assert
    expect(eligibleHeroes).toEqual([12,11])
})

test("no heroes picked by either team", () => {
    //Arrange
    const candidates = [12,68,34,11,25]
    const banned = [68]
    const alliedPicks: number[] = []
    const enemyPicks: number[] = []
    //Act
    const eligibleHeroes = getEligibleHeroes(candidates,banned,alliedPicks,enemyPicks)

    //Assert
    expect(eligibleHeroes).toEqual([12,34,11,25])
})

test("Multiple heroes picked", () => {
    //Arrange
    const candidates = [12,68,34,11,25]
    const banned = [68]
    const alliedPicks= [23,34]
    const enemyPicks= [11,25]
    //Act
    const eligibleHeroes = getEligibleHeroes(candidates,banned,alliedPicks,enemyPicks)

    //Assert
    expect(eligibleHeroes).toEqual([12])
})

test("Every candidate already picked", () => {
    //Arrange
    const candidates = [12,68,34,11,25]
    const banned: number[] = []
    const alliedPicks= [12,68,34]
    const enemyPicks= [11,25]
    //Act
    const eligibleHeroes = getEligibleHeroes(candidates,banned,alliedPicks,enemyPicks)

    //Assert
    expect(eligibleHeroes).toEqual([])
})

test("picked hero not in candidates array", () => {
    //Arrange
    const candidates = [12,68,34,11,25]
    const banned: number[] = []
    const alliedPicks= [26]
    const enemyPicks= [27]
    //Act
    const eligibleHeroes = getEligibleHeroes(candidates,banned,alliedPicks,enemyPicks)

    //Assert
    expect(eligibleHeroes).toEqual([12,68,34,11,25])
})