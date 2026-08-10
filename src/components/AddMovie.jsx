import React, { useState } from "react";

const AddMovie = ({ onAddMovie }) => {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    trailerURL: "",
    rating: 1,
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.description) return;
    onAddMovie({
      ...newMovie,
      id: Date.now(),
      rating: Number(newMovie.rating),
    });
    // Reset from state
    setNewMovie({
      title: "",
      description: "",
      posterURL: "",
      trailerURL: "",
      rating: 1,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        maxWidth: "300px",
        marginBottom: "20px",
      }}
    >
      <h3>Add New Movie</h3>
      <input
        name="title"
        placeholder="Title"
        value={newMovie.title}
        onChange={handleChange}
        required
      />
      <input
        name="description"
        placeholder="Description"
        value={newMovie.description}
        onChange={handleChange}
        required
      />
      <input
        name="posterURL"
        placeholder="Poster Image URL"
        value={newMovie.posterURL}
        onChange={handleChange}
        required
      />
      <input
        name="rating"
        type="number"
        min="1"
        max="5"
        placeholder="Rating (1-5)"
        value={newMovie.rating}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Movie</button>
    </form>
  );
};

export default AddMovie;
