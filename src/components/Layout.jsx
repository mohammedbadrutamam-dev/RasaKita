import React, { useEffect } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { ChefHat, Compass, Bookmark, NotebookPen, Shuffle } from "lucide-react";
import { useKitchen } from "../context/Kitchen";
export default function Layout() {
  const { recipes, loading, error, offline, reload } = useKitchen();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  function random() {
    const options = recipes.filter((r) => pathname !== "/resep/" + r.id);
    const item = options[Math.floor(Math.random() * options.length)];
    if (item) navigate("/resep/" + item.id);
  }
  return (
    <>
      <header>
        <div className="wrap bar">
          <Link className="logo" to="/">
            <ChefHat />
            <span>
              Rasa<b>Kita</b>
            </span>
          </Link>
          <nav>
            <NavLink end to="/">
              <Compass />
              Jelajahi
            </NavLink>
            <NavLink to="/tersimpan">
              <Bookmark />
              Tersimpan
            </NavLink>
            <NavLink to="/catatan">
              <NotebookPen />
              Catatan
            </NavLink>
          </nav>
          <button
            className="primary"
            disabled={!recipes?.length}
            onClick={random}
          >
            <Shuffle />
            Resep Acak
          </button>
        </div>
      </header>
      <main className="wrap">
        {loading ? (
          <p role="status">Memuat resep…</p>
        ) : (
          <>
            {(error || offline) && (
              <p role="alert">
                API gagal diakses.{" "}
                {offline
                  ? "Menampilkan salinan lokal."
                  : "Resep tidak dapat dimuat."}{" "}
                <button onClick={reload}>Coba lagi</button>
              </p>
            )}
            {recipes && <Outlet />}
          </>
        )}
      </main>
    </>
  );
}

