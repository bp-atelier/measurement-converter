export type ThemeMode = 'light' | 'dark';

interface HeaderBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  guessMode: boolean;
  onToggleGuessMode: () => void;
  onOpenAbout: () => void;
}

export function HeaderBar({
  theme,
  onToggleTheme,
  guessMode,
  onToggleGuessMode,
  onOpenAbout,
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
          aria-label={guessMode ? 'Turn off Make a Guess mode' : 'Turn on Make a Guess mode'}
          title={guessMode ? 'Make a Guess ON' : 'Make a Guess'}
        >
          <span className="icon-pill-emoji" aria-hidden="true">
            🕹️
          </span>
          <span className="icon-pill-label">Guess</span>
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

        <button
          id="about-btn"
          type="button"
          className="icon-pill-btn icon-square-btn"
          onClick={onOpenAbout}
          aria-haspopup="dialog"
          aria-label="About Pip & Scale"
          title="About"
        >
          <span className="icon-pill-emoji info-icon-glyph" aria-hidden="true">
            i
          </span>
        </button>
      </div>
    </header>
  );
}
