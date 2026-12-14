const ARTWORKS = [
  {
    title: "Cobalt Tide",
    category: "digital",
    medium: "Digital painting",
    year: "2026",
    src: "https://placehold.co/1200x900/e8f1ff/1d6fe8?text=Cobalt+Tide"
  },
  {
    title: "Harbor Geometry",
    category: "prints",
    medium: "Archival risograph",
    year: "2026",
    src: "https://placehold.co/1200x900/dbeafe/124fb0?text=Harbor+Geometry"
  },
  {
    title: "Morning Light Study",
    category: "studies",
    medium: "Gouache on paper",
    year: "2025",
    src: "https://placehold.co/1200x900/eff6ff/0b1f3a?text=Morning+Light+Study"
  },
  {
    title: "Signal Tower",
    category: "digital",
    medium: "Vector illustration",
    year: "2026",
    src: "https://placehold.co/1200x900/e0ecff/1d6fe8?text=Signal+Tower"
  },
  {
    title: "Contour No. 4",
    category: "studies",
    medium: "Ink study",
    year: "2025",
    src: "https://placehold.co/1200x900/f4f8ff/124fb0?text=Contour+No.+4"
  },
  {
    title: "Cerulean Horizon",
    category: "prints",
    medium: "Screenprint",
    year: "2026",
    src: "https://placehold.co/1200x900/cfe2ff/0b1f3a?text=Cerulean+Horizon"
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