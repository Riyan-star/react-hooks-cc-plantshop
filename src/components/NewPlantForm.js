import React, { useState } from "react";

export default function NewPlantForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", image: "", price: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.image || !form.price) return;
    onAdd(form);
    setForm({ name: "", image: "", price: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Plant Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Image URL"
        value={form.image}
        onChange={(e) => setForm({ ...form, image: e.target.value })}
      />
      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />
      <button type="submit">Add Plant</button>
    </form>
  );
}
