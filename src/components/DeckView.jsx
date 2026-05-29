import { useState } from "react";
import FlashCard from "./FlashCard";

export default function DeckView({ cards, fileName, onSaveDeck, onBack }) {
  const [currentCards, setCurrentCards] = useState(cards);
  const [deckName, setDeckName] = useState(fileName?.replace(".pdf", "") || "Untitled Deck");
  const [saved, setSaved] = useState(false);

  const handleEditCard = (index, updatedCard) => {
    const updated = [...currentCards];
    updated[index] = updatedCard;
    setCurrentCards(updated);
    setSaved(false);
  };

  const handleDeleteCard = (index) => {
    setCurrentCards((prev) => prev.filter((_, i) => i !== index));
    setSaved(false);
  };

  const handleSave = () => {
    onSaveDeck({ name: deckName, cards: currentCards });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="deck-view">
      <div className="deck-view-header">
        <button className="back-btn" onClick={onBack}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
          Back
        </button>

        <div className="deck-name-input-wrapper">
          <input
            type="text"
            className="deck-name-input"
            value={deckName}
            onChange={(e) => {
              setDeckName(e.target.value);
              setSaved(false);
            }}
            placeholder="Deck name..."
          />
        </div>

        <div className="deck-view-actions">
          <span className="card-count">{currentCards.length} cards</span>
          <button className={`save-btn ${saved ? "saved" : ""}`} onClick={handleSave}>
            {saved ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                Saved!
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1-2 2h11l5 5v11z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></svg>
                Save Deck
              </>
            )}
          </button>
        </div>
      </div>

      {currentCards.length === 0 ? (
        <div className="empty-state">
          <p>All cards have been deleted.</p>
          <button onClick={onBack} className="btn-primary">Go back</button>
        </div>
      ) : (
        <div className="cards-grid">
          {currentCards.map((card, i) => (
            <FlashCard
              key={i}
              card={card}
              index={i}
              onEdit={handleEditCard}
              onDelete={handleDeleteCard}
            />
          ))}
        </div>
      )}
    </div>
  );
}
