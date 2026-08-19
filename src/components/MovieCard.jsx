function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.posterURL} alt={movie.titre} />

      <div className="movie-info">
        <h2>{movie.titre}</h2>

        <p>{movie.description}</p>

        <p className="rating">
          ⭐ {movie.note}/10
        </p>
      </div>
    </div>
  );
}

export default MovieCard;