// Moda ECCI — main.js

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Active nav link
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.navbar-nav .nav-link');
  const path = window.location.pathname.split('/').pop();
  links.forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Glossary filter
  const filterInput = document.getElementById('glossaryFilter');
  if (filterInput) {
    filterInput.addEventListener('input', () => {
      const val = filterInput.value.toLowerCase();
      document.querySelectorAll('.glossary-row').forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(val) ? '' : 'none';
      });
    });
  }

  // Scroll-reveal on cards
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
});

// ==========================
// Cambio de idioma - Glosario
// ==========================

const languageBtn = document.getElementById("languageBtn");

if (languageBtn) {

    let currentLanguage = "en";

    const glossaryTitle = document.getElementById("glossaryTitle");
    const counterText = document.getElementById("counterText");

    languageBtn.addEventListener("click", function () {

        const definitions = document.querySelectorAll(".definition");

        if (currentLanguage === "en") {

            definitions.forEach(function (def) {
                def.textContent = def.dataset.es;
            });

            if (glossaryTitle)
                glossaryTitle.textContent = "Glosario";

            if (counterText)
                counterText.innerHTML =
                    "Mostrando los 20 términos · <em>Showing all 20 terms</em>";

            languageBtn.textContent = "English";

            currentLanguage = "es";

        } else {

            definitions.forEach(function (def) {
                def.textContent = def.dataset.en;
            });

            if (glossaryTitle)
                glossaryTitle.textContent = "Glossary";

            if (counterText)
                counterText.innerHTML =
                    "Showing all 20 terms · <em>Mostrando los 20 términos</em>";

            languageBtn.textContent = "Español";

            currentLanguage = "en";
        }

    });

}