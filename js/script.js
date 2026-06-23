const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

const serviceImages = document.querySelectorAll(".service-card-img img");
const serviceModal = document.getElementById("service-modal");
const modalClose = document.getElementById("service-modal-close");
const modalImage = document.querySelector(".service-modal-image img");
const modalTitle = document.querySelector(".service-modal-title");
const modalDesc = document.querySelector(".service-modal-desc");

serviceImages.forEach((img) => {
  img.addEventListener("click", () => {
    const card = img.closest(".services-box");
    const title = card.querySelector("h3")?.textContent || "Service";
    const desc =
      card.querySelector("p")?.textContent || "Description indisponible.";

    modalImage.src = img.src;
    modalImage.alt = title;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    serviceModal.classList.add("active");
  });
});

modalClose.addEventListener("click", () => {
  serviceModal.classList.remove("active");
});

serviceModal.addEventListener("click", (event) => {
  if (event.target === serviceModal) {
    serviceModal.classList.remove("active");
  }
});

// Portfolio slider functionality
const cardList = document.querySelector("#card-list");
const sliderPrev = document.getElementById("slider-prev");
const sliderNext = document.getElementById("slider-next");
const dotsContainer = document.getElementById("slider-dots");

if (cardList && sliderPrev && sliderNext && dotsContainer) {
  let cardItems = Array.from(cardList.querySelectorAll(".card-item"));
  const originalItems = [...cardItems];
  const scrollAmount = 300;
  let currentDot = 0;
  let autoScrollInterval;
  let isAutoScrolling = true;

  // Clone items for infinite loop
  function createInfiniteLoop() {
    originalItems.forEach((item) => {
      const clonedItem = item.cloneNode(true);
      cardList.appendChild(clonedItem);
    });
    cardItems = Array.from(cardList.querySelectorAll(".card-item"));
  }

  createInfiniteLoop();

  // Create dots (only for original items)
  originalItems.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.className = "dot";
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      resetAutoScroll();
      const scrollLeft =
        (cardList.scrollWidth / (originalItems.length * 2)) * index * 2;
      cardList.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".dot");

  // Update active dot on scroll
  cardList.addEventListener("scroll", () => {
    const scrollPosition = cardList.scrollLeft;
    const cardWidth = cardList.offsetWidth / 3; // 3 cards visible
    currentDot = Math.round(scrollPosition / cardWidth) % originalItems.length;

    dots.forEach((dot, index) => {
      dot.classList.remove("active");
      if (index === currentDot) {
        dot.classList.add("active");
      }
    });
  });

  // Auto-scroll function
  function autoScroll() {
    if (isAutoScrolling) {
      cardList.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });

      // Loop back when reaching the cloned section
      setTimeout(() => {
        if (
          cardList.scrollLeft >=
          cardList.scrollWidth - cardList.offsetWidth - 50
        ) {
          cardList.scrollLeft = 0;
        }
      }, 600);
    }
  }

  // Reset auto-scroll on user interaction
  function resetAutoScroll() {
    isAutoScrolling = true;
    clearInterval(autoScrollInterval);
    autoScrollInterval = setInterval(autoScroll, 4000);
  }

  // Start auto-scroll
  autoScrollInterval = setInterval(autoScroll, 4000);

  // Pause on hover
  cardList.addEventListener("mouseenter", () => {
    isAutoScrolling = false;
  });

  cardList.addEventListener("mouseleave", () => {
    resetAutoScroll();
  });

  sliderPrev.addEventListener("click", () => {
    resetAutoScroll();
    cardList.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });
  });

  sliderNext.addEventListener("click", () => {
    resetAutoScroll();
    cardList.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  });
}

// Hobby mini-slider functionality
const hobbySlider = document.getElementById("hobby-slider");
const hobbyTrack = hobbySlider?.querySelector(".slide-track");
const hobbyPrev = document.getElementById("hobby-prev");
const hobbyNext = document.getElementById("hobby-next");
const hobbyDotsContainer = document.getElementById("hobby-dots");

if (hobbySlider && hobbyTrack && hobbyPrev && hobbyNext && hobbyDotsContainer) {
  const hobbySlides = Array.from(hobbyTrack.querySelectorAll(".slide-item"));
  const totalHobbySlides = hobbySlides.length;
  let hobbyIndex = 0;
  let hobbyAutoInterval;
  let hobbyAutoPlay = true;

  function updateHobbySlider() {
    hobbyTrack.style.transform = `translateX(-${hobbyIndex * 50}%)`;
    hobbyDotsContainer.querySelectorAll(".slide-dot").forEach((dot, index) => {
      dot.classList.toggle("active", index === hobbyIndex);
    });
  }

  function goToHobbySlide(index) {
    hobbyIndex = (index + totalHobbySlides) % totalHobbySlides;
    updateHobbySlider();
  }

  function startHobbyAutoPlay() {
    clearInterval(hobbyAutoInterval);
    hobbyAutoPlay = true;
    hobbyAutoInterval = setInterval(() => {
      hobbyIndex = (hobbyIndex + 1) % totalHobbySlides;
      updateHobbySlider();
    }, 3600);
  }

  function pauseHobbyAutoPlay() {
    hobbyAutoPlay = false;
    clearInterval(hobbyAutoInterval);
  }

  hobbySlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slide-dot";
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      goToHobbySlide(index);
      startHobbyAutoPlay();
    });
    hobbyDotsContainer.appendChild(dot);
  });

  hobbyPrev.addEventListener("click", () => {
    goToHobbySlide(hobbyIndex - 1);
    startHobbyAutoPlay();
  });

  hobbyNext.addEventListener("click", () => {
    goToHobbySlide(hobbyIndex + 1);
    startHobbyAutoPlay();
  });

  hobbySlider.addEventListener("mouseenter", pauseHobbyAutoPlay);
  hobbySlider.addEventListener("mouseleave", () => {
    if (!hobbyAutoPlay) startHobbyAutoPlay();
  });

  startHobbyAutoPlay();
}

