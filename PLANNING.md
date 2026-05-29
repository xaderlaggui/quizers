# AI Flashcard Generator — Project Planning

> **Stack:** React (Vite) · Groq API · Vercel · Tailwind CSS · PDF.js  
> **Deployment:** Vercel Hobby (free) · Groq API (free tier)  
> **Target Users:** Students, self-learners, educators

---

## 1. Project Overview

An AI-powered web app that lets users upload a PDF (textbook, lecture notes, research paper) and automatically generates flashcards using Groq's ultra-fast LLM inference. Users can study the generated cards using spaced repetition, flip animations, and self-rating — all without a backend or paid hosting.

---

## 2. Phase 1: Core Features (✅ Completed)

### 2.1 PDF Upload & Parsing
- Client-side PDF text extraction using **PDF.js** (no file ever leaves the browser)
- Multi-page support with page range selector
- Handles scanned PDFs gracefully with a warning
- Max file size: 10MB (enforced client-side)

### 2.2 AI Flashcard Generation (Groq API)
- Sends extracted text to **Groq API** via a Vercel API route (serverless function)
- Uses `llama-3.3-70b-versatile` model for best quality/speed balance
- Generates cards in structured JSON format: `{ front, back, topic, difficulty }`
- Configurable card count & card types (Concept, Definition, True/False, etc.)

### 2.3 Flashcard Deck Management
- Generated cards displayed in a scrollable deck view
- Edit any card (front or back) inline before saving
- Delete individual cards
- All decks stored in **localStorage**

---

## 3. Phase 1.5: The Designing Phase (🔄 Current)

### 3.1 Unique Brutalist / Tech UI
- **Typography:** Replace standard "Inter" font with a unique font (e.g. `Space Grotesk`, `Outfit`, or `Clash Display`). No standard fonts.
- **Aesthetic:** Flat colors, sharp edges, and solid thick borders. Absolutely **NO GRADIENTS**.
- **Emojis:** Remove all emojis from the UI.
- **Color Palette:** Very dark background (off-black), high contrast accents.

---

## 4. Phase 2: Study Mode (🔜 Next)

### 4.1 Spaced Repetition System (SRS)
- Implement a basic SRS algorithm (similar to SuperMemo-2 / Anki).
- Add next review dates and intervals to each card's metadata in `localStorage`.

### 4.2 Study UI
- A dedicated "Study" screen that only shows due cards.
- Full-screen or focused card flip mechanics.
- Self-rating buttons after flipping: 
  - **Again** (Forgot)
  - **Hard** (Remembered, but with effort)
  - **Good** (Remembered easily)
  - **Easy** (Perfect recall)
- Track study session progress (e.g., "10 cards reviewed today").

### 4.3 Deck Stats
- Show due counts on the Deck List.
- Progress bars indicating overall deck mastery.
