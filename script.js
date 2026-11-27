const menuBtn = document.querySelector("#menuBtn");
const mobileMenu = document.querySelector("#mobileMenu");
const toggleMenu = () => {
  if (mobileMenu.classList.contains("hidden")) {
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("flex");
  } else {
    mobileMenu.classList.add("hidden");
    mobileMenu.classList.remove("flex");
  }
};
menuBtn.addEventListener("click", toggleMenu);

// ---------- STEP 1: grab the elements we need ----------
const track = document.getElementById("track");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const counter = document.getElementById("counter-1");
const counter2 = document.getElementById("counter-2");
const counter3 = document.getElementById("counter-3");
console.log(counter, counter2, counter3);

// ---------- STEP 2: remember which slide we are on ----------
// 0 = first slide, 1 = second slide, and so on
let currentIndex = 0;
const totalSlides = track.children.length; // counts the slides for us

// ---------- STEP 3: a function that shows the current slide ----------
function showSlide() {
  // Each slide is 100% of the window's width.
  // Slide 0 -> move 0%, slide 1 -> move -100%, slide 2 -> move -200%...
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  // Update the current slide
  if (currentIndex === 0) {
    counter.style.opacity = 1;
    counter2.style.opacity = 0.5;
    counter3.style.opacity = 0.5;
  } else if (currentIndex === 1) {
    counter.style.opacity = 0.5;
    counter2.style.opacity = 1;
    counter3.style.opacity = 0.5;
  } else if (currentIndex === 2) {
    counter.style.opacity = 0.5;
    counter2.style.opacity = 0.5;
    counter3.style.opacity = 1;
  }
}

// ---------- STEP 4: what happens when you click the buttons ----------
nextBtn.addEventListener("click", () => {
  currentIndex++; // go forward one slide
  if (currentIndex === totalSlides) {
    // went past the last one?
    currentIndex = 0; // jump back to the first
  }

  showSlide();
});

prevBtn.addEventListener("click", () => {
  currentIndex--; // go back one slide
  if (currentIndex < 0) {
    // went before the first one?
    currentIndex = totalSlides - 1; // jump to the last
  }

  showSlide();
});

// ---------- STEP 5: show the first slide when the page loads ----------
showSlide();
