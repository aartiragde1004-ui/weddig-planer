let currentIndex = 0;
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.createElement("div");
dotsContainer.classList.add("dots");

// dots 
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
});
document.querySelector(".hero").appendChild(dotsContainer);

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  if (index >= slides.length) currentIndex = 0;
  else if (index < 0) currentIndex = slides.length - 1;
  else currentIndex = index;

  const slider = document.querySelector(".slider");
  slider.style.transform = `translateX(-${currentIndex * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[currentIndex].classList.add("active");
}

function goToSlide(index) {
  showSlide(index);
}

function autoSlide() {
  currentIndex++;
  showSlide(currentIndex);
}
showSlide(0);

// auto slide
setInterval(autoSlide, 4000);

// Fade-in animation for team cards
document.addEventListener("DOMContentLoaded", () => {
  const teamCards = document.querySelectorAll(".team-card");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  teamCards.forEach(card => {
    card.classList.add("hidden");
    observer.observe(card);
  });
});


