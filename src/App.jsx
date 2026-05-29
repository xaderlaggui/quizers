import { useState } from "react";
import Header from "./components/Header";
import UploadZone from "./components/UploadZone";
import GeneratePanel from "./components/GeneratePanel";
import DeckView from "./components/DeckView";
import DeckList from "./components/DeckList";
import { useDecks } from "./hooks/useDecks";

export default function App() {
  const [view, setView] = useState("upload");
  const [extractedData, setExtractedData] = useState(null);
  const [generatedCards, setGeneratedCards] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewingDeck, setViewingDeck] = useState(null);

  const { decks, addDeck, removeDeck, editDeck } = useDecks();

  const handleTextExtracted = (data) => {
    setExtractedData(data);
    setError(null);
  };

  const handleGenerate = async ({ count, type }) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: extractedData.text.slice(0, 30000),
          count,
          type,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate flashcards");
      }

      setGeneratedCards(data.cards);
      setView("cards");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDeck = (deck) => {
    addDeck(deck);
  };

  const handleOpenDeck = (deck) => {
    setViewingDeck(deck);
    setGeneratedCards(deck.cards);
    setExtractedData({ fileName: deck.name + ".pdf", extractedPages: 0, charCount: 0 });
    setView("cards");
  };

  const handleBackFromCards = () => {
    setGeneratedCards(null);
    setViewingDeck(null);
    if (extractedData && !viewingDeck) {
      setView("upload");
    } else {
      setView("decks");
    }
  };

  const handleNavigate = (target) => {
    setView(target);
    if (target === "upload") {
      setExtractedData(null);
      setGeneratedCards(null);
      setViewingDeck(null);
      setError(null);
    }
  };

  return (
    <div className="app">
      <Header
        currentView={view}
        onNavigate={handleNavigate}
        deckCount={decks.length}
      />

      <main className="main">
        {view === "upload" && (
          <div className="upload-flow">
            <UploadZone onTextExtracted={handleTextExtracted} />

            {extractedData && (
              <GeneratePanel
                extractedData={extractedData}
                onGenerate={handleGenerate}
                loading={loading}
              />
            )}

            {error && (
              <div className="global-error">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                {error}
              </div>
            )}
          </div>
        )}

        {view === "cards" && generatedCards && (
          <DeckView
            cards={generatedCards}
            fileName={extractedData?.fileName}
            onSaveDeck={handleSaveDeck}
            onBack={handleBackFromCards}
          />
        )}

        {view === "decks" && (
          <DeckList
            decks={decks}
            onOpenDeck={handleOpenDeck}
            onDeleteDeck={removeDeck}
          />
        )}
      </main>
    </div>
  );
}
