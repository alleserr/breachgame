import {
  DEFAULT_DIFFICULTY,
  DEFAULT_TERMINAL_OPTIONS,
  DIFFICULTY_CONFIG_BY_ID,
} from './constants'
import { calculateLikeness, isCorrectGuess } from './scoring'
import { generateTerminalLines } from './terminalGenerator'
import type { Difficulty, GameState, GameStatus, TerminalLine } from './types'
import { WORDS_BY_LENGTH } from './wordLists'
import { sampleSize } from '../utils/array'
import { pickRandom } from '../utils/random'

function getDifficultyConfig(difficulty: Difficulty) {
  return DIFFICULTY_CONFIG_BY_ID[difficulty] ?? DIFFICULTY_CONFIG_BY_ID[DEFAULT_DIFFICULTY]
}

function setTerminalWordsDisabled(
  terminalLines: TerminalLine[],
  selectedWords: string[],
  disableAll: boolean,
): TerminalLine[] {
  const selectedWordSet = new Set(selectedWords.map((word) => word.toUpperCase()))

  return terminalLines.map((line) => ({
    ...line,
    segments: line.segments.map((segment) => {
      if (segment.type === 'text') {
        return segment
      }

      return {
        ...segment,
        disabled: disableAll || selectedWordSet.has(segment.value),
      }
    }),
  }))
}

export function createIdleGame(difficulty: Difficulty = DEFAULT_DIFFICULTY): GameState {
  const config = getDifficultyConfig(difficulty)

  return {
    status: 'idle',
    difficulty: config.id,
    password: '',
    candidates: [],
    terminalLines: [],
    attempts: [],
    maxAttempts: config.maxAttempts,
  }
}

export function createNewGame(difficulty: Difficulty): GameState {
  const config = getDifficultyConfig(difficulty)
  const availableWords = WORDS_BY_LENGTH[config.wordLength] ?? []
  const candidates = sampleSize(availableWords, config.candidateCount).map((word) =>
    word.toUpperCase(),
  )
  const password = pickRandom(candidates)

  if (!candidates.every((candidate) => candidate.length === config.wordLength)) {
    throw new Error(`Word list for ${config.label} contains words with invalid length.`)
  }

  return {
    status: 'playing',
    difficulty: config.id,
    password,
    candidates,
    terminalLines: generateTerminalLines(candidates, {
      ...DEFAULT_TERMINAL_OPTIONS,
      lineCount: config.candidateCount + 6,
    }),
    attempts: [],
    maxAttempts: config.maxAttempts,
  }
}

export function resetGame(difficulty: Difficulty): GameState {
  return createIdleGame(difficulty)
}

export function selectWord(state: GameState, word: string): GameState {
  if (state.status !== 'playing') {
    return state
  }

  const selectedWord = word.toUpperCase()

  if (!state.candidates.includes(selectedWord)) {
    return state
  }

  if (state.attempts.some((attempt) => attempt.word === selectedWord)) {
    return state
  }

  const likeness = calculateLikeness(state.password, selectedWord)
  const isCorrect = isCorrectGuess(state.password, selectedWord)
  const attempts = [
    ...state.attempts,
    {
      word: selectedWord,
      likeness,
      maxLikeness: state.password.length,
      isCorrect,
      createdAt: Date.now(),
    },
  ]
  const status: GameStatus = isCorrect
    ? 'won'
    : attempts.length >= state.maxAttempts
      ? 'lost'
      : 'playing'

  return {
    ...state,
    status,
    attempts,
    terminalLines: setTerminalWordsDisabled(
      state.terminalLines,
      attempts.map((attempt) => attempt.word),
      status !== 'playing',
    ),
  }
}
