// ============================================================
// script.js — pengganti seluruh komponen React (Navbar, Footer,
// Reveal, SmoothScroll, PageTransition, RatingProduk, UlasanProduk)
// dari versi Next.js, ditulis ulang pakai HTML + CSS + JavaScript biasa.
//
// Catatan migrasi:
// - Fitur login/daftar akun & database (Prisma) DIHAPUS karena tidak
//   bisa jalan tanpa server/backend di website statis seperti ini.
// - Supaya fitur "Ulasan Pembeli" tetap bisa dipakai, ulasan sekarang
//   disimpan di localStorage browser pengunjung (bukan database
//   bersama), dan pemesanan WhatsApp tidak lagi mensyaratkan login.
// - Tampilan (HTML/CSS) sengaja dibuat sama persis seperti versi asli.
// ============================================================

/* ---------- Navbar ---------- */

function renderNavbar(base) {
  base = base || "";
  const el = document.getElementById("navbar-slot");
  if (!el) return;

  el.innerHTML = `
    <header class="navbar" id="navbar">
      <div class="navbar-inner">
        <a href="${base}index.html" class="logo-wrap">
          <img src="${base}images/logo-twinklewire.png" alt="Twinkle Wire" class="logo-gambar" />
          <span class="logo">Twinkle Wire</span>
        </a>

        <nav class="nav-links">
          <a href="${base}index.html">Home</a>
          <a href="${base}index.html#produk">Produk</a>
        </nav>

        <div class="navbar-kanan">
          <a
            href="https://wa.me/${NOMOR_WA}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary navbar-tombol-login"
          >
            Chat WhatsApp
          </a>

          <button class="navbar-toggle" style="color: var(--teks)" aria-label="Buka menu" id="navbar-toggle-btn">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" id="ikon-menu">
              <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
    <div class="navbar-mobile-panel" id="navbar-mobile-panel" style="display:none">
      <a href="${base}index.html">Home</a>
      <a href="${base}index.html#produk">Produk</a>
      <a href="https://wa.me/${NOMOR_WA}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-block">
        Chat WhatsApp
      </a>
    </div>
  `;

  initNavbarInteraksi();
}

function initNavbarInteraksi() {
  const navbar = document.getElementById("navbar");
  const panel = document.getElementById("navbar-mobile-panel");
  const tombol = document.getElementById("navbar-toggle-btn");
  const ikonMenu = document.getElementById("ikon-menu");
  if (!navbar || !tombol) return;

  let menuTerbuka = false;
  let terakhir = window.scrollY;

  function terapkanIkon() {
    ikonMenu.innerHTML = menuTerbuka
      ? '<path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />'
      : '<path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" />';
  }

  tombol.addEventListener("click", () => {
    menuTerbuka = !menuTerbuka;
    panel.style.display = menuTerbuka ? "flex" : "none";
    terapkanIkon();
  });

  // Navbar menghilang saat scroll ke bawah, muncul lagi saat scroll ke atas.
  window.addEventListener(
    "scroll",
    () => {
      if (menuTerbuka) return;
      const y = window.scrollY;
      if (y < 80) {
        navbar.classList.remove("navbar-sembunyi");
      } else if (y > terakhir + 6) {
        navbar.classList.add("navbar-sembunyi");
      } else if (y < terakhir - 6) {
        navbar.classList.remove("navbar-sembunyi");
      }
      terakhir = y;
    },
    { passive: true }
  );
}

/* ---------- Footer ---------- */

