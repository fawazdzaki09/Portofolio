// Inisialisasi slider proyek
if (window.Swiper) {
  new Swiper(".swiper-container", {
    slidesPerView: 1,
    spaceBetween: 10,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });
}

// Marquee keahlian: autoplay, mouse drag, dan swipe sentuh
(() => {
  const viewport = document.getElementById("marqueeViewport");
  const setOne = document.getElementById("marqueeSetOne");
  if (!viewport || !setOne) return;

  let dragging = false;
  let startX = 0;
  let startLeft = 0;
  let paused = false;
  let resumeTimer;

  const pauseBriefly = () => {
    paused = true;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => (paused = false), 1800);
  };

  viewport.addEventListener("pointerdown", (event) => {
    dragging = true;
    paused = true;
    viewport.classList.add("is-dragging");
    startX = event.clientX;
    startLeft = viewport.scrollLeft;
    viewport.setPointerCapture?.(event.pointerId);
  });

  viewport.addEventListener("pointermove", (event) => {
    if (dragging) {
      viewport.scrollLeft = startLeft - (event.clientX - startX);
    }
  });

  const stopDragging = (event) => {
    if (!dragging) return;

    dragging = false;
    viewport.classList.remove("is-dragging");
    viewport.releasePointerCapture?.(event.pointerId);
    pauseBriefly();
  };

  viewport.addEventListener("pointerup", stopDragging);
  viewport.addEventListener("pointercancel", stopDragging);
  viewport.addEventListener("mouseenter", () => (paused = true));
  viewport.addEventListener("mouseleave", () => {
    if (!dragging) paused = false;
  });
  viewport.addEventListener("wheel", pauseBriefly, { passive: true });

  let previousTime = performance.now();
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const autoplay = (time) => {
    const elapsed = Math.min(time - previousTime, 32);
    previousTime = time;

    if (!paused && !dragging && !reducedMotion) {
      viewport.scrollLeft += elapsed * 0.018;

      if (viewport.scrollLeft >= setOne.offsetWidth) {
        viewport.scrollLeft -= setOne.offsetWidth;
      }
    }

    requestAnimationFrame(autoplay);
  };

  requestAnimationFrame(autoplay);
})();

// Portofolio: kategori Diniyyah, Bahasa Inggris, dan IT
(() => {
  const grid = document.querySelector("#portfolio .grid");
  if (!grid) return;

  const cards = [...grid.querySelectorAll(".group.relative.rounded-2xl")];
  const categoryNames = [
    "diniyyah",
    "diniyyah",
    "english",
    "english",
    "english",
    "it",
  ];
  const titles = [
    "Kajian Al-Qur'an",
    "Ilmu Diniyyah",
    "HomeTown",
    "Past Activities",
    "Speaking Practice",
    "Website Portfolio",
  ];

  cards.forEach((card, index) => {
    card.dataset.category = categoryNames[index];
    card.classList.add("portfolio-card");
    card
      .querySelector("h3")
      ?.replaceChildren(document.createTextNode(titles[index]));
  });

  if (cards[3]) {
    cards[3].querySelector("img")?.setAttribute("src", "images/past.png");
  }

  if (cards[2]) {
    const essay = cards[2].cloneNode(true);
    essay.dataset.category = "english";
    essay.querySelector("h3").textContent = "English Essay";
    essay.querySelector("p").textContent =
      "Tugas dan tulisan bahasa Inggris yang telah saya kerjakan.";
    essay.querySelector("img").src = "images/tangga.jpg";

    const vocabulary = cards[2].cloneNode(true);
    vocabulary.dataset.category = "english";
    vocabulary.querySelector("h3").textContent = "English Vocabulary";
    vocabulary.querySelector("p").textContent =
      "Kosakata dan materi pembelajaran bahasa Inggris.";
    vocabulary.querySelector("img").src = "images/foto.png";

    grid.append(essay, vocabulary);
  }

  const filterButtons = [...document.querySelectorAll(".portfolio-filter")];
  const getCards = () => [...grid.querySelectorAll(".portfolio-card")];

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        item.classList.remove(
          "is-active",
          "border-red-primary/70",
          "bg-red-primary",
          "text-bg-black",
        );
        item.classList.add("border-white/10", "text-text-muted");
        item.setAttribute("aria-selected", "false");
      });

      button.classList.add(
        "is-active",
        "border-red-primary/70",
        "bg-red-primary",
        "text-bg-black",
      );
      button.classList.remove("border-white/10", "text-text-muted");
      button.setAttribute("aria-selected", "true");

      getCards().forEach((card) => {
        const show =
          button.dataset.filter === "all" ||
          card.dataset.category === button.dataset.filter;
        card.style.display = show ? "block" : "none";
      });
    });
  });
})();

// Tombol kembali ke atas: hanya tampil setelah halaman digulir cukup jauh.
(() => {
  const scrollButton = document.getElementById("scrollToTopButton");
  if (!scrollButton) return;

  const updateScrollButton = () => {
    const shouldShow = window.scrollY > 420;
    scrollButton.classList.toggle("opacity-0", !shouldShow);
    scrollButton.classList.toggle("translate-y-4", !shouldShow);
    scrollButton.classList.toggle("pointer-events-none", !shouldShow);
    scrollButton.classList.toggle("opacity-100", shouldShow);
    scrollButton.classList.toggle("translate-y-0", shouldShow);
    scrollButton.classList.toggle("pointer-events-auto", shouldShow);
  };

  window.addEventListener("scroll", updateScrollButton, { passive: true });
  window.addEventListener("resize", updateScrollButton, { passive: true });

  scrollButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateScrollButton();
})();
