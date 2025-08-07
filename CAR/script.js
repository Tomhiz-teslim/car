document.addEventListener("DOMContentLoaded", () => {
  // Change header background color on scroll
  const dynamicNav = document.getElementById("head");

  const changeBackColor = () => {
      if (window.scrollY > 20) {
          dynamicNav?.classList.add("head-active");
      } else {
          dynamicNav?.classList.remove("head-active");
      }
  };

  window.addEventListener("scroll", changeBackColor);

  // Intersection Observer for section animations
  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver(
      (entries) => {
          entries.forEach((entry) => {
              if (entry.isIntersecting) {
                  entry.target.classList.add("visible");
              } else {
                  entry.target.classList.remove("visible");
              }
          });
      },
      { threshold: 0.1 } // Trigger when 10% of the element is visible
  );

  sections.forEach((section) => observer.observe(section));

  // Testimonials Slider
  const slides = document.querySelectorAll(".testimonial-slide");
  const prevBtn = document.querySelector(".testimonial-prev");
  const nextBtn = document.querySelector(".testimonial-next");
  let currentIndex = 0;

  const showSlide = (index) => {
      slides.forEach((slide, i) => {
          slide.classList.toggle("active", i === index);
      });
  };

  prevBtn?.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
  });

  nextBtn?.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
  });

  // Initialize the first slide
  showSlide(currentIndex);

  // Responsive Carousel Slider
  const track = document.querySelector(".carousel-track");
  const carouselSlides = Array.from(track?.children || []);
  const prevButton = document.querySelector(".carousel-button.prev");
  const nextButton = document.querySelector(".carousel-button.next");
  let currentSlideIndex = 0;

  const moveToSlide = (index) => {
      const slideWidth = carouselSlides[0]?.getBoundingClientRect().width || 0;
      if (track) track.style.transform = `translateX(-${index * slideWidth}px)`;
      currentSlideIndex = index;
  };

  nextButton?.addEventListener("click", () => {
      const nextIndex = (currentSlideIndex + 1) % carouselSlides.length;
      moveToSlide(nextIndex);
  });

  prevButton?.addEventListener("click", () => {
      const prevIndex = (currentSlideIndex - 1 + carouselSlides.length) % carouselSlides.length;
      moveToSlide(prevIndex);
  });

  // Resize event listener for responsiveness
  window.addEventListener("resize", () => moveToSlide(currentSlideIndex));

  // Highlight Active Navigation Link
  const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".navbar a");

  navLinks.forEach((link) => {
      if (link.getAttribute("href") === currentPage) {
          link.classList.add("active");
      }
  });
});


