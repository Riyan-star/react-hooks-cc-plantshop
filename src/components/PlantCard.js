import React, { useState } from "react";

export default function PlantCard({ plant, onToggleSoldOut, onUpdatePrice, onDelete }) {
  const [newPrice, setNewPrice] = useState(plant.price);

  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.name} width="120" />
      <h3>{plant.name}</h3>
      <p>Price: KES {plant.price}</p>
      <button onClick={() => onToggleSoldOut(plant)}>
        {plant.soldOut ? "Mark Available" : "Mark Sold Out"}
      </button>
      <input
        type="number"
        value={newPrice}
        onChange={(e) => setNewPrice(e.target.value)}
      />
      <button onClick={() => onUpdatePrice(plant.id, newPrice)}>Update Price</button>
      <button onClick={() => onDelete(plant.id)}>Delete</button>
      {plant.soldOut && <span>❌ Sold Out</span>}
    </div>
  );
}
