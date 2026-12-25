export type ThemeMode = 'light' | 'dark';

interface HeaderBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function HeaderBar({ theme, onToggleTheme }: HeaderBarProps) {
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
          id="theme-toggle-btn"
          type="button"
          className="icon-pill-btn"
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
