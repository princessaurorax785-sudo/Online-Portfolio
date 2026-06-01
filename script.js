// ==========================================
// 1. Smooth Scrolling (Lenis)
// ==========================================
/*
  This section initializes the Lenis smooth scroll library.
  It keeps page scrolling fluid and polished by delegating frame updates to the RAF loop.
  The raf() function is called continuously so Lenis can interpolate scroll values.
  Use this when you want a smoother experience than the browser's native scroll.
*/
const lenis = new Lenis();
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ==========================================
// 2. Cyberpunk Typewriter Effect
// ==========================================
/*
  This block animates the role text like a typewriter.
  It cycles through the roles array, typing and deleting letters one by one.
  Type speed changes depending on whether text is being typed or erased.
  The effect is useful for dynamic hero headers and attention-grabbing intro text.
*/
const typeWriterElement = document.querySelector('.typewriter-text');
if (typeWriterElement) {
  const roles = ['APP DEVELOPER', 'GAME DESIGNER', 'COMP ENG STUDENT'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeWriter() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typeWriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typeWriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 500;
    }

    setTimeout(typeWriter, typeSpeed);
  }

  setTimeout(typeWriter, 1000);
}

// ==========================================
// 3. Stats Number Counter
// ==========================================
/*
  This counter animates numeric stats when the stats section enters the viewport.
  IntersectionObserver detects when the element is visible enough to start the count.
  Each .stat-number increases smoothly from 0 to its target value.
  This is ideal for showcasing achievements, experience, or project numbers.
*/
const statNumbers = document.querySelectorAll('.stat-number');
if (statNumbers.length > 0) {
  const countUp = (element) => {
    const target = +element.getAttribute('data-target');
    const count = +element.innerText;
    const speed = 100;
    const inc = target / speed;

    if (count < target) {
      element.innerText = Math.ceil(count + inc);
      setTimeout(() => countUp(element), 20);
    } else {
      element.innerText = target;
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          statNumbers.forEach((stat) => countUp(stat));
          observer.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(document.querySelector('.stats-bar'));
}

// ==========================================
// 4. Cyberpunk Sparks (Particle System)
// ==========================================
/*
  This canvas-based particle system creates drifting spark effects.
  Particles are drawn as small circles that move upward and respawn at the bottom.
  The colors and motion add subtle energy to the background.
  It also resizes gracefully when the browser window changes size.
*/
const canvas = document.getElementById('particle-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particlesArray = [];

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 2 - 1;
      this.speedY = Math.random() * -2;
      this.color = Math.random() > 0.5 ? '#fce300' : '#ff003c';
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.size > 0.1) this.size -= 0.01;

      if (this.y < 0 || this.size <= 0.1) {
        this.y = canvas.height;
        this.x = Math.random() * canvas.width;
        this.size = Math.random() * 2 + 1;
      }
    }

    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particlesArray = [];

    for (let i = 0; i < 70; i++) {
      particlesArray.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach((particle) => {
      particle.update();
      particle.draw();
    });
    requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  });
}
