/* =========================
   JAM REALTIME
========================= */
function updateClock() {
  const clock = document.getElementById("clock");
  if (!clock) return;

  const now = new Date();
  const time = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const date = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  clock.innerHTML = `${date} | ${time}`;
}

setInterval(updateClock, 1000);
updateClock();


/* =========================
   ANIMASI SAAT SCROLL
========================= */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".content, .gallery, footer")
  .forEach(el => observer.observe(el));


/* =========================
   EFEK TOMBOL EXPLORE
========================= */
const btn = document.querySelector(".btn-explore");
if (btn) {
  btn.addEventListener("mouseenter", () => {
    btn.innerText = "🚀 Let's Go";
  });

  btn.addEventListener("mouseleave", () => {
    btn.innerText = "Explore Now";
  });
}