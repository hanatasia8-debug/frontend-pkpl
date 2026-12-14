# Laporan Lab Session Modul 6 — Web Performance Testing (Lighthouse Lokal)

## 1. General Information

| Atribut | Detail |
|---|---|
| **Nama Proyek** | Portal Web & Direktori UMKM "Lokal Pringgodani" (`frontend-pkpl`) |
| **Target URL (SUT)** | `http://localhost:3000` (Halaman Beranda / Root URL) |
| **Mode Server** | Next.js Production Build (`npm run build` + `npx next start -H 127.0.0.1 -p 3000`) |
| **Isolasi API** | Local Mock REST API Server (`cypress/support/mock-api-server.cjs` pada `http://127.0.0.1:4010/api`) — **0 request ke situs produksi** |
| **Versi Next.js** | `16.2.12` (Turbopack Production Build) |
| **Versi Node.js / npm** | `v26.6.0` / `11.18.0` |
| **Browser Target** | Google Chrome `159.0.8154.58` (`--headless=new --no-sandbox`) |
| **Tool & Versi** | Google Lighthouse `13.8.0` (dijalankan on-demand via `npx --yes lighthouse`) |
| **Tanggal & Waktu Eksekusi** | 14 Desember 2026 (`2026-12-14T08:45:04Z` Desktop · `2026-12-14T08:45:12Z` Mobile / ~15:45 WIB) |
| **Kategori & Preset Audit** | `performance` — **Mode Desktop** (`--preset=desktop`) & **Mode Mobile** (default Moto G Power + Slow 4G throttling) |
| **Branch Git** | `testing` (`package.json`, `package-lock.json`, dan branch `main` tidak diubah) |

---

## 2. Testing Summary (Desktop vs Mobile)

| Metrik Performa | Desktop (`--preset=desktop`) | Skor Desktop | Mobile (Default Lighthouse) | Skor Mobile | Keterangan |
|---|---:|---:|---:|---:|---|
| **Performance Score** | **99 / 100** | 99 | **83 / 100** | 83 | Desktop sangat baik (hijau); Mobile kategori *Needs Improvement* (oranye) karena LCP |
| **First Contentful Paint (FCP)** | **0.3 s** (`335.8 ms`) | 1.00 | **0.9 s** (`904.6 ms`) | 1.00 | Sangat cepat di kedua perangkat |
| **Largest Contentful Paint (LCP)** | **0.9 s** (`910.8 ms`) | 0.96 | **4.7 s** (`4,729.6 ms`) | 0.32 | **Bottleneck utama di Mobile** (elemen LCP: hero `<h1>`) |
| **Total Blocking Time (TBT)** | **0 ms** (`0 ms`) | 1.00 | **0 ms** (`2 ms`) | 1.00 | Main thread responsif tanpa blocking task panjang |
| **Cumulative Layout Shift (CLS)** | **0** (`0.000`) | 1.00 | **0** (`0.000`) | 1.00 | Stabilitas visual sempurna, nol pergeseran tata letak |
| **Speed Index (SI)** | **0.7 s** (`732.3 ms`) | 1.00 | **0.9 s** (`904.6 ms`) | 1.00 | Konten above-the-fold tervisualisasi cepat |
| **Time to Interactive (TTI)** | **0.9 s** (`916.8 ms`) | 1.00 | **4.8 s** (`4,782.1 ms`) | 0.79 | Interaktivitas penuh di Mobile melambat mengikuti LCP |
| **Server Response Time (TTFB)** | **10 ms** (`11 ms`) | 1.00 | **10 ms** (`6 ms`) | 1.00 | Respon server Next.js lokal sangat cepat |
| **Total Byte Weight (Page Size)** | **825 KiB** (`844,511 B` / `0.81 MB`) | 1.00 | **814 KiB** (`833,266 B` / `0.79 MB`) | 1.00 | Didominasi 3 file logo PNG duplikat (~476 KB) |
| **Total Network Requests** | **33** (`resource-summary`) / **35** (`network-requests`) | — | **27** (`resource-summary`) / **29** (`network-requests`) | — | Seluruhnya first-party lokal (`0` third-party) |

---

## 3. Element Size & Request Distribution (`resource-summary`)

### A. Mode Desktop (`Total: 33 requests · 832,607 B / 813.1 KiB`)

