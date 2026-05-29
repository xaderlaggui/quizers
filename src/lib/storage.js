const STORAGE_KEY = "quizers_decks";

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

export function getDecks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAllDecks(decks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
}

export function saveDeck(deck) {
  const decks = getDecks();
  const now = new Date().toISOString();

  const newDeck = {
    id: deck.id || generateId(),
    name: deck.name || "Untitled Deck",
    cards: deck.cards || [],
    createdAt: deck.createdAt || now,
    updatedAt: now,
  };

  const existingIndex = decks.findIndex((d) => d.id === newDeck.id);
  if (existingIndex >= 0) {
    decks[existingIndex] = newDeck;
  } else {
    decks.unshift(newDeck);
  }

  saveAllDecks(decks);
  return newDeck;
}

export function deleteDeck(deckId) {
  const decks = getDecks().filter((d) => d.id !== deckId);
  saveAllDecks(decks);
  return decks;
}

export function getDeck(deckId) {
  return getDecks().find((d) => d.id === deckId) || null;
}

export function updateDeck(deckId, updates) {
  const decks = getDecks();
  const index = decks.findIndex((d) => d.id === deckId);
  if (index < 0) return null;

  decks[index] = {
    ...decks[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  saveAllDecks(decks);
  return decks[index];
}
