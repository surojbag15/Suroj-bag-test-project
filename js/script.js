const navbartoggeler = document.querySelector(".menu-btn");
const navbarCollapsed = document.querySelector(".navbar-collapsed");

navbartoggeler.addEventListener("click", () => {
  navbartoggeler.classList.toggle("menu-active");
  navbarCollapsed.classList.toggle("menu-open");
});

const slides = document.querySelectorAll(".slide");
const nextBtn = document.getElementById("nextSlide");
const prevBtn = document.getElementById("prevSlide");
const counter = document.getElementById("currentSlide");

let current = 0;
let autoSlide;

document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slide");
  const nextBtn = document.getElementById("nextSlide");
  const prevBtn = document.getElementById("prevSlide");
  const counter = document.getElementById("currentSlide");

  let current = 0;
  let timer;

  function showSlide(index) {
    // hide all
    slides.forEach(function (slide) {
      slide.classList.remove("active");
    });

    const slide = slides[index];

    slide.classList.add("active");

    gsap.fromTo(
      slide.querySelector("img"),
      {
        scale: 1.08,
      },
      {
        scale: 1,
        duration: 1.2,
        ease: "power2.out",
      },
    );

    gsap.fromTo(
      slide.querySelector(".slide-content"),
      {
        opacity: 0,
        x: 40,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        ease: "power2.out",
      },
    );

    counter.innerText = String(index + 1).padStart(2, "0");
  }

  function nextSlide() {
    current++;

    if (current >= slides.length) {
      current = 0;
    }

    showSlide(current);

    restartTimer();
  }

  function previousSlide() {
    current--;

    if (current < 0) {
      current = slides.length - 1;
    }

    showSlide(current);

    restartTimer();
  }

  nextBtn.addEventListener("click", nextSlide);

  prevBtn.addEventListener("click", previousSlide);

  function startTimer() {
    timer = setInterval(function () {
      nextSlide();
    }, 5000);
  }

  function restartTimer() {
    clearInterval(timer);

    startTimer();
  }

  showSlide(0);

  startTimer();
});
