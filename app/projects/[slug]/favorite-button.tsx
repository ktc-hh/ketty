"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={() => setIsFavorite((current) => !current)}
      style={{
        display: "block",
        marginTop: "20px",
        padding: "10px 16px",
        border: 0,
        borderRadius: "6px",
        background: isFavorite ? "#166534" : "#1d4ed8",
        color: "white",
        cursor: "pointer",
        font: "inherit",
      }}
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}