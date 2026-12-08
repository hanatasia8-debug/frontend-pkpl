/**
 * Local Mock REST API Server untuk pengujian E2E Cypress terisolasi (port 4010).
 * Menyediakan data deterministik bagi Next.js Server Components (SSR) & browser
 * tanpa pernah menghubungi server produksi https://lokalpringgodani.my.id.
 */
const http = require("node:http");

const PORT = Number(process.env.MOCK_API_PORT || 4010);

const UMKM_CATEGORIES = [
  { id: "cat-1", value: "kuliner", slug: "kuliner", label: "Kuliner", name: "Kuliner", umkmCount: 2 },
  { id: "cat-2", value: "kerajinan", slug: "kerajinan", label: "Kerajinan", name: "Kerajinan", umkmCount: 1 },
];

const UMKMS = [
  {
    id: "umkm-1",
    name: "Kerupuk Puli Ibu Siti",
    slug: "kerupuk-puli-siti",
    category: "Kuliner",
    categorySlug: "kuliner",
    description: "Produsen kerupuk puli renyah khas Dusun Krajan Desa Pringgodani tanpa bahan pengawet.",
    logo: "/images/logo-desa.png",
    coverUrl: "/images/logo-desa.png",
    phone: "081234567890",
    whatsappNumber: "6281234567890",
    address: "Dusun Krajan RT 02/RW 01, Desa Pringgodani",
    ownerName: "Ibu Siti Aminah",
    latitude: -8.2811,
    longitude: 112.5664,
    openDay: "Senin - Sabtu",
    startTime: "08:00",
    endTime: "17:00",
    since: 2018,
    publishedAt: "2026-10-15T08:00:00.000Z",
    gallery: [],
    products: [
      {
        id: "prod-1",
        name: "Kerupuk Puli Original 250g",
        price: 15000,
        description: "Kerupuk puli gurih siap goreng kemasan 250 gram.",
        imageUrl: "/images/logo-desa.png",
      },
    ],
    potential: null,
  },
  {
    id: "umkm-2",
    name: "Kopi Lereng Pringgodani",
    slug: "kopi-lereng-pringgodani",
    category: "Kuliner",
    categorySlug: "kuliner",
    description: "Olahan biji kopi robusta petik merah dari kebun warga Dusun Krajan.",
    logo: "/images/logo-desa.png",
    coverUrl: "/images/logo-desa.png",
    phone: "081298765432",
    whatsappNumber: "6281298765432",
    address: "Dusun Krajan RT 04/RW 02, Desa Pringgodani",
    ownerName: "Bapak Hendra",
    latitude: -8.282,
    longitude: 112.567,
    openDay: "Senin - Minggu",
    startTime: "07:00",
    endTime: "20:00",
    since: 2020,
    publishedAt: "2026-10-16T08:00:00.000Z",
    gallery: [],
    products: [
      {
        id: "prod-2",
        name: "Kopi Robusta Bubuk 200g",
        price: 28000,
        description: "Kopi robusta sangrai medium aroma kuat.",
        imageUrl: "/images/logo-desa.png",
      },
    ],
    potential: null,
  },
  {
    id: "umkm-3",
    name: "Anyaman Bambu D'Anyamin",
    slug: "d-anyamin",
    category: "Kerajinan",
    categorySlug: "kerajinan",
    description: "Kerajinan besek, tampah, dan dekorasi anyaman bambu karya pengrajin lokal.",
    logo: "/images/logo-desa.png",
    coverUrl: "/images/logo-desa.png",
    phone: "085712345678",
    whatsappNumber: "6285712345678",
    address: "Dusun Sumberejo RT 01/RW 03, Desa Pringgodani",
    ownerName: "Ibu Sulastri",
    latitude: -8.283,
    longitude: 112.568,
    openDay: "Senin - Jumat",
    startTime: "08:00",
    endTime: "16:00",
    since: 2016,
    publishedAt: "2026-10-17T08:00:00.000Z",
    gallery: [],
    products: [
      {
        id: "prod-3",
        name: "Besek Bambu Hantaran",
        price: 12000,
        description: "Besek bambu halus ukuran 20x20 cm.",
        imageUrl: "/images/logo-desa.png",
      },
    ],
    potential: null,
  },
];

