import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";
import Provider from "./context/Kitchen";
import Layout from "./components/Layout";
import Catalog from "./pages/Catalog";
import Detail from "./pages/Detail";
import { Empty } from "./components/UI";
import "@fontsource-variable/plus-jakarta-sans";
import "./style.css";

createRoot(document.getElementById("root")).render(
  <HashRouter>
    <Provider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Catalog />} />
          <Route path="tersimpan" element={<Catalog mode="saved" />} />
          <Route path="catatan" element={<Catalog mode="notes" />} />
          <Route path="resep/:id" element={<Detail />} />
          <Route path="*" element={<Empty text="Halaman tidak ditemukan" />} />
        </Route>
      </Routes>
    </Provider>
  </HashRouter>,
);
