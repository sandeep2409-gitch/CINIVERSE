import React from "react";
import { Star, Eye } from "lucide-react";
import { getImageUrl } from "../services/tmdb";

export default function MovieCard({ movie, onViewDetails }) {
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "0.0";
  const releaseYear = movie.release_date ? movie.release_date.split("-")[0] : "N/A";

  // Select rating glow/border color
  let ratingColor = "var(--rating-medium)";
  if (movie.vote_average >= 7.0) ratingColor = "var(--rating-high)";
  else if (movie.vote_average > 0 && movie.vote_average < 5.0) ratingColor = "var(--rating-low)";

  return (
    <article 
      className="movie-card" 
      onClick={() => onViewDetails(movie.id)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${movie.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onViewDetails(movie.id);
        }
      }}
    >
      {/* Absolute Rating Badge */}
      <div className="rating-circle-wrap">
        <div 
          className="rating-circle"
          style={{ borderColor: ratingColor, color: ratingColor }}
        >
          {rating}
        </div>
      </div>

      {/* Poster Image */}
      <div className="card-poster-wrap">
        <img 
          src={getImageUrl(movie.poster_path, "w500")} 
          alt={`${movie.title} poster`}
          className="card-poster"
          loading="lazy"
        />
        
        {/* Hover Information Overlay */}
        <div className="card-overlay">
          <h3 className="card-title">{movie.title}</h3>
          
          <p style={{ 
            fontSize: "0.8rem", 
            color: "var(--text-secondary)", 
            marginBottom: "0.75rem",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden"
          }}>
            {movie.overview}
          </p>

          <div className="card-meta">
            <span>{releaseYear}</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "var(--color-accent)", fontWeight: 600 }}>
              <Eye size={14} />
              <span>Details</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
