import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import RatingComponent from "./RatingComponent";

const RateShop = () => {
  const { id } = useParams(); // ✅ get shopId
  const navigate = useNavigate();

  return (
    <div className="rate-shop-page">
      <h2>Rate This Shop</h2>
      <RatingComponent shopId={id} onSuccess={() => navigate("/userDashboard")} />
    </div>
  );
};

export default RateShop;
