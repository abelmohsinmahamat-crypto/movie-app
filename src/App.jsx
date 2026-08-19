import { useEffect, useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import moviesData from "./components/movies";
import "./App.css";

function App() {
  // Liste des films
  const [movies, setMovies] = useState(moviesData);

  // Filtres
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState("");

  // Films filtrés
  const [filteredMovies, setFilteredMovies] =
    useState(moviesData);

  // Nouveau film
  const [newMovie, setNewMovie] = useState({
    titre: "",
    description: "",
    posterURL: "",
    note: "",
  });

  // Filtrer les films
  useEffect(() => {
    const result = movies.filter((movie) => {
      const matchTitle = movie.titre
        .toLowerCase()
        .includes(title.toLowerCase());

      const matchRating =
        rating === "" ||
        movie.note >= Number(rating);

      return matchTitle && matchRating;
    });

    setFilteredMovies(result);
  }, [movies, title, rating]);

  // Ajouter un film
  const handleAddMovie = (e) => {
    e.preventDefault();

    if (
      !newMovie.titre ||
      !newMovie.description ||
      !newMovie.posterURL ||
      !newMovie.note
    ) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const movie = {
      id: Date.now(),
      titre: newMovie.titre,
      description: newMovie.description,
      posterURL: newMovie.posterURL,
      note: Number(newMovie.note),
    };

    setMovies([...movies, movie]);

    setNewMovie({
      titre: "",
      description: "",
      posterURL: "",
      note: "",
    });
  };

  return (
    <div className="app">

      <header>
        <h1>🎬 My Movie App</h1>
        <p>
          Découvrez mes films et séries préférés
        </p>
      </header>

      <section>
        <h2>🔎 Filtrer les films</h2>

        <Filter
          title={title}
          setTitle={setTitle}
          rating={rating}
          setRating={setRating}
        />
      </section>

      <section className="add-section">
        <h2>➕ Ajouter un film</h2>

        <form onSubmit={handleAddMovie}>

          <input
            type="text"
            placeholder="Titre du film"
            value={newMovie.titre}
            onChange={(e) =>
              setNewMovie({
                ...newMovie,
                titre: e.target.value,
              })
            }
          />

          <textarea
            placeholder="Description"
            value={newMovie.description}
            onChange={(e) =>
              setNewMovie({
                ...newMovie,
                description: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="URL du poster"
            value={newMovie.posterURL}
            onChange={(e) =>
              setNewMovie({
                ...newMovie,
                posterURL: e.target.value,
              })
            }
          />

          <input
            type="number"
            min="0"
            max="10"
            step="0.1"
            placeholder="Note sur 10"
            value={newMovie.note}
            onChange={(e) =>
              setNewMovie({
                ...newMovie,
                note: e.target.value,
              })
            }
          />

          <button type="submit">
            Ajouter le film
          </button>

        </form>
      </section>

      <section>
        <h2>🎥 Mes films</h2>

        <MovieList movies={filteredMovies} />
      </section>

    </div>
  );
}

export default App;