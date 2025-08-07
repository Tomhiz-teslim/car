// Handle fading slides
const carouselSlides = document.querySelectorAll('.carousel-slide');
let currentSlideIndex = 0;

function changeSlide() {
    carouselSlides.forEach(slide => slide.classList.remove('active'));
    carouselSlides[currentSlideIndex].classList.add('active');
    currentSlideIndex = (currentSlideIndex + 1) % carouselSlides.length;
}

// Start fade-in/fade-out carousel
setInterval(changeSlide, 2000);

// Handle horizontal scrolling logo carousel
document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.querySelector('.catRepo');
    const items = carousel.querySelectorAll('a');
    const itemWidth = items[0].offsetWidth + 10; // Includes margin or gap
    let position = 0;

    // Duplicate items for infinite loop effect
    items.forEach(item => {
        const clone = item.cloneNode(true);
        carousel.appendChild(clone);
    });

    function moveCarousel() {
        position -= itemWidth;

        // Reset position when loop completes
        if (Math.abs(position) >= items.length * itemWidth) {
            position = 0;
            carousel.style.transition = 'none';
            carousel.style.transform = `translateX(${position}px)`;
            setTimeout(() => {
                carousel.style.transition = 'transform 0.5s ease-in-out';
            });
        } else {
            carousel.style.transform = `translateX(${position}px)`;
        }
    }

    setInterval(moveCarousel, 2000);
});
