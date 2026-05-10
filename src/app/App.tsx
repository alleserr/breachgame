import { useState } from 'react'
import AttemptLog from '../components/AttemptLog/AttemptLog'
import DifficultySelector from '../components/DifficultySelector/DifficultySelector'
import GameStatusPanel from '../components/GameStatusPanel/GameStatusPanel'
import TerminalScreen from '../components/TerminalScreen/TerminalScreen'
import { DEFAULT_DIFFICULTY, DIFFICULTY_CONFIG_BY_ID } from '../game/constants'
import { createIdleGame, createNewGame, selectWord } from '../game/gameEngine'
import {
  loadStats,
  saveStats,
  updateStatsAfterLoss,
  updateStatsAfterWin,
} from '../game/storage'
import type { Difficulty, GameStats } from '../game/types'
import './App.css'

function App() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY)
  const [gameState, setGameState] = useState(() => createIdleGame(DEFAULT_DIFFICULTY))
  const [stats, setStats] = useState<GameStats>(() => loadStats())
  const [error, setError] = useState('')

  const selectedWords = gameState.attempts.map((attempt) => attempt.word)
  const attemptsLeft = Math.max(gameState.maxAttempts - gameState.attempts.length, 0)
  const isPlaying = gameState.status === 'playing'
  const selectedConfig = DIFFICULTY_CONFIG_BY_ID[selectedDifficulty]

  function persistStats(nextStats: GameStats): GameStats {
    saveStats(nextStats)
    return nextStats
  }

  function handleDifficultyChange(difficulty: Difficulty) {
    if (isPlaying) {
      return
    }

    setError('')
    setSelectedDifficulty(difficulty)
    setGameState(createIdleGame(difficulty))
  }

  function handleNewGame() {
    try {
      setError('')
      setGameState(createNewGame(selectedDifficulty))
    } catch (gameError) {
      setError(gameError instanceof Error ? gameError.message : 'Unable to create a new game.')
    }
  }

  function handleWordSelect(word: string) {
    const nextState = selectWord(gameState, word)

    if (nextState === gameState) {
      return
    }

    setGameState(nextState)

    if (gameState.status === 'playing' && nextState.status === 'won') {
      setStats((currentStats) => persistStats(updateStatsAfterWin(currentStats)))
    }

    if (gameState.status === 'playing' && nextState.status === 'lost') {
      setStats((currentStats) => persistStats(updateStatsAfterLoss(currentStats)))
    }
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-header__node">LOCAL ACCESS NODE // {selectedConfig.label.toUpperCase()}</p>
          <h1>TERMINAL BREACH</h1>
        </div>
        <button type="button" className="app-header__action" onClick={handleNewGame}>
          New Game
        </button>
      </header>

      <section className="control-strip" aria-label="Game controls">
        <DifficultySelector
          value={selectedDifficulty}
          disabled={isPlaying}
          onChange={handleDifficultyChange}
        />
      </section>

      {error ? <p className="app-error" role="alert">{error}</p> : null}

      <section className="game-grid">
        <TerminalScreen
          lines={gameState.terminalLines}
          selectedWords={selectedWords}
          disabled={gameState.status !== 'playing'}
          onWordSelect={handleWordSelect}
        />

        <aside className="side-panel">
          <GameStatusPanel
            status={gameState.status}
            attemptsLeft={attemptsLeft}
            maxAttempts={gameState.maxAttempts}
            password={gameState.status === 'lost' ? gameState.password : undefined}
            stats={stats}
          />
          <AttemptLog attempts={gameState.attempts} />
        </aside>
      </section>
    </main>
  )
}

export default App