function renderFooter() {
  const el = document.getElementById("footer-slot");
  if (!el) return;
  el.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="tagline" style="margin-bottom: 6px">For You, With Love</div>
        <div>© ${new Date().getFullYear()} Twinkle Wire. Semua hak cipta dilindungi.</div>
      </div>
    </footer>
  `;
}

/* ---------- Reveal (muncul pelan saat discroll) ---------- */
// Pengganti Reveal.tsx (GSAP + ScrollTrigger) pakai IntersectionObserver biasa,
// supaya tidak perlu memuat library tambahan.

function initReveal() {
  const elemen = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || elemen.length === 0) {
    elemen.forEach((e) => e.classList.add("reveal-tampil"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add("reveal-tampil"), delay * 1000);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  elemen.forEach((e) => observer.observe(e));
}

/* ---------- Ulasan & rating produk ---------- */
// Pengganti RatingProduk.tsx + UlasanProduk.tsx + /api/ulasan.
// Ulasan disimpan di localStorage (per-browser), jadi fitur ini tetap
// bisa dipakai tanpa database/login, namun ulasan tidak tersinkron
// antar pengunjung/perangkat.

function kunciUlasan(slug) {
  return `tw_ulasan_${slug}`;
}

function ambilUlasan(slug) {
  try {
    const mentah = localStorage.getItem(kunciUlasan(slug));
    return mentah ? JSON.parse(mentah) : [];
  } catch {
    return [];
  }
}

function simpanUlasan(slug, daftar) {
  try {
    localStorage.setItem(kunciUlasan(slug), JSON.stringify(daftar));
  } catch {
    // localStorage tidak tersedia: ulasan hanya berlaku selama halaman terbuka.
  }
}

function ringkasanUlasan(slug) {
  const daftar = ambilUlasan(slug);
  if (daftar.length === 0) return { rataRata: 0, jumlah: 0 };
  const total = daftar.reduce((a, u) => a + u.bintang, 0);
  return { rataRata: total / daftar.length, jumlah: daftar.length };
}

function renderRating(slug) {
  const { rataRata, jumlah } = ringkasanUlasan(slug);
  if (jumlah === 0) {
    return `<div class="rating"><span>Belum ada ulasan</span></div>`;
  }
  return `
    <div class="rating">
      <span class="bintang">★</span>
      <span>${rataRata.toFixed(1)}</span>
      <span>(${jumlah} ulasan)</span>
    </div>
  `;
}

function formatTanggal(iso) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function barisBintang(nilai) {
  let html = '<div class="ulasan-bintang-baris">';
  for (let n = 1; n <= 5; n++) {
    html += `<span class="ulasan-bintang-satu ${n <= nilai ? "terisi" : ""}">★</span>`;
  }
  return html + "</div>";
}

function initUlasanProduk(slug) {
  const slot = document.getElementById("ulasan-slot");
  if (!slot) return;

  // State form: editId = id ulasan yang sedang diedit (null = ulasan baru)
  let formTerbuka = false;
  let editId = null;
  let bintangPilih = 0;
  let namaIsi = "";
  let komentarIsi = "";

  // Perbarui ringkasan rating di atas (di dekat judul produk) setelah ulasan berubah.
  function perbaruiRatingAtas() {
    const el = document.querySelector(".detail-kanan .rating");
    if (el) el.outerHTML = renderRating(slug);
  }

  function bukaForm(ulasan) {
    formTerbuka = true;
    editId = ulasan ? ulasan.id : null;
    bintangPilih = ulasan ? ulasan.bintang : 0;
    namaIsi = ulasan ? ulasan.nama : "";
    komentarIsi = ulasan ? ulasan.komentar : "";
    render();
  }

  function tutupForm() {
    formTerbuka = false;
    editId = null;
    render();
  }

  function render() {
    const daftar = ambilUlasan(slug);

    let daftarHtml = "";
    if (daftar.length === 0) {
      daftarHtml = `
        <div class="ulasan-kosong">
          <div class="ikon">📝</div>
          <p>Belum ada ulasan untuk produk ini. Jadilah pembeli pertama yang memberi ulasan!</p>
        </div>
      `;
    } else {
      daftarHtml = '<div class="ulasan-daftar">';
      daftar
        .slice()
        .reverse()
        .forEach((u) => {
          daftarHtml += `
            <div class="ulasan-item">
              <div class="ulasan-item-atas">
                <strong>${escapeHtml(u.nama)}</strong>
                <span class="ulasan-catatan">${formatTanggal(u.createdAt)}</span>
              </div>
              ${barisBintang(u.bintang)}
              <p class="ulasan-item-komentar">${escapeHtml(u.komentar)}</p>
              <div style="display:flex; gap:16px; margin-top:10px; font-size:13px; font-weight:600">
                <button type="button" data-aksi="edit" data-id="${u.id}" style="background:none; color:var(--primer)">Edit</button>
                <button type="button" data-aksi="hapus" data-id="${u.id}" style="background:none; color:#dc2626">Hapus</button>
              </div>
            </div>
          `;
        });
      daftarHtml += "</div>";
    }

    const formHtml = formTerbuka
      ? `
        <form class="ulasan-form" id="form-ulasan">
          <div id="ulasan-error"></div>

          <div class="opsi-judul">Nama kamu</div>
          <input type="text" class="input-custom" id="input-nama" maxlength="40"
            placeholder="Nama yang ditampilkan di ulasan" value="${escapeHtml(namaIsi)}"
            style="min-height:unset; padding:12px 16px;" />

          <div class="opsi-judul">Rating kamu</div>
          <div class="ulasan-bintang-baris" id="bintang-input">
            ${[1, 2, 3, 4, 5]
              .map(
                (n) =>
                  `<span class="ulasan-bintang-satu bisa-klik ${n <= bintangPilih ? "terisi" : ""}" data-n="${n}">★</span>`
              )
              .join("")}
          </div>

          <div class="opsi-judul">Komentar</div>
          <textarea class="ulasan-textarea" id="input-komentar" maxlength="500" rows="3"
            placeholder="Ceritakan pengalamanmu dengan produk ini...">${escapeHtml(komentarIsi)}</textarea>

          <div style="display:flex; gap:10px; margin-top:12px">
            <button type="button" class="btn btn-outline btn-block" id="btn-batal-ulasan">Batal</button>
            <button type="submit" class="btn btn-primary btn-block">${editId ? "Simpan Perubahan" : "Kirim Ulasan"}</button>
          </div>
        </form>
      `
      : `<button type="button" class="btn btn-outline" id="btn-tulis-ulasan">Tulis Ulasan</button>`;

    slot.innerHTML = `
      <h2>Ulasan Pembeli (${daftar.length})</h2>
      ${daftarHtml}
      <div class="ulasan-form-wrap">${formHtml}</div>
    `;

    // Tombol edit & hapus di tiap ulasan
    slot.querySelectorAll("[data-aksi]").forEach((tombol) => {
      tombol.addEventListener("click", () => {
        const id = tombol.dataset.id;
        if (tombol.dataset.aksi === "edit") {
          bukaForm(ambilUlasan(slug).find((u) => u.id === id));
        } else if (confirm("Hapus ulasan ini?")) {
          simpanUlasan(slug, ambilUlasan(slug).filter((u) => u.id !== id));
          formTerbuka = false;
          editId = null;
          render();
          perbaruiRatingAtas();
        }
      });
    });

    const btnTulis = document.getElementById("btn-tulis-ulasan");
    if (btnTulis) btnTulis.addEventListener("click", () => bukaForm(null));

    const form = document.getElementById("form-ulasan");
    if (!form) return;

    document.getElementById("btn-batal-ulasan").addEventListener("click", tutupForm);

    const bintangInput = document.getElementById("bintang-input");
    bintangInput.querySelectorAll(".ulasan-bintang-satu").forEach((bintang) => {
      bintang.addEventListener("click", () => {
        bintangPilih = Number(bintang.dataset.n);
        bintangInput.querySelectorAll(".ulasan-bintang-satu").forEach((b) => {
          b.classList.toggle("terisi", Number(b.dataset.n) <= bintangPilih);
        });
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const errorBox = document.getElementById("ulasan-error");
      errorBox.innerHTML = "";

      const nama = document.getElementById("input-nama").value.trim() || "Pembeli";
      const komentar = document.getElementById("input-komentar").value.trim();

      if (bintangPilih < 1) {
        errorBox.innerHTML = '<div class="pesan-error">Pilih dulu bintangnya ya</div>';
        return;
      }
      if (!komentar) {
        errorBox.innerHTML = '<div class="pesan-error">Tulis dulu komentarnya ya</div>';
        return;
      }

      let daftarBaru = ambilUlasan(slug);
      if (editId) {
        daftarBaru = daftarBaru.map((u) =>
          u.id === editId ? { ...u, nama, bintang: bintangPilih, komentar } : u
        );
      } else {
        daftarBaru.push({
          id: String(Date.now()),
          nama,
          bintang: bintangPilih,
          komentar,
          createdAt: new Date().toISOString(),
        });
      }
      simpanUlasan(slug, daftarBaru);
      formTerbuka = false;
      editId = null;
      render();
      perbaruiRatingAtas();
    });
  }

  render();
}

function escapeHtml(teks) {
  const div = document.createElement("div");
  div.textContent = teks;
  return div.innerHTML;
}

/* ---------- Halaman detail produk ---------- */
// Pengganti DetailProduk.tsx. Tombol "Pesan via WhatsApp" sekarang
// langsung bisa dipakai tanpa login.

function initDetailProduk(slug, base) {
  const produk = daftarProduk.find((p) => p.slug === slug);
  const slot = document.getElementById("detail-slot");
  if (!produk || !slot) return;

  document.title = `${produk.nama} - Twinkle Wire`;
  let gambarAktif = 0;
  let jumlah = 1;

  function pesanWA() {
    return [
      "Halo Twinkle Wire!",
      "",
      `Saya mau pesan *${produk.nama}*`,
      `Jumlah: ${jumlah} pcs`,
      `Harga: ${formatRupiah(produk.harga)} / pcs`,
      "",
      "Nama:",
      "Alamat:",
      "",
      "Terima kasih!",
    ].join("\n");
  }

  const ikonWA =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23s-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z"/></svg>';

  function render() {
    const mulai = produk.mulaiDari
      ? '<span style="font-size:13px; font-weight:500; color: var(--teks-abu)">Mulai dari </span>'
      : "";
    const coret = produk.hargaCoret
      ? `<span class="harga-coret">${formatRupiah(produk.hargaCoret)}</span>`
      : "";
    const custom = produk.custom
      ? `<div class="opsi-judul">Request Custom</div>
         <textarea class="input-custom" rows="4" maxlength="500"
           placeholder="Tulis keinginanmu: warna, ukuran, model, charm/manik, tulisan, dll."></textarea>`
      : "";

    slot.innerHTML = `
      <a href="${base}index.html" class="tombol-kembali">← Kembali</a>
      <div class="breadcrumb">Home / Produk / ${produk.nama}</div>

      <div class="detail-produk">
        <div class="detail-kiri">
          <div class="thumbnail-list">
            ${produk.gambar
              .map(
                (src, i) => `
              <div class="thumbnail ${i === gambarAktif ? "aktif" : ""}" data-i="${i}">
                <img src="${base}${src}" alt="${produk.nama}" style="width:100%;height:100%;object-fit:cover" />
              </div>`
              )
              .join("")}
          </div>
          <div class="gambar-utama">
            <img src="${base}${produk.gambar[gambarAktif]}" alt="${produk.nama}" />
          </div>
        </div>

        <div class="detail-kanan">
          <h1>${produk.nama}</h1>
          ${renderRating(produk.slug)}
          <div class="harga">${mulai}${formatRupiah(produk.harga)}${coret}</div>
          <p style="color: var(--teks-abu); font-size: 14px; line-height: 1.6">${produk.deskripsi}</p>
          ${custom}

          <div class="opsi-judul">Jumlah</div>
          <div class="jumlah-box">
            <button type="button" id="btn-kurang">-</button>
            <span id="label-jumlah">${jumlah}</span>
            <button type="button" id="btn-tambah">+</button>
          </div>

          <div class="aksi-beli">
            <a href="${linkWhatsApp(pesanWA())}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-block" id="link-pesan-wa">
              ${ikonWA} Pesan via WhatsApp
            </a>
            <p class="catatan-wa">Kamu akan diarahkan ke WhatsApp. Pembayaran, ongkir, dan pengiriman dikonfirmasi langsung dengan penjual lewat chat.</p>
          </div>

          <div class="garansi-bar">
            <div class="garansi-item">💬 Pesan via WhatsApp</div>
            <div class="garansi-item">💸 Harga Bersahabat</div>
            <div class="garansi-item">🎀 For You, With Love</div>
          </div>
        </div>
      </div>

      <div class="ulasan-section" id="ulasan-slot"></div>
    `;

    slot.querySelectorAll(".thumbnail").forEach((t) =>
      t.addEventListener("click", () => {
        gambarAktif = Number(t.dataset.i);
        render();
      })
    );

    const perbarui = () => {
      document.getElementById("label-jumlah").textContent = jumlah;
      document.getElementById("link-pesan-wa").href = linkWhatsApp(pesanWA());
    };
    document.getElementById("btn-kurang").addEventListener("click", () => {
      jumlah = Math.max(1, jumlah - 1);
      perbarui();
    });
    document.getElementById("btn-tambah").addEventListener("click", () => {
      jumlah += 1;
      perbarui();
    });

    initUlasanProduk(produk.slug);
  }

  render();
}

/* ---------- Inisialisasi umum tiap halaman ---------- */

function initHalaman(base) {
  renderNavbar(base || "");
  renderFooter();
  initReveal();
}
