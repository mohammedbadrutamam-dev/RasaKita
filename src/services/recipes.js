export async function fetchRecipes(signal, offline = false) {
  const response = await fetch(
    offline ? "./recipes.json" : "https://dummyjson.com/recipes?limit=0",
    { signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]) },
  );
  if (!response.ok) throw Error("Resep gagal dimuat");
  const { recipes } = await response.json();
  if (!Array.isArray(recipes)) throw Error("Format data salah");
  return recipes;
}
