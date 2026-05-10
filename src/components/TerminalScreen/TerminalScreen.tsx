import type { TerminalLine } from '../../game/types'
import WordCandidate from '../WordCandidate/WordCandidate'
import './TerminalScreen.css'

interface TerminalScreenProps {
  lines: TerminalLine[]
  selectedWords: string[]
  disabled: boolean
  onWordSelect: (word: string) => void
}

function TerminalScreen({ lines, selectedWords, disabled, onWordSelect }: TerminalScreenProps) {
  const selectedWordSet = new Set(selectedWords)

  if (lines.length === 0) {
    return (
      <section className="terminal-screen" aria-label="Terminal output">
        <div className="terminal-screen__bar">
          <span>MEMORY DUMP</span>
          <span className="terminal-screen__cursor" aria-hidden="true" />
        </div>
        <div className="terminal-screen__empty">
          <p>0xA1F0&nbsp;&nbsp;:: LINK STANDBY ::</p>
          <p>0xA200&nbsp;&nbsp;:: SESSION BUFFER CLEAR ::</p>
          <p>0xA210&nbsp;&nbsp;:: ACCESS NODE READY ::</p>
        </div>
      </section>
    )
  }

  return (
    <section className="terminal-screen" aria-label="Terminal output">
      <div className="terminal-screen__bar">
        <span>MEMORY DUMP</span>
        <span className="terminal-screen__cursor" aria-hidden="true" />
      </div>

      <div className="terminal-screen__lines">
        {lines.map((line) => (
          <div className="terminal-screen__line" key={line.address}>
            <span className="terminal-screen__address">{line.address}</span>
            <span className="terminal-screen__stream">
              {line.segments.map((segment, segmentIndex) => {
                if (segment.type === 'text') {
                  return <span key={`${line.address}-${segmentIndex}`}>{segment.value}</span>
                }

                return (
                  <WordCandidate
                    key={`${line.address}-${segment.value}`}
                    word={segment.value}
                    disabled={disabled || segment.disabled || selectedWordSet.has(segment.value)}
                    onClick={onWordSelect}
                  />
                )
              })}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TerminalScreen
