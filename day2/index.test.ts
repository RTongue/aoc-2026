import { describe, expect, it } from 'vitest'
import { solvePartOne, solvePartTwo, rearrange, getDistance } from './solve'

describe('Day 2', () => {
  describe('part one', () => {
    it('solves for example input 1 - obbvb', () => {
      const answer = solvePartOne(`obbvb`)
      expect(answer).toEqual(16)
    })

    it('solves for example input 2 - roygbv', () => {
      const answer = solvePartOne('roygbv')
      expect(answer).toEqual(11)
    })

    it('solves for example input 3 - vbgyor', () => {
      const answer = solvePartOne('vbgyor')
      expect(answer).toEqual(30)
    })

    it('solves for example input 4 - vvvvvv', () => {
      const answer = solvePartOne('vvvvvv')
      expect(answer).toEqual(35)
    }) 
  })

  describe('part two', () => {
    it('has a helper to get distance', () => {
      const distance = getDistance(0, 'r')
      expect(distance).toEqual(6)
    })

    it('has a helper to optimize instructions', () => {
      const optimized = rearrange('rybryb')
      expect(optimized).toEqual('rrbbyy')
    })

    it('solves for example input 1 rybryb', () => {
      const answer = solvePartTwo(`rybryb`)
      expect(answer).toEqual(32)
    })

    it('solves for example input 2 vrvbvg', () => {
      const answer = solvePartTwo(`vrvbvg`)
      expect(answer).toEqual(33)
    })

    it('solves for example input 3 groovyyoyo', () => {
      const answer = solvePartTwo(`groovyyoyo`)
      expect(answer).toEqual(55)
    })

    it('solves for example input 4 roygbvroygbvroygbv', () => {
      const answer = solvePartTwo(`roygbvroygbvroygbv`)
      expect(answer).toEqual(103)
    })
  })
})
