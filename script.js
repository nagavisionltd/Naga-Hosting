(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.desktop-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.gsap && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero-copy > *', { y: 28, opacity: 0, duration: .8, stagger: .11, ease: 'power3.out', delay: .15 });
    gsap.from('.hero-art .orbit, .hero-art .core, .hero-art .node', { scale: .82, opacity: 0, duration: 1.1, stagger: .1, ease: 'power3.out', delay: .35 });
    gsap.to('.orbit-one', { rotation: 332, duration: 38, repeat: -1, ease: 'none' });
    gsap.to('.orbit-two', { rotation: 407, duration: 52, repeat: -1, ease: 'none' });
    gsap.to('.core-ring', { rotation: 360, duration: 24, repeat: -1, ease: 'none' });
    gsap.utils.toArray('.section-kicker, .intro-layout, .feature-strip article, .plan-card, .faq-list details').forEach((el) => {
      gsap.from(el, { y: 34, opacity: 0, duration: .75, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    gsap.from('.limited-stamp', { rotation: -18, scale: .7, opacity: 0, duration: 1, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.limited-stamp', start: 'top 85%', once: true } });
  }
})();