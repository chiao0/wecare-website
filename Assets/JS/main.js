(function () {
  // ===== Mobile nav =====
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("is-open");
    });
  }

  // ===== Dropdown =====
  const dropdown = document.querySelector("[data-dropdown]");
  const dropdownBtn = document.querySelector("[data-dropdown-btn]");
  if (dropdown && dropdownBtn) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.toggle("open");
      dropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", () => {
      if (dropdown.classList.contains("open")) {
        dropdown.classList.remove("open");
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ===== Reveal on scroll =====
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));

  // ===== Carousel (system01) =====
  const carouselRoot = document.querySelector("[data-carousel]");
  if (!carouselRoot) return;

  const imgEl = carouselRoot.querySelector("[data-carousel-img]");
  const prevBtn = carouselRoot.querySelector("[data-carousel-prev]");
  const nextBtn = carouselRoot.querySelector("[data-carousel-next]");
  const playBtn = carouselRoot.querySelector("[data-carousel-play]");
  const captionEl = carouselRoot.querySelector("[data-carousel-caption]");


  const images = [];
  for (let i = 1; i <= 26; i++) {
    const n = String(i).padStart(2, "0");
    images.push({
      src: "../Assets/Image/ui/slide" + n + ".jpg",
      alt: "wecare 系統介面 " + i,
      caption: "介面展示 " + i + " / 26"
    });
  }

  let idx = 0;
  let timer = null;

  function render() {
    const it = images[idx];
    if (!imgEl) return;
    imgEl.src = it.src;
    imgEl.alt = it.alt;
    if (captionEl) captionEl.textContent = it.caption;
  }

  function next() {
    idx = (idx + 1) % images.length;
    render();
  }
  function prev() {
    idx = (idx - 1 + images.length) % images.length;
    render();
  }

  function setPlaying(on) {
    if (!playBtn) return;
    if (on) {
      playBtn.dataset.playing = "1";
      playBtn.textContent = "暫停";
      timer = setInterval(next, 2500);
    } else {
      playBtn.dataset.playing = "0";
      playBtn.textContent = "自動播放";
      if (timer) clearInterval(timer);
      timer = null;
    }
  }

  prevBtn && prevBtn.addEventListener("click", () => { prev(); setPlaying(false); });
  nextBtn && nextBtn.addEventListener("click", () => { next(); setPlaying(false); });
  playBtn && playBtn.addEventListener("click", () => {
    const isPlaying = playBtn.dataset.playing === "1";
    setPlaying(!isPlaying);
  });

  // Keyboard support
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { prev(); setPlaying(false); }
    if (e.key === "ArrowRight") { next(); setPlaying(false); }
  });

  render();
  setPlaying(true);
})();
