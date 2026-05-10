import type { Attempt } from '../../game/types'
import './AttemptLog.css'

interface AttemptLogProps {
  attempts: Attempt[]
}

function AttemptLog({ attempts }: AttemptLogProps) {
  return (
    <section className="attempt-log" aria-label="Attempt log">
      <h2>LOG</h2>

      {attempts.length === 0 ? (
        <p className="attempt-log__empty">&gt; Awaiting input...</p>
      ) : (
        <ol className="attempt-log__list">
          {attempts.map((attempt, index) => (
            <li
              className={index === attempts.length - 1 ? 'attempt-log__item is-latest' : 'attempt-log__item'}
              key={`${attempt.word}-${attempt.createdAt}`}
            >
              <p>&gt; SELECTED: {attempt.word}</p>
              <p>
                &gt; LIKENESS: {attempt.likeness}/{attempt.maxLikeness}
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export default AttemptLog
