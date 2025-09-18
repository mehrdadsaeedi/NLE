document.addEventListener("DOMContentLoaded", () => {
  const particlesContainer = document.getElementById("particles");
  const numberOfParticles = 50;

  // Generate random particles
  for (let i = 0; i < numberOfParticles; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 5 + 2; // particle size (2px – 7px)
    const posX = Math.random() * 100; // random X position
    const posY = Math.random() * 100; // random Y position
    const delay = Math.random() * 15; // random animation delay

    Object.assign(particle.style, {
      width: `${size}px`,
      height: `${size}px`,
      left: `${posX}vw`,
      top: `${posY}vh`,
      animationDelay: `${delay}s`,
    });

    particlesContainer.appendChild(particle);
  }

  // Smooth scroll for nav & footer links
  document.querySelectorAll("nav a, .footer-links a").forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();

      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("nav ul");

  toggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
});
