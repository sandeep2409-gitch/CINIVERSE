import React from "react";
import { Info, Star } from "lucide-react";
import { getImageUrl } from "../services/tmdb";

export default function FeaturedMovie({ movie, onViewDetails }) {
  if (!movie) return null;

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
  
  // Decide rating badge color class
  let ratingColor = "var(--rating-medium)";
  if (movie.vote_average >= 7.0) ratingColor = "var(--rating-high)";
  else if (movie.vote_average < 5.0) ratingColor = "var(--rating-low)";

  const releaseYear = movie.release_date ? movie.release_date.split("-")[0] : "";

  return (
    <section 
      className="featured-billboard"
      style={{ backgroundImage: `url(${getImageUrl(movie.backdrop_path, "original")})` }}
    >
      <div className="featured-content">
        <div className="featured-meta">
          {releaseYear && <span className="featured-year">{releaseYear}</span>}
          <span 
            className="rating-pill"
            style={{ backgroundColor: ratingColor }}
          >
            <Star size={14} fill="currentColor" />
            <span>{rating}</span>
          </span>
          {movie.genres && movie.genres.length > 0 && (
            <span style={{ fontSize: "0.85rem", opacity: 0.8 }}>
              • {movie.genres.slice(0, 2).join(" / ")}
            </span>
          )}
        </div>

        <h1 className="featured-title">{movie.title}</h1>
        
        {movie.tagline && (
          <p className="featured-tagline">"{movie.tagline}"</p>
        )}

        <p className="featured-overview">{movie.overview}</p>

        <button 
          onClick={() => onViewDetails(movie.id)}
          className="btn-primary"
          aria-label={`View detailed info for ${movie.title}`}
        >
          <Info size={18} />
          <span>More Info</span>
        </button>
      </div>
    </section>
  );
}
