import { DIFFICULTY_CONFIGS } from '../../game/constants'
import type { Difficulty } from '../../game/types'
import './DifficultySelector.css'

interface DifficultySelectorProps {
  value: Difficulty
  disabled: boolean
  onChange: (difficulty: Difficulty) => void
}

function DifficultySelector({ value, disabled, onChange }: DifficultySelectorProps) {
  return (
    <div className="difficulty-selector" aria-label="Difficulty">
      {DIFFICULTY_CONFIGS.map((config) => (
        <button
          type="button"
          className={
            config.id === value
              ? 'difficulty-selector__option is-selected'
              : 'difficulty-selector__option'
          }
          disabled={disabled}
          onClick={() => onChange(config.id)}
          aria-pressed={config.id === value}
          key={config.id}
        >
          <span>{config.label}</span>
          <span>
            {config.wordLength}/{config.maxAttempts}
          </span>
        </button>
      ))}
    </div>
  )
}

export default DifficultySelector
