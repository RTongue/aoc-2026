import { describe, expect, it } from 'vitest'
import { solvePartOne, solvePartTwo } from './solve'

describe('Day 1', () => {
  describe('part one', () => {
    it('solves for example input', () => {
      const answer = solvePartOne(`57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`)
      expect(answer).toEqual(186276)
    })
  })

  describe('part two', () => {
    it('solves for example input', () => {
      const answer = solvePartTwo(`57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`)
      expect(answer).toEqual(193050)
    })
  })
})
