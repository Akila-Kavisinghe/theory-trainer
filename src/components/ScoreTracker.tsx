/**
 * ScoreTracker Component
 *
 * Displays user statistics: total questions shown and answers revealed.
 * Future extensions: streak tracking, accuracy percentage, time tracking.
 */

interface ScoreTrackerProps {
  totalQuestions: number;
  answersRevealed: number;
  /** When set (e.g. key signature drill), show correct / incorrect tallies */
  correctCount?: number;
  incorrectCount?: number;
}

export function ScoreTracker({
  totalQuestions,
  answersRevealed,
  correctCount,
  incorrectCount,
}: ScoreTrackerProps) {
  const showAccuracy =
    correctCount !== undefined && incorrectCount !== undefined;

  return (
    <div className="score-tracker">
      <div className="score-item">
        <span className="score-label">Questions:</span>
        <span className="score-value">{totalQuestions}</span>
      </div>
      <div className="score-item">
        <span className="score-label">Answers Revealed:</span>
        <span className="score-value">{answersRevealed}</span>
      </div>
      {showAccuracy && (
        <>
          <div className="score-item">
            <span className="score-label">Correct:</span>
            <span className="score-value score-correct">{correctCount}</span>
          </div>
          <div className="score-item">
            <span className="score-label">Incorrect:</span>
            <span className="score-value score-incorrect">{incorrectCount}</span>
          </div>
        </>
      )}
    </div>
  );
}
