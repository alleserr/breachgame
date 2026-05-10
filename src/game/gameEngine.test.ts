import { describe, expect, it, vi } from 'vitest'
import { createNewGame, selectWord } from './gameEngine'
import { DIFFICULTY_CONFIG_BY_ID } from './constants'

describe('gameEngine', () => {
  it('creates a valid game for the selected difficulty', () => {
    const state = createNewGame('normal')
    const config = DIFFICULTY_CONFIG_BY_ID.normal

    expect(state.status).toBe('playing')
    expect(state.attempts).toEqual([])
    expect(state.maxAttempts).toBe(config.maxAttempts)
    expect(state.candidates).toHaveLength(config.candidateCount)
    expect(state.candidates).toContain(state.password)
    expect(state.candidates.every((candidate) => candidate.length === config.wordLength)).toBe(true)
    expect(state.terminalLines.length).toBeGreaterThanOrEqual(config.candidateCount)
  })

  it('records a wrong guess without mutating the previous state', () => {
    const state = createNewGame('easy')
    const wrongWord = state.candidates.find((candidate) => candidate !== state.password)

    expect(wrongWord).toBeDefined()

    const nextState = selectWord(state, wrongWord ?? '')

    expect(nextState).not.toBe(state)
    expect(state.attempts).toHaveLength(0)
    expect(nextState.status).toBe('playing')
    expect(nextState.attempts).toHaveLength(1)
    expect(nextState.attempts[0].word).toBe(wrongWord)
    expect(nextState.attempts[0].isCorrect).toBe(false)
  })

  it('moves to won after selecting the password', () => {
    const state = createNewGame('normal')
    const nextState = selectWord(state, state.password)

    expect(nextState.status).toBe('won')
    expect(nextState.attempts.at(-1)?.isCorrect).toBe(true)
    expect(nextState.attempts.at(-1)?.likeness).toBe(state.password.length)
  })

  it('moves to lost after the last wrong attempt and ignores later clicks', () => {
    const state = createNewGame('expert')
    const wrongWords = state.candidates
      .filter((candidate) => candidate !== state.password)
      .slice(0, state.maxAttempts)
    const lostState = wrongWords.reduce(selectWord, state)
    const afterEndState = selectWord(lostState, state.password)

    expect(lostState.status).toBe('lost')
    expect(lostState.attempts).toHaveLength(state.maxAttempts)
    expect(afterEndState).toBe(lostState)
  })

  it('ignores duplicate guesses', () => {
    vi.spyOn(Date, 'now').mockReturnValue(100)
    const state = createNewGame('easy')
    const wrongWord = state.candidates.find((candidate) => candidate !== state.password) ?? ''
    const nextState = selectWord(state, wrongWord)
    const duplicateState = selectWord(nextState, wrongWord)

    expect(duplicateState).toBe(nextState)
    expect(duplicateState.attempts).toHaveLength(1)

    vi.restoreAllMocks()
  })
})
