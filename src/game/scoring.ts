function normalizeWord(word: string): string {
  return word.trim().toUpperCase()
}

export function calculateLikeness(password: string, guess: string): number {
  const normalizedPassword = normalizeWord(password)
  const normalizedGuess = normalizeWord(guess)

  if (normalizedPassword.length !== normalizedGuess.length) {
    throw new Error('Password and guess must have the same length.')
  }

  return [...normalizedPassword].reduce((likeness, character, index) => {
    return character === normalizedGuess[index] ? likeness + 1 : likeness
  }, 0)
}

export function isCorrectGuess(password: string, guess: string): boolean {
  return normalizeWord(password) === normalizeWord(guess)
}
