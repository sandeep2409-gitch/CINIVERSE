import React, { useEffect, useRef, useState } from "react";
import { X, Star, Clock, Calendar, User, Film } from "lucide-react";
import { getMovieDetails, getImageUrl } from "../services/tmdb";

export default function MovieDetailsModal({ movieId, onClose, onViewDetails }) {
  const dialogRef = useRef(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Synchronize native modal open state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (movieId) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [movieId]);

  // Fallback for backdrop click closure in browsers that don't support closedby="any" (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !movieId) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event) => {
        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();
        const isDialogContent = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );

        if (!isDialogContent) {
          dialog.close();
        }
      };

      dialog.addEventListener("click", handleBackdropClick);
      return () => {
        dialog.removeEventListener("click", handleBackdropClick);
      };
    }
  }, [movieId]);

  // Fetch full details, credits, and recommendations when movieId changes
  useEffect(() => {
    if (!movieId) {
      setDetails(null);
      return;
    }

    let isSubscribed = true;
    const loadDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getMovieDetails(movieId);
        if (isSubscribed) {
          setDetails(data);
        }
      } catch (err) {
        console.error("Error loading movie details:", err);
        if (isSubscribed) {
          setError("Failed to load details. Please try again.");
        }
      } finally {
        if (isSubscribed) {
          setLoading(false);
        }
      }
    };

    loadDetails();
    return () => {
      isSubscribed = false;
    };
  }, [movieId]);

  const handleNativeClose = () => {
    onClose();
  };

  const rating = details?.vote_average ? details.vote_average.toFixed(1) : "N/A";
  
  let ratingColor = "var(--rating-medium)";
  if (details?.vote_average >= 7.0) ratingColor = "var(--rating-high)";
  else if (details?.vote_average > 0 && details?.vote_average < 5.0) ratingColor = "var(--rating-low)";

  return (
    <dialog
      ref={dialogRef}
      className="movie-detail-dialog"
      closedby="any"
      onClose={handleNativeClose}
      aria-labelledby="modal-movie-title"
    >
      <div className="modal-content-inner">
        {/* Close Button */}
        <button 
          className="close-modal-btn" 
          onClick={() => dialogRef.current?.close()}
          aria-label="Close details dialog"
        >
          <X size={18} />
        </button>

        {loading && (
          <div className="loader-container">
            <div className="spinner"></div>
            <p style={{ color: "var(--text-secondary)" }}>Fetching movie intelligence...</p>
          </div>
        )}

        {error && (
          <div className="empty-state">
            <p style={{ color: "var(--rating-low)", marginBottom: "1rem" }}>{error}</p>
            <button className="btn-secondary" onClick={onClose}>Dismiss</button>
          </div>
        )}

        {!loading && !error && details && (
          <>
            {/* Banner Backdrop */}
            <div 
              className="modal-banner"
              style={{ backgroundImage: `url(${getImageUrl(details.backdrop_path, "w780")})` }}
            ></div>

            {/* Modal Body Contents */}
            <div className="modal-body">
              <div className="modal-layout">
                {/* Poster column */}
                <div>
                  <div className="modal-poster-wrap">
                    <img 
                      src={getImageUrl(details.poster_path, "w500")} 
                      alt={`${details.title} poster`}
                      className="modal-poster"
                    />
                  </div>
                </div>

                {/* Details column */}
                <div className="modal-details">
                  <div className="modal-title-wrap">
                    <h2 id="modal-movie-title" className="modal-title">{details.title}</h2>
                    {details.tagline && <p className="modal-tagline">"{details.tagline}"</p>}
                  </div>

                  <div className="modal-meta-grid">
                    {details.release_date && (
                      <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                        <Calendar size={14} />
                        <span>{details.release_date}</span>
                      </span>
                    )}
                    {details.runtime && (
                      <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                        <Clock size={14} />
                        <span>{details.runtime} min</span>
                      </span>
                    )}
                    <span style={{ display: "flex", alignItems: "center", gap: "0.25rem", fontWeight: 700, color: ratingColor }}>
                      <Star size={14} fill="currentColor" />
                      <span>{rating}</span>
                      <span style={{ fontSize: "0.75rem", fontWeight: 400, color: "var(--text-muted)" }}>
                        ({details.vote_count || 0})
                      </span>
                    </span>
                  </div>

                  <div className="genre-badges" style={{ marginBottom: "1.5rem" }}>
                    {details.genres && details.genres.map((g, idx) => (
                      <span key={idx} className="genre-badge">{g}</span>
                    ))}
                  </div>

                  {details.overview && (
                    <div className="info-section" style={{ marginBottom: "1.5rem" }}>
                      <h4>Overview</h4>
                      <p>{details.overview}</p>
                    </div>
                  )}

                  {details.director && (
                    <div className="info-section">
                      <h4>Director</h4>
                      <p>{details.director}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Cast/Credits Section */}
              {details.cast && details.cast.length > 0 && (
                <div className="info-section">
                  <h4>Key Cast</h4>
                  <div className="cast-grid">
                    {details.cast.map((c, idx) => (
                      <div key={idx} className="cast-card">
                        <img 
                          src={getImageUrl(c.profile_path, "w185")} 
                          alt={c.name}
                          className="cast-thumb"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop";
                          }}
                        />
                        <div className="cast-info">
                          <div className="cast-name" title={c.name}>{c.name}</div>
                          <div className="cast-role" title={c.character}>{c.character}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Similar Recommendations Section */}
              {details.recommendations && details.recommendations.length > 0 && (
                <div className="recommendations-section info-section">
                  <h4>You Might Also Like</h4>
                  <div className="recs-grid">
                    {details.recommendations.map((rec) => (
                      <div 
                        key={rec.id} 
                        className="rec-card"
                        onClick={() => onViewDetails(rec.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`View details of recommended movie ${rec.title}`}
                      >
                        <img 
                          src={getImageUrl(rec.poster_path, "w185")} 
                          alt={rec.title}
                          className="rec-poster"
                        />
                        <div className="rec-overlay">
                          <div className="rec-title">{rec.title}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