// Gallery slider functionality
const galleryList = document.querySelector("#gallery-list");
const galleryPrev = document.getElementById("gallery-prev");
const galleryNext = document.getElementById("gallery-next");
const galleryDotsContainer = document.getElementById("gallery-dots");

if (galleryList && galleryPrev && galleryNext && galleryDotsContainer) {
  let galleryItems = Array.from(galleryList.querySelectorAll(".gallery-item"));
  const originalGalleryItems = [...galleryItems];
  const galleryScrollAmount = 400;
  let currentGalleryDot = 0;
  let galleryAutoScrollInterval;
  let isGalleryAutoScrolling = true;

  function createGalleryInfiniteLoop() {
    originalGalleryItems.forEach((item) => {
      const clonedItem = item.cloneNode(true);
      galleryList.appendChild(clonedItem);
    });
    galleryItems = Array.from(galleryList.querySelectorAll(".gallery-item"));
  }

  createGalleryInfiniteLoop();

  originalGalleryItems.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.className = "gallery-dot";
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      resetGalleryAutoScroll();
      const scrollLeft =
        (galleryList.scrollWidth / (originalGalleryItems.length * 2)) * index * 2;
      galleryList.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });
    });
    galleryDotsContainer.appendChild(dot);
  });

  const galleryDots = galleryDotsContainer.querySelectorAll(".gallery-dot");

  galleryList.addEventListener("scroll", () => {
    const scrollPosition = galleryList.scrollLeft;
    const galleryWidth = galleryList.offsetWidth / 2;
    currentGalleryDot = Math.round(scrollPosition / galleryWidth) % originalGalleryItems.length;

    galleryDots.forEach((dot, index) => {
      dot.classList.remove("active");
      if (index === currentGalleryDot) {
        dot.classList.add("active");
      }
    });
  });

  function galleryAutoScroll() {
    if (isGalleryAutoScrolling) {
      galleryList.scrollBy({
        left: galleryScrollAmount,
        behavior: "smooth",
      });

      setTimeout(() => {
        if (
          galleryList.scrollLeft >=
          galleryList.scrollWidth - galleryList.offsetWidth - 50
        ) {
          galleryList.scrollLeft = 0;
        }
      }, 600);
    }
  }

  function resetGalleryAutoScroll() {
    isGalleryAutoScrolling = true;
    clearInterval(galleryAutoScrollInterval);
    galleryAutoScrollInterval = setInterval(galleryAutoScroll, 4000);
  }

  galleryAutoScrollInterval = setInterval(galleryAutoScroll, 4000);

  galleryList.addEventListener("mouseenter", () => {
    isGalleryAutoScrolling = false;
  });

  galleryList.addEventListener("mouseleave", () => {
    resetGalleryAutoScroll();
  });

  galleryPrev.addEventListener("click", () => {
    resetGalleryAutoScroll();
    galleryList.scrollBy({
      left: -galleryScrollAmount,
      behavior: "smooth",
    });
  });

  galleryNext.addEventListener("click", () => {
    resetGalleryAutoScroll();
    galleryList.scrollBy({
      left: galleryScrollAmount,
      behavior: "smooth",
    });
  });
}

// About section image slider
const aboutSlider = document.getElementById("about-slider");
if (aboutSlider) {
  const sliderItems = Array.from(aboutSlider.querySelectorAll(".slider-item"));
  const prevBtn = document.getElementById("about-prev");
  const nextBtn = document.getElementById("about-next");
  let currentSlide = 0;
  let autoSliderInterval;

  function showSlide(index) {
    sliderItems.forEach((item, i) => {
      item.classList.remove("active-slide");
    });
    sliderItems[index].classList.add("active-slide");
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % sliderItems.length;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + sliderItems.length) % sliderItems.length;
    showSlide(currentSlide);
  }

  function startAutoSlide() {
    autoSliderInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoSlide() {
    clearInterval(autoSliderInterval);
    startAutoSlide();
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevSlide();
      resetAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextSlide();
      resetAutoSlide();
    });
  }

  aboutSlider.addEventListener("mouseenter", () => {
    clearInterval(autoSliderInterval);
  });

  aboutSlider.addEventListener("mouseleave", () => {
    startAutoSlide();
  });

  startAutoSlide();
}

// Download CV with progress animation
const downloadBtn = document.getElementById("download-cv-btn");
const downloadProgress = document.getElementById("download-progress");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

if (downloadBtn) {
  downloadBtn.addEventListener("click", (e) => {
    e.preventDefault();

    downloadProgress.style.display = "flex";
    progressFill.style.width = "0%";
    progressText.textContent = "0%";
    downloadBtn.style.opacity = "0.5";
    downloadBtn.disabled = true;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;

      if (progress > 90) {
        progress = 90;
      }

      progressFill.style.width = progress + "%";
      progressText.textContent = Math.round(progress) + "%";

      if (progress >= 90) {
        clearInterval(interval);

        setTimeout(() => {
          progressFill.style.width = "100%";
          progressText.textContent = "100%";

          const link = downloadBtn.href;
          const a = document.createElement("a");
          a.href = link;
          a.download = "CV - Fitahiana Andriamialison.pdf";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);

          setTimeout(() => {
            downloadProgress.style.display = "none";
            downloadBtn.style.opacity = "1";
            downloadBtn.disabled = false;
          }, 1000);
        }, 500);
      }
    }, 300);
  });
}

