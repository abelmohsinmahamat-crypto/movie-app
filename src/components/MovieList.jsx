import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div className="movie-list">
      {movies.length > 0 ? (
        movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))
      ) : (
        <p className="no-movie">
          Aucun film trouvé.
        </p>
      )}
    </div>
  );
}

export default MovieList;