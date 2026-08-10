import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const MovieDetails = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Movie not found!</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
    >
      <div
        style={{
          backgroundColor: "#d1d5db",
          padding: "10px",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ margin: 0, color: "#4b7bec" }}>{movie.title} - Details</h1>
      </div>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          backgroundColor: "#fff",
          padding: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "6px 12px",
            marginBottom: "20px",
            cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>

        <h2>{movie.title}</h2>
        <p style={{ fontSize: "15px", color: "#444", lineHeight: "1.5" }}>
          {movie.description}
        </p>
        <p>
          <strong>Rating:</strong> {movie.rating} / 5
        </p>

        {/* Embedded Trailer */}
        <div
          style={{
            marginTop: "20px",
            position: "relative",
            paddingBottom: "56.25%",
            height: 0,
            overflow: "hidden",
            borderRadius: "6px",
          }}
        >
          <iframe
            src={movie.trailerURL}
            title={`${movie.title} Trailer`}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "none",
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
