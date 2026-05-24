// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved preference; default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});


// ===== SPA PAGE NAVIGATION =====
const pages = document.querySelectorAll('.page');
const allNavLinks = document.querySelectorAll('[data-page]');

function showPage(pageId) {
  // Hide all pages
  pages.forEach(p => {
    p.classList.remove('page-active');
    p.classList.add('page-hidden');
  });

  // Show the target page
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.remove('page-hidden');
    target.classList.add('page-active');
  }

  // Update active nav link
  allNavLinks.forEach(link => {
    link.classList.remove('nav-active');
    if (link.dataset.page === pageId) {
      link.classList.add('nav-active');
    }
  });

  // Update URL hash without scrolling
  history.pushState(null, '', '#' + pageId);

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-run reveal animations for newly shown elements
  triggerReveal();
}

// Intercept all data-page link clicks
document.addEventListener('click', function(e) {
  const link = e.target.closest('[data-page]');
  if (link) {
    e.preventDefault();
    showPage(link.dataset.page);
  }
});

// Handle browser back/forward
window.addEventListener('popstate', function() {
  const hash = window.location.hash.replace('#', '') || 'home';
  showPage(hash);
});

// Load page from URL hash on first load
(function init() {
  const hash = window.location.hash.replace('#', '') || 'home';
  showPage(hash);
})();


// ===== SCROLL REVEAL =====
function triggerReveal() {
  const revealEls = document.querySelectorAll(
    '.page-active .service-card, .page-active .project-card, ' +
    '.page-active .skill-tag, .page-active .contact-item, .page-active .about-grid'
  );

  revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;

    // Small delay so CSS transition fires after repaint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });
}


// ===== CONTACT FORM =====
function handleSubmit(e) {
  e.preventDefault();
  alert('Thank you! Your message has been sent.\n(Connect this form to a backend or Formspree to make it live.)');
  e.target.reset();
}
