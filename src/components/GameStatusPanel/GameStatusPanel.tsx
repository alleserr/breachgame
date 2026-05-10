import type { GameStats, GameStatus } from '../../game/types'
import './GameStatusPanel.css'

interface GameStatusPanelProps {
  status: GameStatus
  attemptsLeft: number
  maxAttempts: number
  password?: string
  stats: GameStats
}

function getStatusLabel(status: GameStatus): string {
  if (status === 'won') {
    return 'ACCESS GRANTED'
  }

  if (status === 'lost') {
    return 'ACCESS DENIED'
  }

  if (status === 'playing') {
    return 'STATUS: CONNECTED'
  }

  return 'STATUS: STANDBY'
}

function GameStatusPanel({
  status,
  attemptsLeft,
  maxAttempts,
  password,
  stats,
}: GameStatusPanelProps) {
  return (
    <section className={`game-status-panel game-status-panel--${status}`} aria-label="Game status">
      <div>
        <p className="game-status-panel__status">{getStatusLabel(status)}</p>
        <p className="game-status-panel__attempts">
          ATTEMPTS LEFT: {attemptsLeft}/{maxAttempts}
        </p>
        {status === 'lost' && password ? (
          <p className="game-status-panel__password">PASSWORD WAS: {password}</p>
        ) : null}
      </div>

      <dl className="game-status-panel__stats">
        <div>
          <dt>WINS</dt>
          <dd>{stats.wins}</dd>
        </div>
        <div>
          <dt>LOSSES</dt>
          <dd>{stats.losses}</dd>
        </div>
        <div>
          <dt>STREAK</dt>
          <dd>{stats.currentStreak}</dd>
        </div>
        <div>
          <dt>BEST</dt>
          <dd>{stats.bestStreak}</dd>
        </div>
      </dl>
    </section>
  )
}

export default GameStatusPanel
