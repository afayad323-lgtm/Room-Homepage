//active slide

let prev = document.querySelector(".prev");
let next = document.querySelector(".next");
let slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

next.addEventListener("click", function () {
  current++;
  if (current >= slides.length) {
    current = 0;
  }
  showSlide(current);
});

prev.addEventListener("click", () => {
  current--;
  if (current < 0) current = slides.length - 1;
  showSlide(current);
});

let menu = document.querySelector(".menu-toggle");
let mainNav = document.querySelector(".main-nav");

menu.addEventListener("click", () => {
  mainNav.classList.toggle("show");
});
