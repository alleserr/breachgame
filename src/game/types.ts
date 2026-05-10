export type Difficulty = 'easy' | 'normal' | 'hard' | 'expert'

export interface DifficultyConfig {
  id: Difficulty
  label: string
  wordLength: number
  candidateCount: number
  maxAttempts: number
}

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost'

export interface GameState {
  status: GameStatus
  difficulty: Difficulty
  password: string
  candidates: string[]
  terminalLines: TerminalLine[]
  attempts: Attempt[]
  maxAttempts: number
}

export interface TerminalLine {
  address: string
  segments: TerminalSegment[]
}

export type TerminalSegment =
  | {
      type: 'text'
      value: string
    }
  | {
      type: 'word'
      value: string
      disabled: boolean
    }

export interface Attempt {
  word: string
  likeness: number
  maxLikeness: number
  isCorrect: boolean
  createdAt: number
}

export interface GameStats {
  wins: number
  losses: number
  currentStreak: number
  bestStreak: number
}

export interface TerminalOptions {
  lineCount: number
  minNoiseLength: number
  maxNoiseLength: number
}