const NEWS_CATEGORIES = [
  { id: "ncat-1", name: "Kegiatan Desa", slug: "kegiatan-desa", newsCount: 2 },
  { id: "ncat-2", name: "Ekonomi UMKM", slug: "ekonomi-umkm", newsCount: 1 },
];

const NEWS_ITEMS = [
  {
    id: "news-1",
    title: "Pelatihan Digitalisasi UMKM Desa Pringgodani Tahun 2026",
    slug: "pelatihan-digitalisasi-umkm-desa-pringgodani",
    summary: "Pemerintah Desa Pringgodani mengadakan pelatihan pemasaran digital bagi pelaku UMKM lokal.",
    excerpt: "Pemerintah Desa Pringgodani mengadakan pelatihan pemasaran digital bagi pelaku UMKM lokal.",
    coverImage: "/images/logo-desa.png",
    coverUrl: "/images/logo-desa.png",
    categoryId: "ncat-2",
    categoryName: "Ekonomi UMKM",
    categorySlug: "ekonomi-umkm",
    authorName: "Admin Desa Pringgodani",
    authorRole: "Redaksi Desa",
    publishedAt: "2026-10-18T09:00:00.000Z",
    readingTimeMinutes: 3,
    contentSections: [
      {
        id: "blk-1",
        blockOrder: 1,
        sectionTitle: "Pendampingan Katalog Digital",
        paragraph: "Pelaku UMKM Dusun Krajan dan Sumberejo mengikuti pendampingan foto produk dan promosi WhatsApp.",
      },
    ],
  },
  {
    id: "news-2",
    title: "Kerja Bakti Pembersihan Saluran Irigasi Warga",
    slug: "kerja-bakti-saluran-irigasi-warga",
    summary: "Warga bergotong royong membersihkan saluran irigasi menjelang musim tanam.",
    excerpt: "Warga bergotong royong membersihkan saluran irigasi menjelang musim tanam.",
    coverImage: "/images/logo-desa.png",
    coverUrl: "/images/logo-desa.png",
    categoryId: "ncat-1",
    categoryName: "Kegiatan Desa",
    categorySlug: "kegiatan-desa",
    authorName: "Sekretariat Desa",
    authorRole: "Pemerintah Desa",
    publishedAt: "2026-10-12T07:30:00.000Z",
    readingTimeMinutes: 2,
    contentSections: [
      {
        id: "blk-2",
        blockOrder: 1,
        sectionTitle: "Gotong Royong Pagi",
        paragraph: "Kegiatan berlangsung lancar dengan partisipasi seluruh perangkat dusun.",
      },
    ],
  },
];

const PRODUCTS = UMKMS.flatMap((u) =>
  u.products.map((p) => ({
    ...p,
    umkmId: u.id,
    umkm: {
      id: u.id,
      name: u.name,
      slug: u.slug,
      address: u.address,
      phone: u.phone,
      coverUrl: u.coverUrl,
      category: { id: "cat-1", name: u.category, slug: u.categorySlug },
    },
  })),
);

