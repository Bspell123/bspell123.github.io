const ARTWORKS = [
  {
    title: "mash up",
    category: "digital",
    medium: "photoshop",
    year: "2026",
    src: "assets/Collage.jpg"
  },
  {
    title: "code",
    category: "code",
    medium: "Visual Studio",
    year: "2026",
    src: "assets/matrix1.jpg"
  },
  {
    title: "code 2",
    category: "code",
    medium: "illustrator",
    year: "2026",
    src: "assets/codevid.mp4"
  },
  {
    title: "dizzy dog",
    category: "digital",
    medium: "Vector illustration",
    year: "2026",
    src: "assets/dizzydogg.jpg"
  },

{
    title: "TV Island",
    category: "blender",
    medium: "blender",
    year: "2026",
    src: "assets/televisionisland.png"
  },

  {
    title: "video",
    category: "video",
    medium: "Premiere Pro",
    year: "2026",
    src: "assets/Adobe Express - My Movie 1 copy-1.mp4"
  }
  ];


const grid = document.getElementById("gallery-grid");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const yearEl = document.getElementById("year");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxMeta = document.getElementById("lightbox-meta");
const closeBtn = document.getElementById("lightbox-close");
const prevBtn = document.getElementById("lightbox-prev");
const nextBtn = document.getElementById("lightbox-next");

let activeFilter = "all";
let visibleItems = ARTWORKS;
let currentIndex = 0;

yearEl.textContent = String(new Date().getFullYear());

function renderGallery() {
  visibleItems =
    activeFilter === "all"
      ? ARTWORKS
      : ARTWORKS.filter((item) => item.category === activeFilter);

  grid.innerHTML = "";

  visibleItems.forEach((art, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "art-card";
    card.innerHTML = `
      <div class="art-thumb-wrap">
        <img src="${art.src}" alt="${art.title}" loading="lazy" />
      </div>
      <div class="art-body">
        <h3 class="art-title">${art.title}</h3>
        <p class="art-meta">${art.medium} · ${art.year}</p>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(index));
    grid.appendChild(card);
  });
}

function openLightbox(index) {
  currentIndex = index;
  const art = visibleItems[currentIndex];
  if (!art) return;

  lightboxImg.src = art.src;
  lightboxImg.alt = art.title;
  lightboxTitle.textContent = art.title;
  lightboxMeta.textContent = `${art.medium} · ${art.year}`;

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  closeBtn.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
}

function stepLightbox(delta) {
  if (!visibleItems.length) return;
  currentIndex = (currentIndex + delta + visibleItems.length) % visibleItems.length;
  openLightbox(currentIndex);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter || "all";
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderGallery();
  });
});

closeBtn.addEventListener("click", closeLightbox);
prevBtn.addEventListener("click", () => stepLightbox(-1));
nextBtn.addEventListener("click", () => stepLightbox(1));

lightbox.addEventListener("click", (event) => {
  if (event.target.dataset.close === "true") {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
});

renderGallery();
