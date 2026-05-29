import { useState } from "react";

const DIFFICULTY_COLORS = {
  easy: "difficulty-easy",
  medium: "difficulty-medium",
  hard: "difficulty-hard",
};

export default function FlashCard({ card, index, onEdit, onDelete }) {
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editFront, setEditFront] = useState(card.front);
  const [editBack, setEditBack] = useState(card.back);

  const handleSaveEdit = () => {
    onEdit(index, { ...card, front: editFront, back: editBack });
    setEditing(false);
  };

  const handleCancelEdit = () => {
    setEditFront(card.front);
    setEditBack(card.back);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="flashcard-edit">
        <div className="edit-field">
          <label>Front</label>
          <textarea
            value={editFront}
            onChange={(e) => setEditFront(e.target.value)}
            rows={3}
          />
        </div>
        <div className="edit-field">
          <label>Back</label>
          <textarea
            value={editBack}
            onChange={(e) => setEditBack(e.target.value)}
            rows={3}
          />
        </div>
        <div className="edit-actions">
          <button className="btn-save" onClick={handleSaveEdit}>Save</button>
          <button className="btn-cancel" onClick={handleCancelEdit}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flashcard-wrapper">
      <div
        className={`flashcard ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped(!flipped)}
      >
        <div className="flashcard-front">
          <div className="card-meta">
            <span className="card-topic">{card.topic}</span>
            <span className={`card-difficulty ${DIFFICULTY_COLORS[card.difficulty]}`}>
              {card.difficulty}
            </span>
          </div>
          <div className="card-content">
            <p>{card.front}</p>
          </div>
          {card.hint && (
            <button
              className="hint-btn"
              onClick={(e) => {
                e.stopPropagation();
                setShowHint(!showHint);
              }}
            >
              {showHint ? card.hint : "💡 Show hint"}
            </button>
          )}
          <p className="flip-hint">Click to flip</p>
        </div>

        <div className="flashcard-back">
          <div className="card-meta">
            <span className="card-topic">{card.topic}</span>
            <span className={`card-difficulty ${DIFFICULTY_COLORS[card.difficulty]}`}>
              {card.difficulty}
            </span>
          </div>
          <div className="card-content">
            <p>{card.back}</p>
          </div>
          <p className="flip-hint">Click to flip back</p>
        </div>
      </div>

      <div className="card-actions">
        <button
          className="action-btn edit-btn"
          onClick={() => setEditing(true)}
          title="Edit card"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(index)}
          title="Delete card"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
        </button>
      </div>
    </div>
  );
}
