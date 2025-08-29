import React, { useEffect, useState, useMemo } from "react";
import PlantList from "./components/PlantList";
import NewPlantForm from "./components/NewPlantForm";
import Search from "./components/Search";
import "./App.css";

const BASE_URL = "http://localhost:6001/plants";

export default function App() {
  const [plants, setPlants] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch plants on load
  useEffect(() => {
    fetch(BASE_URL)
      .then((res) => res.json())
      .then((data) => setPlants(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // Add new plant
  const handleAddPlant = async (form) => {
    const payload = {
      name: form.name,
      image: form.image,
      price: Number(form.price),
      soldOut: false
    };
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const created = await res.json();
    setPlants((prev) => [...prev, created]);
  };

  // Toggle sold out
  const handleToggleSoldOut = async (plant) => {
    const res = await fetch(`${BASE_URL}/${plant.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ soldOut: !plant.soldOut })
    });
    const updated = await res.json();
    setPlants((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  // Update price
  const handleUpdatePrice = async (id, price) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: Number(price) })
    });
    const updated = await res.json();
    setPlants((prev) => prev.map((p) => (p.id === id ? updated : p)));
  };

  // Delete plant
  const handleDelete = async (id) => {
    await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    setPlants((prev) => prev.filter((p) => p.id !== id));
  };

  // Filtered plants
  const filteredPlants = useMemo(() => {
    return plants.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [plants, search]);

  return (
    <div className="app">
      <h1>🌱 Plantsy Admin</h1>

      <Search value={search} onChange={setSearch} />

      <NewPlantForm onAdd={handleAddPlant} />

      <PlantList
        plants={filteredPlants}
        onToggleSoldOut={handleToggleSoldOut}
        onUpdatePrice={handleUpdatePrice}
        onDelete={handleDelete}
      />
    </div>
  );
}
