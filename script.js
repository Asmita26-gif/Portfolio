// Typing Effect
var typed = new Typed(".typing", {
  strings: ["Frontend Developer", "UI Developer", "Web Designer"],
  typeSpeed: 80,
  backSpeed: 40,
  loop: true
});

// Scroll Reveal
ScrollReveal().reveal('.home-content', { delay: 200, origin: 'left', distance: '40px' });
ScrollReveal().reveal('.skill', { delay: 100, interval: 100 });
ScrollReveal().reveal('.project-card', { delay: 100, interval: 100 });
ScrollReveal().reveal('.contact form', { delay: 200 });
