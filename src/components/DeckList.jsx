export default function DeckList({ decks, onOpenDeck, onDeleteDeck }) {
  if (decks.length === 0) {
    return (
      <div className="deck-list-empty">
        <div className="empty-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        </div>
        <h3>No decks yet</h3>
        <p>Upload a PDF and generate flashcards to get started</p>
      </div>
    );
  }

  return (
    <div className="deck-list">
      <div className="deck-list-header">
        <h2>My Decks</h2>
        <span className="deck-total">{decks.length} deck{decks.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="deck-grid">
        {decks.map((deck) => (
          <div key={deck.id} className="deck-card" onClick={() => onOpenDeck(deck)}>
            <div className="deck-card-top">
              <h3 className="deck-card-name">{deck.name}</h3>
              <button
                className="deck-delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Delete "${deck.name}"?`)) {
                    onDeleteDeck(deck.id);
                  }
                }}
                title="Delete deck"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
              </button>
            </div>
            <div className="deck-card-info">
              <span className="deck-card-count">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /></svg>
                {deck.cards.length} cards
              </span>
              <span className="deck-card-date">
                {new Date(deck.updatedAt).toLocaleDateString()}
              </span>
            </div>
            <div className="deck-card-preview">
              {deck.cards.slice(0, 3).map((card, i) => (
                <div key={i} className="preview-chip">{card.topic}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
