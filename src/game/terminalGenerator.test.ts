import { describe, expect, it } from 'vitest'
import { generateMemoryAddress, generateNoise, generateTerminalLines } from './terminalGenerator'

describe('terminalGenerator', () => {
  it('generates uppercase hex addresses with a 0x10 step', () => {
    expect(generateMemoryAddress(0)).toBe('0xA1F0')
    expect(generateMemoryAddress(1)).toBe('0xA200')
    expect(generateMemoryAddress(2)).toBe('0xA210')
  })

  it('generates noise with the requested length', () => {
    expect(generateNoise(12)).toHaveLength(12)
  })

  it('places each candidate as a distinct word segment exactly once', () => {
    const candidates = ['STONE', 'PLANT', 'CRANE', 'SHARE']
    const lines = generateTerminalLines(candidates, {
      lineCount: candidates.length,
      minNoiseLength: 2,
      maxNoiseLength: 4,
    })
    const words = lines.flatMap((line) =>
      line.segments.flatMap((segment) => (segment.type === 'word' ? [segment.value] : [])),
    )

    expect(lines).toHaveLength(candidates.length)
    expect(words.sort()).toEqual([...candidates].sort())
    expect(new Set(words).size).toBe(candidates.length)
    expect(lines.every((line) => /^0x[A-F0-9]+$/.test(line.address))).toBe(true)
  })
})
