# Portofolio Prima + Toko Online Twinkle Wire

HTML, CSS, dan JavaScript murni — tanpa framework, tanpa database, tanpa build.

```
index.html      -> otomatis membuka portfolio/
portfolio/      -> website portofolio
toko-online/    -> toko Twinkle Wire
```

Link "Lihat Website" di portofolio mengarah ke `../toko-online/index.html`,
jadi kedua folder harus tetap bersebelahan (aman untuk GitHub Pages).

## Pengaturan
- `portfolio/index.html`: link GitHub dan email di bagian Kontak
- `toko-online/data.js`: nomor WhatsApp, data produk, harga

## Menjalankan lokal
`python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.

## Publikasi lewat GitHub Pages
Push ke GitHub, lalu Settings → Pages → Deploy from a branch → `main` / `(root)`.
