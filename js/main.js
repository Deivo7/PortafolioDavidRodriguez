// Smooth scroll (extra easing) for internal anchors
(function() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;
      const el = document.getElementById(targetId) || document.querySelector(`[name="${targetId}"]`);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

// Scroll reveal animations
(function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// Hover ripple effect for cards (subtle)
(function() {
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      card.style.background = `radial-gradient(400px 80px at ${x}px ${y}px, rgba(0,145,63,.10), rgba(255,255,255,.02) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = 'linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01))';
    });
  });
})();

// Basic email obfuscation (defense-in-depth)
(function() {
  const emailLinks = Array.from(document.querySelectorAll('a[href^="mailto:"]'));
  emailLinks.forEach(a => {
    const href = a.getAttribute('href');
    if (!href.includes('[at]')) return;
    const real = href.replace('[at]', '@');
    a.setAttribute('href', real);
  });
})();
