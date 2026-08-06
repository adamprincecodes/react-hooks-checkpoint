import React from "react";

const Filter = ({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter,
}) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        marginBottom: "20px",
      }}
    >
      <input
        type="text"
        placeholder="Filter by title..."
        value={titleFilter}
        style={{ width: "200px" }}
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Filter by rating..."
        min="1"
        max="5"
        style={{ width: "150px" }}
        value={ratingFilter}
        onChange={(e) => setRatingFilter(e.target.value)}
      />
    </div>
  );
};

export default Filter;
