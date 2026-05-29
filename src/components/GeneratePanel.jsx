import { useState } from "react";

const CARD_COUNTS = [5, 10, 20, 30];
const CARD_TYPES = [
  { value: "concept", label: "Concept Q&A", icon: "Q" },
  { value: "definition", label: "Definition", icon: "D" },
  { value: "truefalse", label: "True / False", icon: "TF" },
  { value: "fillin", label: "Fill in Blank", icon: "_" },
  { value: "cloze", label: "Cloze Deletion", icon: "[ ]" },
];

export default function GeneratePanel({ extractedData, onGenerate, loading }) {
  const [count, setCount] = useState(10);
  const [type, setType] = useState("concept");

  const handleGenerate = () => {
    onGenerate({ count, type });
  };

  return (
    <div className="generate-panel">
      <div className="generate-info">
        <div className="info-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
          <span>{extractedData.fileName}</span>
        </div>
        <div className="info-stats">
          <span>{extractedData.extractedPages} pages</span>
          <span className="dot">·</span>
          <span>{extractedData.charCount.toLocaleString()} chars</span>
        </div>
      </div>

      <div className="generate-options">
        <div className="option-group">
          <label className="option-label">Number of cards</label>
          <div className="count-selector">
            {CARD_COUNTS.map((n) => (
              <button
                key={n}
                className={`count-btn ${count === n ? "selected" : ""}`}
                onClick={() => setCount(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="option-group">
          <label className="option-label">Card type</label>
          <div className="type-selector">
            {CARD_TYPES.map((t) => (
              <button
                key={t.value}
                className={`type-btn ${type === t.value ? "selected" : ""}`}
                onClick={() => setType(t.value)}
              >
                <span className="type-icon">{t.icon}</span>
                <span className="type-label">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        className="generate-btn"
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? (
          <>
            <div className="spinner-sm" />
            Generating with AI...
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Generate {count} Flashcards
          </>
        )}
      </button>
    </div>
  );
}
