import { describe, expect, it } from 'vitest'
import { solvePartOne, solvePartTwo } from './solve'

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
    it('solves for example input', () => {
      const answer = solvePartTwo(``)
      expect(answer).toEqual(0)
    })
  })
})
