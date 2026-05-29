export default function Header({ currentView, onNavigate, deckCount }) {
  return (
    <header className="header">
      <div className="header-inner">
        <button className="logo" onClick={() => onNavigate("upload")}>
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Quizers</span>
        </button>

        <nav className="nav">
          <button
            className={`nav-btn ${currentView === "upload" ? "active" : ""}`}
            onClick={() => onNavigate("upload")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            Upload
          </button>
          <button
            className={`nav-btn ${currentView === "decks" ? "active" : ""}`}
            onClick={() => onNavigate("decks")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            My Decks
            {deckCount > 0 && <span className="deck-badge">{deckCount}</span>}
          </button>
        </nav>
      </div>
    </header>
  );
}
