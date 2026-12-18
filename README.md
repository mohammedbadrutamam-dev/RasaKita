# RasaKita

[Jalankan aplikasi](https://mohammedbadrutamam-dev.github.io/RasaKita/) · [Contoh detail resep](https://mohammedbadrutamam-dev.github.io/RasaKita/#/resep/1)

Katalog 50 resep dari [DummyJSON Recipes](https://dummyjson.com/recipes?limit=0). Cari nama atau bahan dalam bahasa Inggris, pilih kategori, lalu urutkan berdasarkan nama, rating, atau waktu memasak. Setiap halaman memuat maksimal 12 resep. Klik ikon penanda untuk menyimpan resep. Buka detail untuk menulis, mengubah, atau menghapus catatan.

## Cara kerja

- **Routing** di src/main.jsx memakai HashRouter agar tautan langsung tetap bisa dibuka di GitHub Pages. Layout menjadi induk dan Outlet menampilkan halaman anak sesuai URL. Link dan NavLink berpindah halaman tanpa memuat ulang dokumen.
- **Rute** mencakup `#/` untuk jelajah, `#/tersimpan`, `#/catatan`, dan `#/resep/:id`. Detail membaca ID melalui useParams.
- **Local state** menyimpan pesan validasi dan konfirmasi. **Form state** menghubungkan nilai textarea dengan useState dan onChange. Catatan wajib memuat minimal tiga karakter setelah spasi di kedua ujung dibuang.
- **Global state** memakai Context API untuk daftar tersimpan dan catatan. localStorage mempertahankan data setelah reload di browser yang sama. Data pribadi ini tidak dikirim ke API.
- **Server state** dikelola custom hook useRecipes. Hook memanggil fetchRecipes saat aplikasi dibuka, mengelola loading, kegagalan, percobaan ulang dan membatalkan permintaan saat komponen dilepas. Jika API gagal, aplikasi memberi peringatan dan mencoba salinan JSON lokal. Hasil kosong menampilkan pesan dan tautan kembali.
- **URL state** memakai useSearchParams untuk q, kategori, urut dan hal. Contohnya [pencarian chicken](https://mohammedbadrutamam-dev.github.io/RasaKita/#/?q=chicken&urut=rating). Pencarian, filter, pengurutan dan pagination berjalan di browser setelah data diterima.

## Struktur

| Folder | Tanggung jawab |
| --- | --- |
| src/components | Layout dan komponen bersama Card, Save, Stats, Empty, Pagination |
| src/pages | Catalog untuk tiga tampilan daftar dan Detail untuk resep serta formulir |
| src/hooks | useRecipes untuk siklus pengambilan data |
| src/services | Akses API melalui fetch |
| src/context | Kitchen untuk berbagi data dan aksi |
| public | Salinan data dan foto resep dari DummyJSON |

## Menjalankan proyek

Gunakan Node.js 22.12+ atau versi LTS lebih baru. Jalankan `npm ci` lalu `npm run dev`. Untuk produksi jalankan `npm run build`. Setelah build, `npm test` menjalankan Playwright di Chrome lokal dan memperbarui screenshot. GitHub Pages menayangkan isi dist dari cabang gh-pages. Perubahan main perlu dibangun dan diterbitkan kembali.

## Screenshot

[Halaman utama](screenshots/utama.png) · [Detail resep](screenshots/detail.png) · [Catatan dan simpan](screenshots/catatan.png) · [Tampilan ponsel](screenshots/ponsel.png)

