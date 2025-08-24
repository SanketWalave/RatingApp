import React, { useState } from "react";
import { addShopRating } from "../services/NormalUser";

const RatingComponent = ({ shopId, onSuccess }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleRating = async (value) => {
    setRating(value); // highlight clicked rating
    setLoading(true);

    try {
      await addShopRating(shopId, value);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("Error submitting rating:", err);
      alert(err.message || "Failed to submit rating");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
      {[...Array(5)].map((_, i) => {
        const value = i + 1;
        return (
          <span
            key={value}
            onClick={() => handleRating(value)}
            onMouseEnter={() => setHover(value)}
            onMouseLeave={() => setHover(0)}
            style={{
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "1.5rem",
              color:
                value <= (hover || rating) ? "gold" : "lightgray",
              transition: "color 0.2s",
              pointerEvents: loading ? "none" : "auto",
            }}
          >
            ★
          </span>
        );
      })}
      {loading && <span style={{ fontSize: "0.8rem" }}>Saving...</span>}
    </div>
  );
};

export default RatingComponent;
