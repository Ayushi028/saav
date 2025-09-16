// Smooth scroll animation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

//hamburger

document.addEventListener("DOMContentLoaded", function () {
    const toggleIcon = document.querySelector(".hambur i");
    const navLinks = document.getElementById("nav-links");
    const navbar = document.getElementById("navbar");

    // Toggle menu visibility and icon + expand navbar
    document.querySelector(".hambur").addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("active");
      navbar.classList.toggle("expanded", isOpen);

      // Swap Font Awesome icon
      toggleIcon.classList.toggle("ri-menu-fill", !isOpen);
      toggleIcon.classList.toggle("ri-close-fill", isOpen);
    });

    // Close menu when a link is clicked (mobile UX)
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        navbar.classList.remove("expanded");

        // Reset icon to hamburger
        toggleIcon.classList.remove("fa-xmark");
        toggleIcon.classList.add("fa-bars");
      });
    });
  });

// cards movement
 

  // const cards = document.querySelectorAll('.card');
  // const cardsContainer = document.querySelector('.cards');
  // const carousel = document.querySelector('.carousel');
  // let currentIndex = 0;

  // function updateCarousel() {
  //   cards.forEach(card => card.classList.remove('active'));
  //   cards[currentIndex].classList.add('active');

  //   const cardWidth = cards[0].offsetWidth + 20; // 20px gap
  //   const containerCenter = carousel.offsetWidth / 2;
  //   const scrollOffset = currentIndex * cardWidth + cardWidth / 2;

  //   const translateX = containerCenter - scrollOffset;
  //   cardsContainer.style.transform = `translateX(${translateX}px)`;
  // }

  // setInterval(() => {
  //   currentIndex = (currentIndex + 1) % cards.length;
  //   updateCarousel();
  // }, 2000);

  // window.addEventListener('resize', updateCarousel);
  // updateCarousel();
if (window.innerWidth <= 768) {
  const cards = document.querySelectorAll('.card');
  const cardsContainer = document.querySelector('.cards');
  const carousel = document.querySelector('.carousel');
  let currentIndex = 0;

  function updateCarousel() {
    cards.forEach(card => card.classList.remove('active'));
    cards[currentIndex].classList.add('active');

    const cardWidth = cards[0].offsetWidth + 20; // 20px gap
    const containerCenter = carousel.offsetWidth / 2;
    const scrollOffset = currentIndex * cardWidth + cardWidth / 2;

    const translateX = containerCenter - scrollOffset;
    cardsContainer.style.transform = `translateX(${translateX}px)`;
  }

  setInterval(() => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel();
  }, 2000);

  window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
      updateCarousel();
    }
  });

  updateCarousel();
}


// Simple fade-in on scroll
const faders = document.querySelectorAll('.section');
const appearOptions = { threshold: 0.2 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('fade-in');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});


// const scroll = new LocomotiveScroll({
//   el: document.querySelector('.main'),
//   smooth: true
// });