import type { Difficulty, DifficultyConfig, GameStats, TerminalOptions } from './types'

export const DEFAULT_DIFFICULTY: Difficulty = 'normal'

export const DIFFICULTY_CONFIGS: DifficultyConfig[] = [
  {
    id: 'easy',
    label: 'Easy',
    wordLength: 4,
    candidateCount: 8,
    maxAttempts: 5,
  },
  {
    id: 'normal',
    label: 'Normal',
    wordLength: 5,
    candidateCount: 10,
    maxAttempts: 4,
  },
  {
    id: 'hard',
    label: 'Hard',
    wordLength: 6,
    candidateCount: 12,
    maxAttempts: 4,
  },
  {
    id: 'expert',
    label: 'Expert',
    wordLength: 7,
    candidateCount: 14,
    maxAttempts: 3,
  },
]

export const DIFFICULTY_CONFIG_BY_ID = DIFFICULTY_CONFIGS.reduce(
  (configById, config) => ({
    ...configById,
    [config.id]: config,
  }),
  {} as Record<Difficulty, DifficultyConfig>,
)

export const DEFAULT_STATS: GameStats = {
  wins: 0,
  losses: 0,
  currentStreak: 0,
  bestStreak: 0,
}

export const DEFAULT_TERMINAL_OPTIONS: TerminalOptions = {
  lineCount: 0,
  minNoiseLength: 5,
  maxNoiseLength: 11,
}

export const NOISE_CHARS = [
  '!',
  '@',
  '#',
  '$',
  '%',
  '^',
  '&',
  '*',
  '(',
  ')',
  '-',
  '_',
  '+',
  '=',
  '{',
  '}',
  '[',
  ']',
  '<',
  '>',
  '?',
  '/',
  '|',
  '\\',
  ':',
  ';',
  '~',
]
