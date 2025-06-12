const swiper = new Swiper('.hero-swiper', {
  // Optional parameters
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  coverflowEffect: {
    rotate: 50,
    stretch: 0,
    depth: 20,
    modifier: 1,
    slideShadows: true,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

});

const testimonial = new Swiper('.testimonial', {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  loop: true, // Continuous looping
  freeMode: false, // Disable freeMode for smoother snapping
  coverflowEffect: {
    rotate: 30, // Adjust rotation for better visibility
    stretch: -10, // Creates a "spread-out" effect
    depth: 180, // Adds more depth to slides
    modifier: 1, // Intensifies the 3D effect
    slideShadows: true,
  },
  scrollbar: {
    el: ".swiper-scrollbar",
    hide: true,
  },
  breakpoints: {
    640: { slidesPerView: 1 }, // 1 slide for smaller screens
    768: { slidesPerView: 2 }, // 2 slides for medium screens
    1024: { slidesPerView: 4 }, // 3 slides for larger screens
  },
  pagination:{
    el: ".swiper-pagination",
    type: "progressbar",
  }
});
