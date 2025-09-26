document.addEventListener("DOMContentLoaded", () => {
  const images = [
    "./assets/img/img-1.png",
    "./assets/img/img-2.png",
    "./assets/img/img-3.png",
  ];

  const sliderWrapper = document.querySelector(".slider-wrapper");
  const dotsContainer = document.querySelector(".slider-dots");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (!sliderWrapper || !dotsContainer || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  let slideInterval;

  sliderWrapper.innerHTML = "";
  dotsContainer.innerHTML = "";

  images.forEach((src, index) => {
    const slide = document.createElement("div");
    slide.classList.add("slide");
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Kopi ${index + 1}`;
    img.classList.add("rounded-md");
    slide.appendChild(img);
    sliderWrapper.appendChild(slide);

    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.setAttribute("data-index", index);
    dotsContainer.appendChild(dot);
  });

  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  const updateSlider = () => {
    sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot) => {
      dot.classList.remove("active");
      if (parseInt(dot.getAttribute("data-index")) === currentIndex) {
        dot.classList.add("active");
      }
    });
  };

  const showNextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  };

  const showPrevSlide = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  };

  const startAutoSlide = () => {
    slideInterval = setInterval(showNextSlide, 4000);
  };

  const resetAutoSlide = () => {
    clearInterval(slideInterval);
    startAutoSlide();
  };

  nextBtn.addEventListener("click", () => {
    showNextSlide();
    resetAutoSlide();
  });

  prevBtn.addEventListener("click", () => {
    showPrevSlide();
    resetAutoSlide();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentIndex = parseInt(dot.getAttribute("data-index"));
      updateSlider();
      resetAutoSlide();
    });
  });

  window.addEventListener("resize", () => {
    updateSlider();
  });

  updateSlider();
  startAutoSlide();
});
