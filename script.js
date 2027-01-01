/* ===== EDIT: FOTO PORTFOLIO =====
   Cara termudah: timpa file di assets/images/ dengan nama yang sama.
   Foto baru: tambahkan satu baris di bawah.
   category harus: Portrait, Landscape, Street Photography, atau Event */
const photos = [
  { title: "Soft Light",    category: "Portrait",           src: "assets/images/portrait-1.jpg" },
  { title: "Still Water",   category: "Landscape",          src: "assets/images/landscape-1.jpg" },
  { title: "City Rhythm",   category: "Street Photography", src: "assets/images/street-1.jpg" },
  { title: "Celebration",   category: "Event",              src: "assets/images/event-1.jpg" },
  { title: "Quiet Gaze",    category: "Portrait",           src: "assets/images/portrait-2.jpg" },
  { title: "Green Valley",  category: "Landscape",          src: "assets/images/landscape-2.jpg" },
  { title: "The Vows",      category: "Event",              src: "assets/images/event-2.jpg" },
  { title: "Downtown",      category: "Street Photography", src: "assets/images/street-2.jpg" },
  { title: "Character",     category: "Portrait",           src: "assets/images/portrait-3.jpg" },
];

/* ===== EDIT: FOTO SLIDESHOW HERO =====
   Pakai foto landscape (mendatar), lebar sekitar 2000 px */
const heroImages = [
  "assets/images/hero-1.jpg?v=2",
  "assets/images/hero-2.jpg?v=2",
  "assets/images/hero-3.jpg?v=2",
  "assets/images/hero-4.jpg?v=2",
  "assets/images/hero-5.jpg?v=2",
  "assets/images/hero-6.jpg?v=2",
];
const SLIDE_SECONDS = 6; // lama tiap foto tampil

/* ===== EDIT: VIDEO =====
   link: tempel link video YouTube Anda, contoh "https://youtu.be/KODE_VIDEO"
   image: thumbnail di assets/images/ (bentuk 16:9) */
const videos = [
  { title: "Wedding Film",   category: "Wedding",   image: "assets/images/video-1.jpg", link: "https://www.youtube.com/" },
  { title: "Event Highlight", category: "Event",    image: "assets/images/video-2.jpg", link: "https://www.youtube.com/" },
  { title: "Cinematic Story", category: "Cinematic", image: "assets/images/video-3.jpg", link: "https://www.youtube.com/" },
];

/* ===== EDIT: EQUIPMENT (tambah objek baru untuk perangkat baru) ===== */
const equipment = [
  {
    name: "Sony A7 III",
    category: "Camera",
    image: "assets/equipment/sony-a7iii.jpg",
    description: "Kamera mirrorless full-frame."
  },
  {
    name: "Sony FE 50mm F1.8",
    category: "Lens",
    image: "assets/equipment/sony-50mm.jpg",
    description: "Lensa prime dengan bukaan besar, pas untuk portrait."
  }
];

/* ===== Di bawah ini tidak perlu diedit ===== */
const $ = s => document.querySelector(s);
const PLACEHOLDER = "assets/images/placeholder.jpg";

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
function image(src, alt) {
  const img = el("img", { alt, loading: "lazy" });
  img.onerror = () => { img.onerror = null; img.src = PLACEHOLDER; };
  img.src = src;
  return img;
}

// Equipment
equipment.forEach(item => $("#gear").append(
  el("article", { className: "card" },
    image(item.image, item.name),
    el("div", {},
      el("small", { textContent: item.category }),
      el("h3", { textContent: item.name }),
      el("p", { textContent: item.description })))
));

// Video
videos.forEach(v => $("#videos").append(
  el("a", { className: "video", href: v.link, target: "_blank", rel: "noopener" },
    el("span", { className: "thumb" }, image(v.image, v.title)),
    el("h3", { textContent: v.title }),
    el("small", { textContent: v.category }))
));

// Gallery, filter, lightbox
let visible = photos;
let current = 0;
let opener;
const box = $("#lightbox");

function render(category) {
  visible = category === "All" ? photos : photos.filter(p => p.category === category);
  $("#gallery").replaceChildren(...visible.map((p, i) => {
    const button = el("button", { className: "shot", type: "button" }, image(p.src, p.title), el("span", { textContent: p.title }));
    button.onclick = () => { opener = button; box.hidden = false; document.body.classList.add("lock"); show(i); $(".lb-close").focus(); };
    return button;
  }));
}
["All", "Portrait", "Landscape", "Street Photography", "Event"].forEach((name, i) => {
  const b = el("button", { type: "button", textContent: name, className: i ? "" : "active" });
  b.onclick = () => {
    document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("active", x === b));
    render(name);
  };
  $("#filters").append(b);
});
render("All");

function show(i) {
  current = (i + visible.length) % visible.length;
  const p = visible[current];
  const img = box.querySelector("img");
  img.onerror = () => { img.onerror = null; img.src = PLACEHOLDER; };
  img.src = p.src;
  img.alt = p.title;
  box.querySelector("figcaption").textContent = `${p.title}, ${p.category}`;
}
function closeBox() {
  box.hidden = true;
  document.body.classList.remove("lock");
  opener?.focus();
}
$(".lb-close").onclick = closeBox;
$(".lb-prev").onclick = () => show(current - 1);
$(".lb-next").onclick = () => show(current + 1);
box.onclick = e => { if (e.target === box) closeBox(); };
document.addEventListener("keydown", e => {
  if (box.hidden) return;
  if (e.key === "Escape") closeBox();
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
  if (e.key === "Tab") { // fokus tetap di dalam lightbox
    const list = [...box.querySelectorAll("button")];
    e.preventDefault();
    list[(list.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
  }
});

// Menu mobile
const nav = $("#nav"), burger = $("#burger");
function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
}
burger.onclick = () => setMenu(!nav.classList.contains("open"));
$("#menu").onclick = e => { if (e.target.matches("a")) setMenu(false); };

// Navbar, menu aktif, tombol back to top
const sections = [...document.querySelectorAll("main section")];
function onScroll() {
  nav.classList.toggle("scrolled", scrollY > 40);
  $("#top").classList.toggle("show", scrollY > 600);
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const active = atEnd ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .4).pop() || sections[0];
  document.querySelectorAll("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + active.id));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Gambar statis cadangan + tahun footer
document.querySelectorAll("img[data-fallback]").forEach(img => {
  const fail = () => { img.onerror = null; img.src = PLACEHOLDER; };
  img.onerror = fail;
  if (img.complete && !img.naturalWidth) fail();
});
$("#year").textContent = new Date().getFullYear();

// Slideshow hero: foto yang gagal dimuat otomatis dilewati
const slides = [];
let active = -1;
function nextSlide() {
  if (!slides.length) return;
  slides[active]?.classList.remove("show");
  active = (active + 1) % slides.length;
  slides[active].classList.add("show");
}
heroImages.forEach(src => {
  const slide = el("div", { className: "slide" });
  $("#slides").append(slide);
  const img = new Image();
  img.onload = () => {
    slide.style.backgroundImage = `url("${src}")`;
    slides.push(slide);
    slides.sort((a, b) => [...a.parentNode.children].indexOf(a) - [...b.parentNode.children].indexOf(b));
    if (active < 0) nextSlide();
    else active = slides.findIndex(s => s.classList.contains("show"));
  };
  img.src = src;
});
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(nextSlide, SLIDE_SECONDS * 1000);
