(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-links');
  const navLinks = [...menu.querySelectorAll('a[href^="#"]')];

  const closeMenu = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  let scheduled = false;
  function highlightSection() {
    const offset = document.querySelector('.site-header').offsetHeight + 90;
    const visible = sections.filter(section => section.getBoundingClientRect().top <= offset).at(-1);
    navLinks.forEach(link => {
      if (visible && link.hash === '#' + visible.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(highlightSection); }
  }, { passive: true });
  highlightSection();

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!motion.matches && 'IntersectionObserver' in window) {
    const items = [...document.querySelectorAll('[data-reveal]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
          entry.target.addEventListener('animationend', () => entry.target.classList.remove('reveal-visible'), { once: true });
        }
      });
    }, { threshold: 0.07 });
    items.forEach(item => {
      if (item.getBoundingClientRect().top > innerHeight) item.classList.add('reveal-pending');
      observer.observe(item);
    });
    motion.addEventListener('change', event => {
      if (event.matches) {
        observer.disconnect();
        items.forEach(item => item.classList.remove('reveal-pending', 'reveal-visible'));
      }
    });
  }
})();