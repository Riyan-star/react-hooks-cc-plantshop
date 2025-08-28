import React, { useState } from "react";

function PlantCard({ plant }) {
  const [soldOut, setSoldOut] = useState(false);

  function handleSoldOutClick() {
    setSoldOut(!soldOut);
  }

  return (
    <li className="card">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>Price: ${plant.price}</p>
      {soldOut ? (
        <button className="primary" onClick={handleSoldOutClick}>
          Out of Stock
        </button>
      ) : (
        <button className="primary" onClick={handleSoldOutClick}>
          In Stock
        </button>
      )}
    </li>
  );
}

export default PlantCard;
