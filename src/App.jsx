import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import FeaturedMovie from "./components/FeaturedMovie";
import MovieGrid from "./components/MovieGrid";
import MovieDetailsModal from "./components/MovieDetailsModal";
import { getTrendingMovies, searchMovies } from "./services/tmdb";
import { Film, AlertTriangle } from "lucide-react";

export default function App() {
  // Queries
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  
  // Data State
  const [movies, setMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  
  // Statuses
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Debounce search input queries by 300ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch movies on query changes
  useEffect(() => {
    let isSubscribed = true;

    const fetchMovieData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        let results = [];
        if (debouncedQuery.trim()) {
          results = await searchMovies(debouncedQuery);
        } else {
          results = await getTrendingMovies();
        }

        if (isSubscribed) {
          setMovies(results || []);
          // Reset active genre when new search query is submitted
          setSelectedGenre("All");
        }
      } catch (err) {
        console.error("Fetch movies error:", err);
        if (isSubscribed) {
          setError("Failed to fetch movie intelligence. Please verify your connection.");
        }
      } finally {
        if (isSubscribed) {
          setLoading(false);
        }
      }
    };

    fetchMovieData();

    return () => {
      isSubscribed = false;
    };
  }, [debouncedQuery]);

  // Derive layout data: first movie is shown as the featured poster
  const featuredMovie = movies.length > 0 ? movies[0] : null;
  const gridMovies = movies.length > 1 ? movies.slice(1) : movies;

  return (
    <div className="app-container">
      {/* Navigation */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main UI body */}
      {loading && movies.length === 0 ? (
        <div className="loader-container" style={{ flex: 1 }}>
          <div className="spinner"></div>
          <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-heading)" }}>
            Loading cinematic universe...
          </p>
        </div>
      ) : error ? (
        <div className="empty-state" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: "600px", margin: "0 auto" }}>
          <AlertTriangle size={48} style={{ color: "var(--rating-low)", margin: "0 auto 1rem" }} />
          <h3>Connection Disturbance</h3>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.6", marginTop: "0.5rem" }}>{error}</p>
          <button className="btn-primary" style={{ marginTop: "1.5rem", width: "fit-content", alignSelf: "center" }} onClick={() => setSearchQuery("")}>
            Back to Home
          </button>
        </div>
      ) : (
        <>
          {/* Show Featured hero banner ONLY when there is no active query */}
          {featuredMovie && !searchQuery.trim() && (
            <FeaturedMovie
              movie={featuredMovie}
              onViewDetails={setSelectedMovieId}
            />
          )}

          {/* Grid Layout of Movies */}
          <MovieGrid
            movies={searchQuery.trim() ? movies : gridMovies}
            selectedGenre={selectedGenre}
            setSelectedGenre={setSelectedGenre}
            onViewDetails={setSelectedMovieId}
            title={searchQuery.trim() ? `Search results for "${searchQuery}"` : "Trending Blockbusters"}
          />
        </>
      )}

      {/* Footer */}
      <footer className="footer">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", marginBottom: "0.25rem" }}>
          <Film size={14} style={{ color: "var(--color-primary)" }} />
          <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, color: "var(--text-primary)" }}>CineVerse</span>
        </div>
        <p>&copy; {new Date().getFullYear()} CineVerse Search Engine. Powered by React.</p>
      </footer>

      {/* Detail overlay modal */}
      <MovieDetailsModal
        movieId={selectedMovieId}
        onClose={() => setSelectedMovieId(null)}
        onViewDetails={setSelectedMovieId}
      />
    </div>
  );
}
