// Main Menu Navigation
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});

//Main and Sub Menu Navigation
const MainBar = document.querySelector(".navbar");
const links = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");
const navbar = document.getElementById("sub-nav");
const hero = document.querySelector(".hero");
const image = document.getElementById("sub-home");

// Smooth scroll with offset
links.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    const offset = navbar.offsetHeight;

    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: "smooth",
    });
  });
});

// Active link on scroll
window.addEventListener("scroll", () => {
  let current = "";
  const offset = navbar.offsetHeight;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - offset - 5;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  links.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

  // Navbar background change on scroll
  if (window.scrollY > hero.offsetHeight) {
    navbar.classList.add("scrolled");
    MainBar.classList.add("scrolled");
    image.style.transform = "rotate(270deg)";
  } else {
    navbar.classList.remove("scrolled");
    MainBar.classList.remove("scrolled");
    image.style.transform = "rotate(0deg)";
  }
});

// LANGUAGE DROPDOWN
const langToggle = document.getElementById("langToggle");
const langMenu = document.getElementById("langMenu");

langToggle.addEventListener("click", () => {
  langMenu.style.display =
    langMenu.style.display === "block" ? "none" : "block";
});

// CHANGE LANGUAGE TEXT
document.querySelectorAll(".lang-dropdown div").forEach((item) => {
  item.addEventListener("click", () => {
    langToggle.innerHTML = item.innerHTML + " ▾";
    langMenu.style.display = "none";
  });
});

// CLOSE ON OUTSIDE CLICK
document.addEventListener("click", (e) => {
  if (!e.target.closest(".lang-wrapper")) {
    langMenu.style.display = "none";
  }
});

// SEARCH OVERLAY
const searchBtn = document.getElementById("searchBtn");
const searchOverlay = document.getElementById("searchOverlay");
const closeSearch = document.getElementById("closeSearch");

searchBtn.addEventListener("click", () => {
  searchOverlay.style.display = "flex";
});

closeSearch.addEventListener("click", () => {
  searchOverlay.style.display = "none";
});

// CLOSE WITH ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchOverlay.style.display = "none";
  }
});

//Slider (Highlights)
const slides = document.querySelector(".slides");
const cards = document.querySelectorAll(".card");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

let index = 0;
let visibleCards = window.innerWidth <= 900 ? 1 : 3;
let totalSlides = cards.length - visibleCards + 1;

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("span");
  dot.addEventListener("click", () => moveToSlide(i));
  dotsContainer.appendChild(dot);
}

function updateDots() {
  document.querySelectorAll(".dots span").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function moveToSlide(i) {
  index = i;
  const cardWidth = cards[0].offsetWidth + 30;
  slides.style.transform = `translateX(-${cardWidth * index}px)`;
  updateDots();
}

next.addEventListener("click", () => {
  if (index < totalSlides - 1) {
    index++;
  } else {
    index = 0;
  }
  moveToSlide(index);
});

prev.addEventListener("click", () => {
  if (index > 0) {
    index--;
  } else {
    index = totalSlides - 1;
  }
  moveToSlide(index);
});

updateDots();

//Carousel (Testimony)
const track = document.querySelector(".carousel-track");
const carousel = Array.from(document.querySelectorAll(".carousel-item"));
const navButtons = document.querySelectorAll(".nav-carousel");

let ind = 0;
let itemWidth = carousel[0].clientWidth;

function updateCarousel() {
  track.style.transform = `translateX(-${itemWidth * ind}px)`;

  // Disable buttons at edges
  document.querySelector('[data-direction="prev"]').disabled = ind === 0;
  document.querySelector('[data-direction="next"]').disabled =
    ind === carousel.length - 1;
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const direction = btn.dataset.direction;

    if (direction === "next" && ind < carousel.length - 1) {
      ind++;
    }

    if (direction === "prev" && ind > 0) {
      ind--;
    }

    track.style.transition = "transform 0.6s ease-in-out";
    updateCarousel();
  });
});

// Resize fix
window.addEventListener("resize", () => {
  itemWidth = carousel[0].clientWidth;
  track.style.transition = "none";
  updateCarousel();
});

// Init state
updateCarousel();