const SETTINGS = {
  settings: {
    website_name: "Lokal Pringgodani",
    logo_url: "/images/logo-desa.png",
    favicon_url: "/images/favicon.png",
    contact_email: "info@pringgodani.desa.id",
    contact_phone: "081234567890",
    address: "Jl. Raya Desa Pringgodani No. 1, Kec. Bantur, Kab. Malang",
    social_facebook: "https://facebook.com/desapringgodani",
    social_instagram: "https://instagram.com/desapringgodani",
    social_youtube: "https://youtube.com/@desapringgodani",
    social_tiktok: "https://tiktok.com/@desapringgodani",
    jumlah_dusun: 4,
  },
};

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/api/health") {
    return sendJson(res, 200, { status: "ok" });
  }

  if (req.method === "GET" && pathname === "/api/public/settings") {
    return sendJson(res, 200, { success: true, data: SETTINGS });
  }

  if (req.method === "GET" && pathname === "/api/public/umkm/categories") {
    return sendJson(res, 200, { success: true, data: { items: UMKM_CATEGORIES } });
  }

  if (req.method === "GET" && pathname === "/api/public/umkm") {
    const search = (url.searchParams.get("search") || "").toLowerCase();
    const category = (url.searchParams.get("category") || "").toLowerCase();
    const exclude = url.searchParams.get("exclude") || "";

    const filtered = UMKMS.filter((u) => {
      if (exclude && u.id === exclude) return false;
      if (category && u.categorySlug !== category && u.category.toLowerCase() !== category) {
        return false;
      }
      if (search) {
        const haystack = `${u.name} ${u.description} ${u.address} ${u.ownerName}`.toLowerCase();
        return haystack.includes(search);
      }
      return true;
    });
    return sendJson(res, 200, { success: true, data: { items: filtered, total: filtered.length } });
  }

  if (req.method === "GET" && pathname.startsWith("/api/public/umkm/")) {
    const slug = decodeURIComponent(pathname.replace("/api/public/umkm/", ""));
    const found = UMKMS.find((u) => u.slug === slug);
    if (!found) return sendJson(res, 404, { success: false, message: "UMKM tidak ditemukan" });
    return sendJson(res, 200, { success: true, data: found });
  }

  if (req.method === "GET" && pathname === "/api/public/news/categories") {
    return sendJson(res, 200, { success: true, data: { items: NEWS_CATEGORIES } });
  }

  if (req.method === "GET" && pathname === "/api/public/news") {
    const search = (url.searchParams.get("search") || "").toLowerCase();
    const category = (url.searchParams.get("category") || "").toLowerCase();
    const exclude = url.searchParams.get("exclude") || "";

    const filtered = NEWS_ITEMS.filter((n) => {
      if (exclude && n.id === exclude) return false;
      if (category && n.categorySlug !== category && n.categoryId !== category) return false;
      if (search) {
        const haystack = `${n.title} ${n.summary}`.toLowerCase();
        return haystack.includes(search);
      }
      return true;
    });
    return sendJson(res, 200, { success: true, data: { items: filtered, total: filtered.length } });
  }

  if (req.method === "GET" && pathname.startsWith("/api/public/news/")) {
    const slug = decodeURIComponent(pathname.replace("/api/public/news/", ""));
    const found = NEWS_ITEMS.find((n) => n.slug === slug);
    if (!found) return sendJson(res, 404, { success: false, message: "Berita tidak ditemukan" });
    return sendJson(res, 200, { success: true, data: found });
  }

  if (req.method === "GET" && pathname === "/api/public/products") {
    return sendJson(res, 200, {
      success: true,
      data: { items: PRODUCTS, total: PRODUCTS.length, page: 1, limit: 18, totalPages: 1 },
    });
  }

  if (req.method === "GET" && pathname.startsWith("/api/public/products/")) {
    const id = decodeURIComponent(pathname.replace("/api/public/products/", ""));
    const found = PRODUCTS.find((p) => p.id === id);
    if (!found) return sendJson(res, 404, { success: false, message: "Produk tidak ditemukan" });
    return sendJson(res, 200, { success: true, data: found });
  }

  if (req.method === "GET" && pathname === "/api/admin/submissions") {
    return sendJson(res, 200, {
      success: true,
      data: { pendingNews: [], pendingUmkm: [], totalPending: 0 },
    });
  }

  if (req.method === "GET" && pathname === "/api/admin/news") {
    return sendJson(res, 200, { success: true, data: { items: NEWS_ITEMS, total: NEWS_ITEMS.length } });
  }

  if (req.method === "GET" && pathname === "/api/admin/umkm") {
    return sendJson(res, 200, { success: true, data: { items: UMKMS, total: UMKMS.length } });
  }

  if (req.method === "POST" && pathname === "/api/auth/login") {
    const body = await readBody(req);
    if (body.email === "admin@pringgodani.desa.id" && body.password === "AdminPringgodani!2026") {
      return sendJson(res, 200, {
        success: true,
        data: {
          email: body.email,
          name: "Admin Desa Pringgodani",
          access_token: "mock-jwt-token-local-e2e",
        },
      });
    }
    return sendJson(res, 401, { success: false, message: "Invalid login credentials" });
  }

  if (req.method === "POST" && pathname === "/api/auth/register") {
    return sendJson(res, 201, { success: true, data: { message: "Registrasi berhasil." } });
  }

  if (req.method === "POST" && pathname === "/api/auth/forgot-password") {
    return sendJson(res, 200, {
      success: true,
      data: { message: "Instruksi pemulihan kata sandi telah dikirim." },
    });
  }

  return sendJson(res, 200, { success: true, data: { items: [], total: 0 } });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`[mock-api] listening on http://127.0.0.1:${PORT}`);
});
