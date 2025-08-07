
  let currentIndex = 0;
  const slides = document.querySelectorAll(".moving-slide");
  const totalSlides = slides.length;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) {
        slide.classList.add("active");
      }
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
  }

  // Initial slide
  showSlide(currentIndex);

  // Change slide every 5 seconds
  setInterval(nextSlide, 2000);
