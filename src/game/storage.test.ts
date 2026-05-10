import { beforeEach, describe, expect, it } from 'vitest'
import {
  loadStats,
  saveStats,
  statsStorageKey,
  updateStatsAfterLoss,
  updateStatsAfterWin,
} from './storage'

class MemoryStorage implements Storage {
  private readonly data = new Map<string, string>()

  get length() {
    return this.data.size
  }

  clear(): void {
    this.data.clear()
  }

  getItem(key: string): string | null {
    return this.data.get(key) ?? null
  }

  key(index: number): string | null {
    return [...this.data.keys()][index] ?? null
  }

  removeItem(key: string): void {
    this.data.delete(key)
  }

  setItem(key: string, value: string): void {
    this.data.set(key, value)
  }
}

describe('storage', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: new MemoryStorage(),
      configurable: true,
    })
  })

  it('returns default stats for empty or broken storage', () => {
    expect(loadStats()).toEqual({
      wins: 0,
      losses: 0,
      currentStreak: 0,
      bestStreak: 0,
    })

    localStorage.setItem(statsStorageKey, '{broken')

    expect(loadStats()).toEqual({
      wins: 0,
      losses: 0,
      currentStreak: 0,
      bestStreak: 0,
    })
  })

  it('saves and loads valid stats', () => {
    const stats = {
      wins: 2,
      losses: 1,
      currentStreak: 2,
      bestStreak: 3,
    }

    saveStats(stats)

    expect(loadStats()).toEqual(stats)
  })

  it('updates win and loss stats immutably', () => {
    const stats = {
      wins: 1,
      losses: 2,
      currentStreak: 1,
      bestStreak: 1,
    }

    expect(updateStatsAfterWin(stats)).toEqual({
      wins: 2,
      losses: 2,
      currentStreak: 2,
      bestStreak: 2,
    })

    expect(updateStatsAfterLoss(stats)).toEqual({
      wins: 1,
      losses: 3,
      currentStreak: 0,
      bestStreak: 1,
    })

    expect(stats).toEqual({
      wins: 1,
      losses: 2,
      currentStreak: 1,
      bestStreak: 1,
    })
  })
})
