// Animaciones al entrar en pantalla y actualización de la navegación lateral.
const sections = document.querySelectorAll(".menu-section");
const revealItems = document.querySelectorAll(".reveal");
const navDots = document.querySelectorAll(".nav-dot");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const currentId = entry.target.id;
    navDots.forEach((dot) => {
      dot.classList.toggle("active", dot.getAttribute("href") === `#${currentId}`);
    });
  });
}, { threshold: 0.55 });

sections.forEach((section) => sectionObserver.observe(section));
