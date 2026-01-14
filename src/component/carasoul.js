// src/carasoul.js

export function initCarousel() {
  const items = document.querySelectorAll(".carasoulItem");
  const transforms = [
  { transform: "translateX(-250px) scale(0) rotateY(45deg)", zIndex: 1},
  { transform: "translateX(-250px) scale(0) rotateY(45deg)", zIndex: 1},
  { transform: "translateX(-250px) scale(0.5) rotateY(45deg)", zIndex: 2},
  { transform: "translateX(-200px) scale(0.7) ", zIndex: 3 },
  { transform: "translateX(-110px) scale(0.85) ", zIndex: 4 },
  { transform: "translateX(0) scale(1.1)", zIndex: 5},
  { transform: "translateX(110px) scale(0.85) ", zIndex: 4},
  { transform: "translateX(200px) scale(0.7) ", zIndex: 3 },
  { transform: "translateX(250px) scale(0.5) rotateY(-45deg) ", zIndex: 2 },
  { transform: "translateX(250px) scale(0) rotateY(-45deg)", zIndex: 1},
  { transform: "translateX(250px) scale(0) rotateY(-45deg)", zIndex: 1},
];

  let startIndex = 0;

  function updateCarousel() {
    items.forEach((item, i) => {
      const pos = (i + startIndex) % items.length;
      const t = transforms[pos];
      item.style.transform = t.transform;
      item.style.zIndex = t.zIndex;
    });
  }

  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", () => {
      startIndex = (startIndex + 1) % items.length;
      updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
      startIndex = (startIndex - 1 + items.length) % items.length;
      updateCarousel();
    });

    updateCarousel(); // Initialize carousel after event listeners are attached
  }
}
