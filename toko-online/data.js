// ============================================================
// data.js — data toko Twinkle Wire (pengganti src/data/produk.ts
// dan src/data/config.ts dari versi Next.js).
//
// Mau ganti nomor WhatsApp, nama toko, atau data produk?
// Cukup edit isinya di bawah ini, tidak perlu sentuh file lain.
// ============================================================

const NOMOR_WA = "6285738143182"; // <<< GANTI nomor WhatsApp penjual di sini
const NAMA_TOKO = "Twinkle Wire";
const TAGLINE = "For You, With Love";

function linkWhatsApp(pesan) {
  return `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
}

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// Data produk. Tambah/kurangi/ubah produk cukup di array ini,
// seluruh halaman (beranda & detail) otomatis ikut menyesuaikan.
const daftarProduk = [
  {
    slug: "gelang-twinkle-wire",
    nama: "Gelang Twinkle Wire",
    harga: 15000,
    mulaiDari: true,
    hargaCoret: null,
    deskripsi:
      "Gelang cantik dengan sentuhan warna manis ala Twinkle Wire. Ringan, nyaman dipakai sehari-hari, dan cocok untuk melengkapi gayamu atau jadi hadiah spesial untuk orang tersayang. Pesan langsung lewat WhatsApp.",
    custom: false,
    gambar: ["images/gelang-1.jpg", "images/gelang-2.jpg", "images/gelang-3.jpg"],
  },
  {
    slug: "gelang-custom",
    nama: "Gelang Custom",
    harga: 15000, // <<< GANTI sesuai harga custom kamu
    mulaiDari: true,
    hargaCoret: null,
    deskripsi:
      "Mau gelang sesuai seleranya sendiri? Pilih warna, ukuran, dan model yang kamu mau, lalu ceritakan idenya lewat WhatsApp. Gelang dibuat khusus untukmu atau untuk orang tersayang.",
    custom: true,
    gambar: ["images/gelang-2.jpg", "images/gelang-3.jpg", "images/gelang-1.jpg"],
  },
];
