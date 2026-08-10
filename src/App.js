import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { initialMovies } from "./initialMovies";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";
import MovieDetails from "./components/MovieDetails";

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter
      ? movie.rating >= Number(ratingFilter)
      : true;
    return matchesTitle && matchesRating;
  });

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div
            style={{
              padding: "24px",
              fontFamily: "sans-serif",
              backgroundColor: "#f4f4f4",
              margin: "0px",
            }}
          >
            <div
              style={{
                backgroundColor: "#b3a5a575",
                width: "100%",
                borderRadius: "5px",
              }}
            >
              <h1 style={{ color: "#548491", textAlign: "center" }}>
                Movie App
              </h1>
            </div>
            <div
              style={{
                padding: "24px",
                fontFamily: "sans-serif",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Filter
                titleFilter={titleFilter}
                setTitleFilter={setTitleFilter}
                ratingFilter={ratingFilter}
                setRatingFilter={setRatingFilter}
              />
            </div>
            <AddMovie onAddMovie={handleAddMovie} />
            <div
              style={{
                padding: "24px",
                fontFamily: "sans-serif",
                backgroundColor: "#f4f4f4",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <h2>Movie List</h2>
              <MovieList movies={filteredMovies} />
            </div>
          </div>
        }
      />
      <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
    </Routes>
  );
}

export default App;
