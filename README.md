# CineVerse - Premium Movie Search Engine (Day 17)

A state-of-the-art, high-fidelity Movie Search Engine built with **React** and styled with a glassmorphism dark cinematic interface. It is configured in **Zero-Credential Local Database Mode**, operating fully offline and setup-free. No TMDB API key, OTP validation, or internet connection is required.

## 🌟 Key Features

- **Zero-Credential Mode**: Run the app instantly! Uses a built-in high-fidelity movie database containing a curated list of blockbusters, including descriptions, ratings, categories, runtimes, cast, and poster links.
- **Local Query Engine**: The search bar queries movie titles, summaries, directors, genres, and cast members locally, returning matching records instantly with a 300ms debounce.
- **Glassmorphism UI**: Beautiful dark cinematic dashboard layout with Outfit/Inter typography, neon purple/pink highlights, and theater-ambiance backdrop gradients.
- **Interactive Carousel & Cards**: Custom rating circle indicators color-coded by vote score, smooth scale/glow hover effects, and lazy-loaded poster image cards.
- **Modern Dialog Modals**: Uses native HTML5 `<dialog>` elements with the modern `closedby="any"` attribute for dismiss-on-click-outside, paired with a custom script fallback to support older runtimes (like Safari).

---

## 🛠️ Tech Stack

- **Core Library**: React (v19)
- **Bundler/Dev Server**: Vite (v8)
- **Icons**: Lucide React

---

## 🚀 Getting Started

To launch the dev server locally, open your terminal, navigate to the folder, and run:

```bash
cd "DAY17 -- MOVIES SEARCH ENGINEE"
npm run dev
```

The application will launch on your local host (usually `http://localhost:5173`). Search for movies, filter by genre, and click cards to open details modal.