| Tipe Konten | Jumlah Request | Transfer Size (Bytes) | Ukuran (KiB) | Persentase Ukuran |
|---|---:|---:|---:|---:|
| **Image** | 3 | 340,322 B | 332.35 KiB | **40.87%** |
| **Script (JS)** | 13 | 270,243 B | 263.91 KiB | **32.46%** |
| **Other** *(termasuk `favicon.png`, XHR/RSC)* | 15 | 181,237 B | 176.99 KiB | **21.77%** |
| **Document (HTML)** | 1 | 21,132 B | 20.64 KiB | **2.54%** |
| **Stylesheet (CSS)** | 1 | 19,673 B | 19.21 KiB | **2.36%** |
| **Font** | 0 | 0 B | 0.00 KiB | 0.00% |
| **Media** | 0 | 0 B | 0.00 KiB | 0.00% |
| **Third-party** | 0 | 0 B | 0.00 KiB | 0.00% |
| **Total** | **33** | **832,607 B** | **813.09 KiB** | **100.00%** |

### B. Mode Mobile (`Total: 27 requests · 821,362 B / 802.1 KiB`)

| Tipe Konten | Jumlah Request | Transfer Size (Bytes) | Ukuran (KiB) | Persentase Ukuran |
|---|---:|---:|---:|---:|
| **Image** | 3 | 340,322 B | 332.35 KiB | **41.43%** |
| **Script (JS)** | 13 | 270,243 B | 263.91 KiB | **32.90%** |
| **Other** *(termasuk `favicon.png`, XHR/RSC)* | 9 | 169,992 B | 166.01 KiB | **20.70%** |
| **Document (HTML)** | 1 | 21,132 B | 20.64 KiB | **2.57%** |
| **Stylesheet (CSS)** | 1 | 19,673 B | 19.21 KiB | **2.40%** |
| **Font** | 0 | 0 B | 0.00 KiB | 0.00% |
| **Media** | 0 | 0 B | 0.00 KiB | 0.00% |
| **Third-party** | 0 | 0 B | 0.00 KiB | 0.00% |
| **Total** | **27** | **821,362 B** | **802.11 KiB** | **100.00%** |

> **Catatan:** Perbedaan tipis antara `resource-summary` (`832,607 B` / 33 reqs Desktop; `821,362 B` / 27 reqs Mobile) dan `total-byte-weight` (`844,511 B` / 35 reqs Desktop; `833,266 B` / 29 reqs Mobile) berasal dari 2 request internal/preflight tambahan pada daftar mentah `network-requests`.

---

## 4. Top 10 Network Requests Terbesar (by Transfer Size)

Daftar 10 berkas dengan *transfer size* terbesar identik pada pengujian Desktop maupun Mobile:

| # | URL Path | Tipe | MIME Type | Status | Transfer Size | Uncompressed Size |
|---:|---|---|---|---:|---:|---:|
| 1 | `/images/favicon.png` | Other | `image/png` | 200 | **158,809 B** (`155.1 KiB`) | 158,275 B |
| 2 | `/images/logo.png` | Image | `image/png` | 200 | **158,809 B** (`155.1 KiB`) | 158,275 B |
| 3 | `/images/logo-desa.png` | Image | `image/png` | 200 | **158,809 B** (`155.1 KiB`) | 158,275 B |
| 4 | `/_next/static/chunks/02z7vqang-5s1.js` | Script | `application/javascript` | 200 | **71,712 B** (`70.0 KiB`) | 227,538 B |
| 5 | `/_next/static/chunks/2vvgzsf__o9ll.js` | Script | `application/javascript` | 200 | **40,680 B** (`39.7 KiB`) | 121,777 B |
| 6 | `/_next/static/chunks/1qv17i58e1sr3.js` | Script | `application/javascript` | 200 | **39,324 B** (`38.4 KiB`) | 141,735 B |
| 7 | `/_next/static/chunks/2cb7s51s1rv5e.js` | Script | `application/javascript` | 200 | **23,620 B** (`23.1 KiB`) | 71,623 B |
| 8 | `/images/placeholder-avatar.jpg` | Image | `text/html` | **404** | **22,704 B** (`22.2 KiB`) | 22,704 B |
| 9 | `/` (Root Document) | Document | `text/html` | 200 | **21,132 B** (`20.6 KiB`) | 113,357 B |
| 10 | `/_next/static/chunks/16_cwet3xhc51.css` | Stylesheet | `text/css` | 200 | **19,673 B** (`19.2 KiB`) | 120,358 B |

**Temuan Kritis dari Detailed File Request:**
* Tiga file PNG teratas (`/images/favicon.png`, `/images/logo.png`, `/images/logo-desa.png`) memiliki ukuran identik **158,809 B** masing-masing (total **476,427 B** atau **~56.4%** dari keseluruhan payload halaman).
* Request #8 (`/images/placeholder-avatar.jpg`) mengembalikan **HTTP 404** berupa dokumen HTML error sebesar **22.2 KiB** — menandakan referensi aset gambar rusak/hilang di `public/images/`.

---

## 5. Improvement Recommendations / Diagnostics & Opportunities

Daftar seluruh audit dengan skor `< 0.9` pada Lighthouse Desktop & Mobile beserta rekomendasi perbaikan konkret untuk proyek Next.js ini:

