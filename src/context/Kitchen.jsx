import React, { createContext, useContext, useState } from "react";
import { useRecipes } from "../hooks/useRecipes";
const Kitchen = createContext(null);
export const useKitchen = () => useContext(Kitchen);

export default function Provider({ children }) {
  const server = useRecipes();
  const [data, set] = useState(
    () =>
      JSON.parse(localStorage.getItem("rasakita-v1")) || {
        saved: [],
        notes: {},
      },
  );
  function update(changes) {
    const next = { ...data, ...changes };
    localStorage.setItem("rasakita-v1", JSON.stringify(next));
    set(next);
  }
  function toggle(id) {
    update({
      saved: data.saved.includes(id)
        ? data.saved.filter((i) => i !== id)
        : [...data.saved, id],
    });
  }
  function write(id, text) {
    update({ notes: { ...data.notes, [id]: text } });
  }
  return (
    <Kitchen.Provider value={{ ...server, ...data, toggle, write }}>
      {children}
    </Kitchen.Provider>
  );
}
