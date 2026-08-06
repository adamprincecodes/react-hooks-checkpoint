import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        width: "200px",
      }}
    >
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{ width: "100%", height: "300px", objectFit: "cover" }}
      />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <p>
        <strong>Rating:</strong> {movie.rating} / 5
      </p>
    </div>
  );
};

export default MovieCard;
