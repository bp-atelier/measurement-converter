export type ThemeMode = 'light' | 'dark';

interface HeaderBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  guessMode: boolean;
  onToggleGuessMode: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function HeaderBar({
  theme,
  onToggleTheme,
  guessMode,
  onToggleGuessMode,
  soundEnabled,
  onToggleSound,
}: HeaderBarProps) {
  const isDark = theme === 'dark';

  return (
    <header className="header-bar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          ⇄
        </span>
        <div className="brand-text">
          <h1 className="brand-title">Pip &amp; Scale</h1>
          <p className="brand-subtitle">Cozy offline converter</p>
        </div>
      </div>

      <div className="header-actions">
        <button
          id="guess-mode-toggle"
          type="button"
          className={`icon-pill-btn icon-only-mobile ${guessMode ? 'is-active' : ''}`}
          onClick={onToggleGuessMode}
          aria-pressed={guessMode}
          aria-label={guessMode ? 'Turn off Guess Mode' : 'Turn on Guess Mode'}
          title={guessMode ? 'Guess Mode ON' : 'Make a Guess'}
        >
          <span className="icon-pill-emoji" aria-hidden="true">
            🎲
          </span>
          <span className="icon-pill-label">Guess</span>
        </button>

        <button
          id="sound-toggle-btn"
          type="button"
          className={`icon-pill-btn icon-square-btn ${soundEnabled ? 'is-active' : ''}`}
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          title={soundEnabled ? 'Sound ON' : 'Sound muted'}
        >
          <span className="icon-pill-emoji" aria-hidden="true">
            {soundEnabled ? '🔊' : '🔇'}
          </span>
        </button>

        <button
          id="theme-toggle-btn"
          type="button"
          className="icon-pill-btn icon-only-mobile"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to Pastel Light theme' : 'Switch to Serene Dark theme'}
          title={isDark ? 'Switch to Pastel Light' : 'Switch to Serene Dark'}
        >
          <span className="icon-pill-emoji" aria-hidden="true">
            {isDark ? '☀️' : '🌙'}
          </span>
          <span className="icon-pill-label">{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
}
