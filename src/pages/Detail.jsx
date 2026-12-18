import React, { useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useKitchen } from "../context/Kitchen";
import { Empty, Save, Stats } from "../components/UI";

function Note({ id }) {
  const { notes, write } = useKitchen();
  const [value, set] = useState(notes[id] || "");
  const [message, show] = useState("");
  function submit(e) {
    e.preventDefault();
    if (value.trim().length < 3)
      return show("Catatan wajib diisi minimal 3 karakter.");
    write(id, value.trim());
    show("Catatan tersimpan di perangkat ini.");
  }
  return (
    <form onSubmit={submit}>
      <h2>
        <label htmlFor="note">Catatan Saya</label>
      </h2>
      <textarea
        id="note"
        placeholder="Tulis tips atau perubahan resep..."
        value={value}
        onChange={(e) => {
          set(e.target.value);
          show("");
        }}
      />
      <button className="primary">Simpan Catatan</button>{" "}
      {notes[id] && (
        <button
          type="button"
          onClick={() => {
            write(id, "");
            set("");
            show("Catatan dihapus.");
          }}
        >
          Hapus
        </button>
      )}
      <p role="status">{message}</p>
    </form>
  );
}
export default function Detail() {
  const { id } = useParams();
  const { state } = useLocation();
  const { recipes } = useKitchen();
  const r = recipes.find((item) => String(item.id) === id);
  if (!r) return <Empty text="Resep tidak ditemukan" />;
  return (
    <>
      <Link className="back" to={state?.from || "/"}>
        <ArrowLeft /> Kembali
      </Link>
      <div className="detail">
        <div>
          <div className="photo">
            <img
              src={r.image}
              onError={(e) => {
                e.target.onerror = null;
                if (
                  !e.target.src.endsWith("/" + id + ".webp") ||
                  e.target.src.startsWith("https://cdn.")
                )
                  e.target.src = "./" + id + ".webp";
              }}
              alt={r.name}
            />
            <Save id={r.id} />
          </div>
          <Note key={id} id={id} />
        </div>
        <div>
          <small>{r.cuisine}</small>
          <h1>{r.name}</h1>
          <Stats item={r} />
          <p>
            {r.servings} porsi · {r.caloriesPerServing} kkal per porsi ·{" "}
            {r.reviewCount} ulasan
          </p>
          <h2>Bahan</h2>
          <ul>
            {r.ingredients.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h2>Cara Memasak</h2>
          <ol>
            {r.instructions.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
