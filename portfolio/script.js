// PrimaWebsite — script.js
// Tema terang/gelap, menu aktif saat scroll, dan animasi muncul saat discroll.

const root = document.documentElement;

// ---------- Tema ----------
document.getElementById("tema-toggle").addEventListener("click", () => {
  const baru = root.getAttribute("data-tema") === "gelap" ? "terang" : "gelap";
  root.setAttribute("data-tema", baru);
  try { localStorage.setItem("tema", baru); } catch (e) { /* abaikan */ }
});

// ---------- Menu aktif sesuai bagian yang sedang dilihat ----------
const linkMenu = document.querySelectorAll(".menu a");
const bagian = [...linkMenu].map((a) => document.getElementById(a.dataset.target));

function tandaiMenuAktif() {
  const posisi = window.scrollY + 140;
  let aktif = 0;
  bagian.forEach((el, i) => { if (el && el.offsetTop <= posisi) aktif = i; });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) aktif = bagian.length - 1;
  linkMenu.forEach((a, i) => a.classList.toggle("aktif", i === aktif));
}
window.addEventListener("scroll", tandaiMenuAktif, { passive: true });
tandaiMenuAktif();

// ---------- Reveal ----------
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const delay = Number(e.target.dataset.delay || 0) * 1000;
    setTimeout(() => e.target.classList.add("tampil"), delay);
    observer.unobserve(e.target);
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.getElementById("tahun").textContent = new Date().getFullYear();
