import { describe, expect, it } from 'vitest'
import { calculateLikeness, isCorrectGuess } from './scoring'

describe('scoring', () => {
  it('counts only letters in the same position', () => {
    expect(calculateLikeness('STONE', 'STONE')).toBe(5)
    expect(calculateLikeness('STONE', 'STARE')).toBe(3)
    expect(calculateLikeness('CRANE', 'BLOOM')).toBe(0)
    expect(calculateLikeness('PLANT', 'PLANE')).toBe(4)
    expect(calculateLikeness('ABCD', 'ABXY')).toBe(2)
  })

  it('compares guesses case-insensitively', () => {
    expect(isCorrectGuess('stone', 'STONE')).toBe(true)
    expect(calculateLikeness('stone', 'STARE')).toBe(3)
  })

  it('throws for words with different lengths', () => {
    expect(() => calculateLikeness('STONE', 'STONES')).toThrow(
      'Password and guess must have the same length.',
    )
  })
})
