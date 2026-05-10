import { shuffleArray } from './random'

export function unique<T>(items: T[]): T[] {
  return [...new Set(items)]
}

export function sampleSize<T>(items: T[], count: number): T[] {
  if (!Number.isInteger(count) || count < 0) {
    throw new Error('Sample size must be a non-negative integer.')
  }

  const uniqueItems = unique(items)

  if (uniqueItems.length < count) {
    throw new Error(`Cannot sample ${count} unique items from ${uniqueItems.length} items.`)
  }

  return shuffleArray(uniqueItems).slice(0, count)
}
