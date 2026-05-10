import { DEFAULT_STATS } from './constants'
import type { GameStats } from './types'

const STATS_STORAGE_KEY = 'terminal-breach:stats'

function getStorage(): Storage | null {
  try {
    return globalThis.localStorage ?? null
  } catch {
    return null
  }
}

function isGameStats(value: unknown): value is GameStats {
  if (!value || typeof value !== 'object') {
    return false
  }

  const stats = value as Partial<GameStats>

  return (
    Number.isInteger(stats.wins) &&
    Number.isInteger(stats.losses) &&
    Number.isInteger(stats.currentStreak) &&
    Number.isInteger(stats.bestStreak) &&
    Number(stats.wins) >= 0 &&
    Number(stats.losses) >= 0 &&
    Number(stats.currentStreak) >= 0 &&
    Number(stats.bestStreak) >= 0
  )
}

export function loadStats(): GameStats {
  const storage = getStorage()

  if (!storage) {
    return { ...DEFAULT_STATS }
  }

  try {
    const rawStats = storage.getItem(STATS_STORAGE_KEY)

    if (!rawStats) {
      return { ...DEFAULT_STATS }
    }

    const parsedStats: unknown = JSON.parse(rawStats)
    return isGameStats(parsedStats) ? { ...parsedStats } : { ...DEFAULT_STATS }
  } catch {
    return { ...DEFAULT_STATS }
  }
}

export function saveStats(stats: GameStats): void {
  const storage = getStorage()

  if (!storage) {
    return
  }

  try {
    storage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats))
  } catch {
    // Statistics are nice to have; storage failures should not break a round.
  }
}

export function updateStatsAfterWin(stats: GameStats): GameStats {
  const currentStreak = stats.currentStreak + 1

  return {
    wins: stats.wins + 1,
    losses: stats.losses,
    currentStreak,
    bestStreak: Math.max(stats.bestStreak, currentStreak),
  }
}

export function updateStatsAfterLoss(stats: GameStats): GameStats {
  return {
    wins: stats.wins,
    losses: stats.losses + 1,
    currentStreak: 0,
    bestStreak: stats.bestStreak,
  }
}

export const statsStorageKey = STATS_STORAGE_KEY
