export function getRandomInt(min: number, max: number): number {
  if (!Number.isInteger(min) || !Number.isInteger(max)) {
    throw new Error('Random bounds must be integers.')
  }

  if (max < min) {
    throw new Error('Random max must be greater than or equal to min.')
  }

  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function pickRandom<T>(items: T[]): T {
  if (items.length === 0) {
    throw new Error('Cannot pick a random item from an empty array.')
  }

  return items[getRandomInt(0, items.length - 1)]
}

export function shuffleArray<T>(items: T[]): T[] {
  const result = [...items]

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = getRandomInt(0, index)
    const current = result[index]
    result[index] = result[swapIndex]
    result[swapIndex] = current
  }

  return result
}
