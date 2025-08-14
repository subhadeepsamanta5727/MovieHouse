import React, { useEffect, useState } from "react";
import axios from "axios";

function MovieHouse({ searchQuery }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const API_KEY = import.meta.env.VITE_API_KEY;
  const API_TOKEN = import.meta.env.VITE_API_TOKEN;

  useEffect(() => {
    fetchMovies(searchQuery);
  }, [API_KEY, API_TOKEN, searchQuery]);

  const fetchMovies = async (query = "") => {
    try {
      setLoading(true);
      let url;
      
      if (!query || query.trim() === "") {
        url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
      } else {
        url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
      }

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          Accept: "application/json",
        },
      });
      
      setMovies(response.data.results);
      setError(null);
    } catch (err) {
      console.error("Error fetching movies:", err);
      setError("Failed to load movies. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseDetails = () => {
    setSelectedMovie(null);
  };

  if (selectedMovie) {
    return (
      <div style={styles.container}>
        <button style={styles.backButton} onClick={handleCloseDetails}>
          ← Back to Movies
        </button>
        <div style={styles.movieDetails}>
          <img
            src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`}
            alt={selectedMovie.title}
            style={styles.detailImage}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
            }}
          />
          <div style={styles.movieInfo}>
            <h1>{selectedMovie.title}</h1>
            <p style={styles.releaseDate}>Release Date: {selectedMovie.release_date}</p>
            <div style={styles.rating}>
              <span>⭐ {selectedMovie.vote_average}/10</span>
              <span style={styles.votes}>({selectedMovie.vote_count} votes)</span>
            </div>
            <p style={styles.overview}>{selectedMovie.overview}</p>
            <div style={styles.genres}>
              {selectedMovie.genre_ids && selectedMovie.genre_ids.map(genreId => (
                <span key={genreId} style={styles.genreTag}>{genreId}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>🎬 MovieHouse - Popular Movies</h1>
      <div style={styles.cardContainer}>
        {movies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          movies.map((movie) => (
            <div 
              key={movie.id} 
              style={styles.card}
              onClick={() => handleMovieClick(movie)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
              }}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                style={styles.image}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
                }}
              />
              <h3>{movie.title}</h3>
              <p>{movie.overview.slice(0, 100)}...</p>
              <strong>⭐ {movie.vote_average}</strong>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #f3f3f3",
    borderTop: "4px solid #3498db",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  errorContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    backgroundColor: "#f8f9fa",
    borderRadius: "10px",
    margin: "20px",
  },
  errorText: {
    color: "#dc3545",
    fontSize: "16px",
    marginBottom: "20px",
  },
  retryButton: {
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
  },
};
export default MovieHouse;