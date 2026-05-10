import './WordCandidate.css'

interface WordCandidateProps {
  word: string
  disabled: boolean
  onClick: (word: string) => void
}

function WordCandidate({ word, disabled, onClick }: WordCandidateProps) {
  return (
    <button
      type="button"
      className="word-candidate"
      disabled={disabled}
      onClick={() => onClick(word)}
      aria-label={`Select ${word}`}
    >
      {word}
    </button>
  )
}

export default WordCandidate
