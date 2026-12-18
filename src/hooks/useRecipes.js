import { useEffect, useState } from "react";
import { fetchRecipes } from "../services/recipes";

export function useRecipes() {
  const [attempt, retry] = useState(0);
  const [state, set] = useState({ loading: true });
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    set({ loading: true });
    async function load() {
      try {
        const recipes = await fetchRecipes(signal);
        if (!signal.aborted) set({ recipes });
      } catch {
        if (signal.aborted) return;
        try {
          const recipes = await fetchRecipes(signal, true);
          if (!signal.aborted) set({ recipes, offline: true });
        } catch {
          if (!signal.aborted) set({ error: true });
        }
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);
  return { ...state, reload: () => retry((x) => x + 1) };
}
