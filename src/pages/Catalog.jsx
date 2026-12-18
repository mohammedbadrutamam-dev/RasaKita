import React, { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  LayoutGrid,
  Coffee,
  Sun,
  Moon,
  CakeSlice,
  Cookie,
  GlassWater,
  ArrowDownUp,
  Utensils,
  Salad,
} from "lucide-react";
import { Card, Pagination, Empty } from "../components/UI";
import { useKitchen } from "../context/Kitchen";

const categories = [
  ["", "Semua", LayoutGrid],
  ["Breakfast", "Sarapan", Coffee],
  ["Lunch", "Makan Siang", Sun],
  ["Dinner", "Makan Malam", Moon],
  ["Snack", "Camilan", Cookie],
  ["Dessert", "Dessert", CakeSlice],
  ["Beverage", "Minuman", GlassWater],
  ["Appetizer", "Pembuka", Salad],
  ["Side Dish", "Pendamping", Utensils],
];
const duration = (r) => r.prepTimeMinutes + r.cookTimeMinutes;
export default function Catalog({ mode }) {
  const { recipes, saved, notes } = useKitchen();
  const [params, set] = useSearchParams();
  const top = useRef();
  const q = params.get("q") || "";
  const category = params.get("kategori") || "";
  const sort = params.get("urut") || "";
  function change(key, value) {
    const next = new URLSearchParams(params);
    next.delete("hal");
    if (value) next.set(key, value);
    else next.delete(key);
    set(next, { replace: key === "q" });
  }
  const list = recipes.filter((r) => {
    if (mode === "saved" && !saved.includes(r.id)) return false;
    if (mode === "notes" && !notes[r.id]) return false;
    return (
      (!category ||
        r.mealType.some(
          (t) => t === category || (category === "Snack" && t === "Snacks"),
        )) &&
      [r.name, r.cuisine, ...r.ingredients, mode === "notes" ? notes[r.id] : ""]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase())
    );
  });
  if (sort === "nama") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  if (sort === "waktu") list.sort((a, b) => duration(a) - duration(b));
  const total = Math.ceil(list.length / 12);
  const page = Math.max(1, Math.min(total, parseInt(params.get("hal")) || 1));
  const search = (
    <label className="search">
      <Search />
      <input
        type="search"
        placeholder="Cari resep atau bahan makanan..."
        aria-label="Cari resep"
        value={q}
        onChange={(e) => change("q", e.target.value)}
      />
    </label>
  );
  return (
    <>
      {!mode && (
        <div className="hero">
          <h1>
            Mau masak <em>apa hari ini?</em>
          </h1>
          <p>Temukan inspirasi resep dari berbagai penjuru dunia.</p>
          {search}
        </div>
      )}
      <div className="title" ref={top}>
        <h2>
          {mode === "saved"
            ? "Resep Tersimpan"
            : mode === "notes"
              ? "Catatan Saya"
              : "Jelajahi Resep"}{" "}
          <small>{list.length} resep</small>
        </h2>
        <label className="sort">
          <ArrowDownUp />
          <select
            aria-label="Urutkan"
            value={sort}
            onChange={(e) => change("urut", e.target.value)}
          >
            <option value="">Urutan awal</option>
            <option value="rating">Rating tertinggi</option>
            <option value="nama">Nama A–Z</option>
            <option value="waktu">Tercepat</option>
          </select>
        </label>
      </div>
      {mode && search}
      <div className="filters">
        {categories.map(([key, label, Icon]) => (
          <button
            key={key}
            aria-pressed={category === key}
            className={category === key ? "primary" : ""}
            onClick={() => change("kategori", key)}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="grid">
          {list.slice((page - 1) * 12, page * 12).map((r) => (
            <Card key={r.id} item={r} note={mode === "notes" && notes[r.id]} />
          ))}
        </div>
      ) : (
        <Empty
          text={
            q || category
              ? "Tidak ada resep yang cocok"
              : mode === "saved"
                ? "Belum ada resep tersimpan"
                : mode === "notes"
                  ? "Buka resep untuk menulis catatan pertama"
                  : "Belum ada resep"
          }
        />
      )}
      <Pagination
        page={page}
        total={total}
        onChange={(n) => {
          change("hal", n);
          top.current.scrollIntoView();
        }}
      />
    </>
  );
}
