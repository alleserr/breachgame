import { DEFAULT_TERMINAL_OPTIONS, NOISE_CHARS } from './constants'
import type { TerminalLine, TerminalOptions } from './types'
import { getRandomInt, pickRandom, shuffleArray } from '../utils/random'

const BASE_ADDRESS = 0xa1f0
const ADDRESS_STEP = 0x10

export function generateMemoryAddress(index: number): string {
  if (!Number.isInteger(index) || index < 0) {
    throw new Error('Address index must be a non-negative integer.')
  }

  return `0x${(BASE_ADDRESS + index * ADDRESS_STEP).toString(16).toUpperCase()}`
}

export function generateNoise(length: number): string {
  if (!Number.isInteger(length) || length < 0) {
    throw new Error('Noise length must be a non-negative integer.')
  }

  return Array.from({ length }, () => pickRandom(NOISE_CHARS)).join('')
}

export function generateTerminalLines(
  candidates: string[],
  options: TerminalOptions = DEFAULT_TERMINAL_OPTIONS,
): TerminalLine[] {
  const normalizedCandidates = candidates.map((candidate) => candidate.toUpperCase())
  const shuffledCandidates = shuffleArray(normalizedCandidates)
  const lineCount = Math.max(options.lineCount, shuffledCandidates.length)

  return Array.from({ length: lineCount }, (_, index) => {
    const word = shuffledCandidates[index]
    const address = generateMemoryAddress(index)

    if (!word) {
      return {
        address,
        segments: [
          {
            type: 'text',
            value: generateNoise(getRandomInt(options.minNoiseLength, options.maxNoiseLength) * 2),
          },
        ],
      }
    }

    return {
      address,
      segments: [
        {
          type: 'text',
          value: generateNoise(getRandomInt(options.minNoiseLength, options.maxNoiseLength)),
        },
        {
          type: 'word',
          value: word,
          disabled: false,
        },
        {
          type: 'text',
          value: generateNoise(getRandomInt(options.minNoiseLength, options.maxNoiseLength)),
        },
      ],
    }
  })
}
