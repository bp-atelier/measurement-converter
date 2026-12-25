import { useState, type FormEvent } from 'react';
import { formatNumber, parseNumericInput } from '../utils/convert';

export type GuessTier = 'spot-on' | 'close' | 'miss';

export interface GuessFeedback {
  tier: GuessTier;
  errorPct: number;
  message: string;
  answerLine: string;
}

interface GuessModePanelProps {
  actualValue: number | null;
  targetSymbol: string;
  streak: number;
  isRevealed: boolean;
  onReveal: (tier: GuessTier) => void;
  onTryAgain: () => void;
}

const CONFETTI_PIECES = Array.from({ length: 18 }).map((_, i) => ({
  id: i,
  left: `${8 + ((i * 5.2) % 84)}%`,
  delay: `${(i % 6) * 0.04}s`,
  hue: [215, 340, 155, 42, 265][i % 5],
  drift: `${(i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 14)}px`,
}));

export function GuessModePanel({
  actualValue,
  targetSymbol,
  streak,
  isRevealed,
  onReveal,
  onTryAgain,
}: GuessModePanelProps) {
  const [guessRaw, setGuessRaw] = useState('');
  const [feedback, setFeedback] = useState<GuessFeedback | null>(null);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (actualValue === null) return;
    const guessNum = parseNumericInput(guessRaw);
    if (guessNum === null) return;

    const absDiff = Math.abs(guessNum - actualValue);
    const denom = Math.abs(actualValue || 1);
    const errorPct = (absDiff / denom) * 100;
    const formattedActual = `${formatNumber(actualValue)} ${targetSymbol}`;

    const isExact = absDiff < 1e-6 || errorPct < 0.05;
    const roundedPct =
      errorPct < 1 ? errorPct.toFixed(2).replace(/\.?0+$/, '') : errorPct < 10 ? errorPct.toFixed(1).replace(/\.0$/, '') : Math.round(errorPct).toString();

    let tier: GuessTier;
    let message: string;
    let answerLine: string;

    if (isExact) {
      tier = 'spot-on';
      message = 'Bingo! Exact match! 🎯';
      answerLine = `That’s the exact answer: ${formattedActual}`;
      setConfettiBurstKey((k) => k + 1);
    } else if (errorPct <= 5) {
      tier = 'spot-on';
      message = `Spot on! Only ${roundedPct}% off!`;
      answerLine = `Answer: ${formattedActual}`;
      setConfettiBurstKey((k) => k + 1);
    } else if (errorPct <= 15) {
      tier = 'close';
      message = `So close! Off by ${roundedPct}%`;
      answerLine = `Answer: ${formattedActual}`;
    } else {
      tier = 'miss';
      message = `Good try! Off by ${roundedPct}%`;
      answerLine = `Answer: ${formattedActual}`;
    }

    setFeedback({ tier, errorPct, message, answerLine });
    onReveal(tier);
  };

  const handleReset = () => {
    setGuessRaw('');
    setFeedback(null);
    onTryAgain();
  };

  return (
    <section className="guess-panel" aria-label="Make a Guess mode">
      {confettiBurstKey > 0 && feedback?.tier === 'spot-on' && (
        <div key={confettiBurstKey} className="confetti-layer" aria-hidden="true">
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                backgroundColor: `hsl(${piece.hue} 85% 68%)`,
                ['--drift' as string]: piece.drift,
              }}
            />
          ))}
        </div>
      )}

      <div className="guess-header">
        <span className="guess-title">🕹️ Make a Guess</span>
        <span id="guess-streak-badge" className="streak-badge">
          🔥 Streak: {streak}
        </span>
      </div>

      {!isRevealed ? (
        <form className="guess-form" onSubmit={handleSubmit}>
          <div className="guess-input-wrap">
            <input
              id="guess-value-input"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              className="guess-input"
              placeholder={`Guess in ${targetSymbol}...`}
              value={guessRaw}
              onChange={(e) => {
                if (/^-?\d*\.?\d*$/.test(e.target.value) || e.target.value === '') {
                  setGuessRaw(e.target.value);
                }
              }}
              aria-label={`Enter your guess in ${targetSymbol}`}
            />
            <span className="guess-unit-tag" aria-hidden="true">
              {targetSymbol}
            </span>
          </div>
          <button
            id="check-guess-btn"
            type="submit"
            className="guess-submit-btn"
            disabled={actualValue === null || parseNumericInput(guessRaw) === null}
          >
            Check My Guess
          </button>
        </form>
      ) : (
        <div
          className={`guess-feedback tier-${feedback?.tier ?? 'close'}`}
          role="status"
          aria-live="polite"
        >
          <div className="guess-feedback-text">
            <strong>{feedback?.message}</strong>
            {feedback?.answerLine && (
              <span className="guess-actual-note">{feedback.answerLine}</span>
            )}
          </div>
          <button
            id="guess-again-btn"
            type="button"
            className="guess-reset-btn"
            onClick={handleReset}
          >
            Hide &amp; Guess Again
          </button>
        </div>
      )}
    </section>
  );
}
