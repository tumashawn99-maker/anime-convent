// Simple countdown and fullscreen image viewer

function qs(selector, scope = document) {
  return scope.querySelector(selector);
}

function qsa(selector, scope = document) {
  return Array.from(scope.querySelectorAll(selector));
}

// Countdown to March 7, 2026 (Douala, Cameroon)
const targetDate = new Date("2026-03-07T09:00:00+01:00").getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(targetDate - now, 0);

  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  const units = { days, hours, minutes, seconds };

  Object.keys(units).forEach((unit) => {
    const el = qs(`.value[data-unit="${unit}"]`);
    if (el) {
      el.textContent = String(units[unit]).padStart(2, "0");
    }
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Fullscreen image viewer
const viewer = qs("#image-viewer");
const viewerImg = qs("#viewer-img");
const viewerClose = qs("#viewer-close");

function openImage(src, alt) {
  if (!viewer || !viewerImg) return;
  viewerImg.src = src;
  viewerImg.alt = alt || "Fullscreen image";
  viewer.classList.add("active");
  viewer.setAttribute("aria-hidden", "false");
}

function closeImage() {
  if (!viewer || !viewerImg) return;
  viewer.classList.remove("active");
  viewer.setAttribute("aria-hidden", "true");
  viewerImg.src = "";
}

qsa(".click-fullscreen").forEach((img) => {
  img.addEventListener("click", () => openImage(img.src, img.alt));
});

if (viewerClose) {
  viewerClose.addEventListener("click", closeImage);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeImage();
  }
});




