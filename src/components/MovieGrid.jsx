import React from "react";
import MovieCard from "./MovieCard";
import { Film } from "lucide-react";

const FILTER_GENRES = [
  "All",
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Drama",
  "Science Fiction",
  "Thriller"
];

export default function MovieGrid({ movies, selectedGenre, setSelectedGenre, onViewDetails, title }) {
  // Filter movies by genre (if genre is not "All")
  const filteredMovies = selectedGenre === "All"
    ? movies
    : movies.filter(movie => {
        // Handle both string arrays (mock data) and object arrays or id-based mapping (live api)
        if (!movie.genres) return false;
        
        // If it's a string array (like our mock data)
        if (typeof movie.genres[0] === "string") {
          return movie.genres.some(g => g.toLowerCase() === selectedGenre.toLowerCase());
        }
        
        // If it's a TMDB genres object array: { id, name }
        return movie.genres.some(g => g.name.toLowerCase() === selectedGenre.toLowerCase());
      });

  return (
    <section className="main-content">
      <div className="section-header">
        <div className="section-title-wrap">
          <h2 className="section-title">{title}</h2>
          <span className="results-count">
            Showing {filteredMovies.length} movie{filteredMovies.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Horizontal scrollable genre list */}
        <div className="filters-scroll">
          <div className="filters-list" role="tablist" aria-label="Filter movies by genre">
            {FILTER_GENRES.map((genre) => (
              <button
                key={genre}
                role="tab"
                aria-selected={selectedGenre === genre}
                className={`filter-chip ${selectedGenre === genre ? "active" : ""}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredMovies.length > 0 ? (
        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Film size={48} strokeWidth={1.5} style={{ margin: "0 auto 1rem", color: "var(--text-muted)", display: "block" }} />
          <h3>No Movies Found</h3>
          <p>No films match the active filter "{selectedGenre}" in current results.</p>
        </div>
      )}
    </section>
  );
}