| Audit ID & Judul | Skor (Desktop / Mobile) | Estimasi Penghematan (`displayValue`) | Akar Masalah & Rekomendasi Perbaikan Next.js |
|---|---|---|---|
| **`largest-contentful-paint`** (Mobile LCP) | `0.96` / **`0.32`** | Mobile `4.7 s` (target `< 2.5 s`) | Elemen LCP adalah `<h1 class="font-display-hero ...">` di section hero. Kurangi delay render di jaringan lambat dengan menghapus animasi opacity-0 awal pada hero, memangkas CSS render-blocking, dan menghindari hydration mismatch `src/app/layout.tsx`. |
| **`image-delivery-insight`** (*Improve image delivery*) | `0.50` / `0.50` | **284 KiB** (Desktop) / **154 KiB** (Mobile) | `/images/logo.png` (`512×512`, `158 KB`) ditampilkan hanya `34×34`/`38×38 px` dan memakai `<img>` biasa dengan `loading="lazy"` di navbar. Gunakan komponen `next/image` (otomatis WebP/AVIF + responsive `sizes`), hapus duplikasi 3 file PNG (`favicon.png`/`logo.png`/`logo-desa.png`), dan buat favicon terkompresi `32×32`/`48×48` (`< 5 KB`). |
| **`unused-javascript`** (*Reduce unused JavaScript*) | **`0.00`** / **`0.00`** | **47 KiB** (`40–50 ms` Desktop / **`300 ms` LCP Mobile**) | Chunk `02z7vqang-5s1.js` (35% tidak terpakai, ~24.9 KiB) dan `2vvgzsf__o9ll.js` (58.5% tidak terpakai, ~23.4 KiB) dimuat langsung di initial load. Terapkan *code-splitting* via `next/dynamic({ ssr: false })` untuk komponen interaktif di bawah lipatan layar (misal modal carousel `kkn-3d-carousel-modal` dan preview peta). |
| **`render-blocking-insight`** (*Render-blocking requests*) | `0.50` / **`0.00`** | **150 ms** FCP & LCP (Mobile) | Berkas CSS global `_next/static/chunks/16_cwet3xhc51.css` (`19.2 KiB`) memblokir render awal. Aktifkan *critical CSS* / kurangi utilitas CSS yang tidak dipakai dan pisahkan gaya khusus panel admin agar tidak ikut ter-bundle pada beranda publik. |
| **`bf-cache`** (*Page prevented back/forward cache restoration*) | **`0.00`** / **`0.00`** | 2 failure reasons (`Cache-Control: no-store`) | Halaman beranda `/` bersifat Dynamic SSR (`ƒ /`) dengan header `Cache-Control: no-store` yang memblokir Back/Forward Cache. Ubah halaman publik menjadi ISR (`export const revalidate = 60`) atau gunakan header `public, s-maxage=60, stale-while-revalidate=300`. |
| **`legacy-javascript-insight`** (*Legacy JavaScript*) | `0.50` / `0.50` | **14 KiB** | Beberapa polyfill ES lama masih ter-bundle. Perbarui target `browserslist` di proyek untuk browser modern (ES2020+/ESM) agar bundle JS lebih ringkas. |
| **`max-potential-fid`** (*Max Potential First Input Delay*) | `0.76` / `1.00` | `170 ms` (Desktop) | Kurangi beban eksekusi JS saat hidrasi awal (terkait `unused-javascript` dan `framer-motion` / `scroll-reveal`). |
| **`network-dependency-tree-insight`** (*Network dependency tree*) | **`0.00`** / **`0.00`** | Rantai request kritis | Rampingkan rantai permintaan awal dengan menghapus request gambar 404 (`/images/placeholder-avatar.jpg`) dan melakukan konsolidasi aset logo. |
| **Temuan Bonus: Broken Asset 404** | Status `404` | **22.2 KiB** terbuang | Tambahkan file `public/images/placeholder-avatar.jpg` atau ganti fallback avatar dengan komponen SVG/ikon agar tidak memicu request 404 setiap kali beranda dibuka. |

---

## 6. Status Git & Lokasi File Laporan HTML

* Folder `.perf-reports/` sudah didaftarkan ke `.git/info/exclude` dan **tidak muncul di `git status`**.
* `package.json`, `package-lock.json`, branch `main`, suite Vitest Modul 4, dan suite Cypress Modul 5 tidak diubah.
* Laporan interaktif HTML (siap dibuka langsung di Chrome untuk screenshot bukti):
  * **Desktop HTML:** `/Users/aria/Documents/FRONTEND/frontend-pkpl/.perf-reports/lighthouse-lokal-desktop.report.html`
  * **Mobile HTML:** `/Users/aria/Documents/FRONTEND/frontend-pkpl/.perf-reports/lighthouse-lokal-mobile.report.html`
