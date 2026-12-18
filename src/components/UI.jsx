import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Bookmark,
  Clock3,
  ChartNoAxesColumn,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useKitchen } from "../context/Kitchen";
export function Empty({ text }) {
  return (
    <center>
      <h2>{text}</h2>
      <Link to="/">Lihat semua resep</Link>
    </center>
  );
}
export function Save({ id }) {
  const { saved, toggle } = useKitchen();
  const active = saved.includes(id);
  return (
    <button
      className="save"
      aria-label={active ? "Batal simpan" : "Simpan resep"}
      aria-pressed={active}
      onClick={() => toggle(id)}
    >
      <Bookmark fill={active ? "currentColor" : "none"} />
    </button>
  );
}
export function Stats({ item: r }) {
  return (
    <div className="stats">
      <Clock3 />
      {r.prepTimeMinutes + r.cookTimeMinutes} menit <i />
      <ChartNoAxesColumn />
      {{ Easy: "Mudah", Medium: "Sedang", Hard: "Sulit" }[r.difficulty]}
      <span />
      <Star />
      {r.rating.toFixed(1)}
    </div>
  );
}
export function Card({ item: r, note }) {
  const { pathname, search } = useLocation();
  return (
    <article>
      <Link to={"/resep/" + r.id} state={{ from: pathname + search }}>
        <img
          src={"./" + r.id + ".webp"}
          alt=""
          onError={(e) => {
            if (e.target.src !== r.image) e.target.src = r.image;
          }}
        />
        <section>
          <small>{r.cuisine}</small>
          <h3>{r.name}</h3>
          <Stats item={r} />
          {note && <p>{note}</p>}
        </section>
      </Link>
      <Save id={r.id} />
    </article>
  );
}
export function Pagination({ page, total, onChange }) {
  if (total < 2) return null;
  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        aria-label="Sebelumnya"
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft />
      </button>
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          className={page === i + 1 ? "primary" : ""}
          onClick={() => onChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
      <button
        disabled={page === total}
        aria-label="Berikutnya"
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight />
      </button>
    </div>
  );
}
