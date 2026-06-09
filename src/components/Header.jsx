import React from "react";
import { Search, X, Film } from "lucide-react";

export default function Header({ searchQuery, setSearchQuery }) {
  return (
    <header className="header">
      <div className="header-inner">
        {/* Brand Logo */}
        <div className="logo" onClick={() => setSearchQuery("")}>
          <Film size={26} strokeWidth={2.5} style={{ filter: "drop-shadow(0 0 8px rgba(168, 85, 247, 0.5))", color: "var(--color-primary)" }} />
          <span>CineVerse</span>
        </div>

        {/* Search Engine Input */}
        <div className="search-wrapper">
          <input
            id="movie-search-input"
            type="text"
            className="search-input"
            placeholder="Search millions of movies, genres..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search size={18} className="search-icon" />
          
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="clear-search-btn"
              aria-label="Clear search query"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
