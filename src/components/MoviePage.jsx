import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`
  }
};

const MoviePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);

  const goBack = () => navigate(-1);   // ← რეალური უკან დაბრუნება

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}`,
        API_OPTIONS
      );
      const data = await res.json();
      setMovie(data);
    };

    const fetchTrailer = async () => {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/videos`,
        API_OPTIONS
      );
      const data = await res.json();

      const trailer = data.results?.find(
        v => v.type === "Trailer" && v.site === "YouTube"
      );

      if (trailer) setTrailerKey(trailer.key);
    };

    fetchMovie();
    fetchTrailer();
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="movie-page">
      <button
        onClick={goBack}
        className="movie-card text-red-800"
        
      >
        ⬅ Back to Movies
      </button>

      <h1>{movie.title}</h1>
      <p>{movie.overview}</p>

      {trailerKey ? (
        <iframe
          width="100%"
          height="500"
          src={`https://www.youtube.com/embed/${trailerKey}`}
          title="Movie Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <p>Trailer not available 😢</p>
      )}
    </div>
  );
};

export default MoviePage;
