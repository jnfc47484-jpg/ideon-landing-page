const revealElements = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if (!reduceMotion) {
  const parallaxElements = document.querySelectorAll(".page-glow, .offer__glow");
  let scrollPending = false;

  const updateParallax = () => {
    const scrollY = window.scrollY;
    parallaxElements.forEach((element, index) => {
      const speed = index === 1 ? 0.045 : 0.075;
      element.style.setProperty("--parallax-offset", `${Math.round(scrollY * speed)}px`);
    });
    scrollPending = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollPending) {
        window.requestAnimationFrame(updateParallax);
        scrollPending = true;
      }
    },
    { passive: true }
  );
}

const tiltElement = document.querySelector("[data-tilt]");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (tiltElement && finePointer && !reduceMotion) {
  tiltElement.addEventListener("pointermove", (event) => {
    const bounds = tiltElement.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const book = tiltElement.querySelector(".hero__book");
    book.style.transform = `rotateY(${-7 + x * 7}deg) rotateX(${-y * 5}deg) rotateZ(${-2 + x * 2}deg)`;
  });

  tiltElement.addEventListener("pointerleave", () => {
    const book = tiltElement.querySelector(".hero__book");
    book.style.transform = "";
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}
