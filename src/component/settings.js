export function popup() {
  const box = document.getElementById('settingBox');
  if (!box) return;

  if (box.classList.contains("show")) {
    box.classList.remove("show");
    setTimeout(() => {
      box.style.display = "none";
    }, 300); // match transition
  } else {
    box.style.display = "flex";
    void box.offsetWidth; // force reflow
    box.classList.add("show");
  }
}
export function popupTv() {
  const box1 = document.getElementById('appletv');
  if (!box1) return;

  if (box1.classList.contains("show")) {
    box1.classList.remove("show");
    setTimeout(() => {
      box1.style.display = "none";
    }, 200); // match transition
  } else {
    box1.style.display = "flex";
    void box1.offsetWidth; // force reflow
    box1.classList.add("show");
  }
}