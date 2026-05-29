import { useState, useCallback, useEffect } from "react";
import * as storage from "../lib/storage";

export function useDecks() {
  const [decks, setDecks] = useState([]);

  useEffect(() => {
    setDecks(storage.getDecks());
  }, []);

  const addDeck = useCallback((deck) => {
    const saved = storage.saveDeck(deck);
    setDecks(storage.getDecks());
    return saved;
  }, []);

  const removeDeck = useCallback((deckId) => {
    const updated = storage.deleteDeck(deckId);
    setDecks(updated);
  }, []);

  const editDeck = useCallback((deckId, updates) => {
    storage.updateDeck(deckId, updates);
    setDecks(storage.getDecks());
  }, []);

  const getDeck = useCallback((deckId) => {
    return storage.getDeck(deckId);
  }, []);

  return { decks, addDeck, removeDeck, editDeck, getDeck };
}
