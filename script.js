const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.16 });

document.querySelectorAll('.section-heading, .service-card, .feature-grid article, .quote-box, .gallery-grid img, .cta-box').forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});
