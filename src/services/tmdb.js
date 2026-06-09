import { MOCK_MOVIES } from "./mockData";

// Formulates movie image urls (TMDB assets are publicly readable, so they will load without an API key!)
export const getImageUrl = (path, size = "w500") => {
  if (!path) return "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500&auto=format&fit=crop";
  if (path.startsWith("http")) return path;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

// Simulate API lag and fetch trending popular list
export const getTrendingMovies = async () => {
  await new Promise(resolve => setTimeout(resolve, 150));
  return MOCK_MOVIES;
};

// Search locally in our mock blockbuster index
export const searchMovies = async (query) => {
  await new Promise(resolve => setTimeout(resolve, 150));
  if (!query || !query.trim()) {
    return MOCK_MOVIES;
  }
  const lowercaseQuery = query.trim().toLowerCase();
  
  return MOCK_MOVIES.filter(movie => 
    movie.title.toLowerCase().includes(lowercaseQuery) ||
    movie.overview.toLowerCase().includes(lowercaseQuery) ||
    movie.director.toLowerCase().includes(lowercaseQuery) ||
    movie.genres.some(genre => genre.toLowerCase().includes(lowercaseQuery)) ||
    movie.cast.some(actor => actor.name.toLowerCase().includes(lowercaseQuery) || actor.character.toLowerCase().includes(lowercaseQuery))
  );
};

// Get detailed metadata, key cast, and similar film recommendations
export const getMovieDetails = async (movieId) => {
  await new Promise(resolve => setTimeout(resolve, 200));
  const movie = MOCK_MOVIES.find(m => m.id === Number(movieId));
  
  if (!movie) {
    throw new Error("Movie not found");
  }

  return {
    ...movie,
    cast: movie.cast || [],
    recommendations: MOCK_MOVIES.filter(m => m.id !== movie.id).slice(0, 4)
  };
};
