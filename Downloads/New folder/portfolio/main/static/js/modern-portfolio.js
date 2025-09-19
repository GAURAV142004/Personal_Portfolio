// Modern Portfolio JavaScript

// Particle System Class
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.particles = [];
    this.mouse = { x: 0, y: 0 };

    this.resize();
    this.init();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    const particleCount = Math.floor(
      (this.canvas.width * this.canvas.height) / 15000
    );

    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: this.getRandomColor(),
      });
    }
  }

  getRandomColor() {
    const colors = ["#00d4ff", "#ff0080", "#00ff88", "#8b5cf6", "#ff6b35"];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  bindEvents() {
    window.addEventListener("resize", () => this.resize());

    this.canvas.addEventListener("mousemove", (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    this.canvas.addEventListener("mouseleave", () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach((particle, index) => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;

      // Wrap around edges
      if (particle.x < 0) particle.x = this.canvas.width;
      if (particle.x > this.canvas.width) particle.x = 0;
      if (particle.y < 0) particle.y = this.canvas.height;
      if (particle.y > this.canvas.height) particle.y = 0;

      // Mouse interaction
      const dx = this.mouse.x - particle.x;
      const dy = this.mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 100) {
        const force = (100 - distance) / 100;
        particle.vx += (dx / distance) * force * 0.01;
        particle.vy += (dy / distance) * force * 0.01;
      }

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = particle.color;
      this.ctx.globalAlpha = particle.opacity;
      this.ctx.fill();

      // Draw connections
      this.particles.slice(index + 1).forEach((otherParticle) => {
        const dx = particle.x - otherParticle.x;
        const dy = particle.y - otherParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
          this.ctx.beginPath();
          this.ctx.moveTo(particle.x, particle.y);
          this.ctx.lineTo(otherParticle.x, otherParticle.y);
          this.ctx.strokeStyle = particle.color;
          this.ctx.globalAlpha = ((120 - distance) / 120) * 0.2;
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      });
    });

    this.ctx.globalAlpha = 1;
    requestAnimationFrame(() => this.animate());
  }
}

// Smooth Scrolling and Navigation
class SmoothScroll {
  constructor() {
    this.initSmoothScroll();
    this.initNavbarScroll();
    this.initActiveSection();
  }

  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    });
  }

  initNavbarScroll() {
    const navbar = document.querySelector(".navbar");
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      lastScrollY = currentScrollY;
    });
  }

  initActiveSection() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
      const scrollPos = window.scrollY + 100;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${sectionId}`) {
              link.classList.add("active");
            }
          });
        }
      });
    });
  }
}

// Mobile Navigation
class MobileNav {
  constructor() {
    this.navToggle = document.querySelector(".nav-toggle");
    this.navMenu = document.querySelector(".nav-menu");
    this.navLinks = document.querySelectorAll(".nav-link");

    this.bindEvents();
  }

  bindEvents() {
    if (this.navToggle) {
      this.navToggle.addEventListener("click", () => this.toggleMenu());
    }

    this.navLinks.forEach((link) => {
      link.addEventListener("click", () => this.closeMenu());
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".navbar")) {
        this.closeMenu();
      }
    });
  }

  toggleMenu() {
    this.navToggle.classList.toggle("active");
    this.navMenu.classList.toggle("active");
  }

  closeMenu() {
    this.navToggle.classList.remove("active");
    this.navMenu.classList.remove("active");
  }
}

// Scroll Reveal Animation
class ScrollReveal {
  constructor() {
    this.elements = document.querySelectorAll("[data-reveal]");
    this.bindEvents();
  }

  bindEvents() {
    window.addEventListener("scroll", () => this.revealElements());
    window.addEventListener("load", () => this.revealElements());
  }

  revealElements() {
    this.elements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        element.classList.add("revealed");
      }
    });
  }
}

// Typing Animation
class TypingAnimation {
  constructor(element, texts, speed = 100) {
    this.element = element;
    this.texts = texts;
    this.speed = speed;
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;

    this.type();
  }

  type() {
    const currentText = this.texts[this.textIndex];

    if (this.isDeleting) {
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    let delay = this.speed;

    if (this.isDeleting) {
      delay = this.speed / 2;
    }

    if (!this.isDeleting && this.charIndex === currentText.length) {
      delay = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
      delay = 500;
    }

    setTimeout(() => this.type(), delay);
  }
}

// 3D Tilt Effect
class TiltEffect {
  constructor() {
    this.cards = document.querySelectorAll(".card, .profile-3d");
    this.initTilt();
  }

  initTilt() {
    this.cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => this.handleMouseMove(e, card));
      card.addEventListener("mouseleave", (e) =>
        this.handleMouseLeave(e, card)
      );
    });
  }

  handleMouseMove(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  }

  handleMouseLeave(e, card) {
    card.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  }
}

// Progress Bar Animation
class ProgressBars {
  constructor() {
    this.progressBars = document.querySelectorAll(".progress-bar");
    this.animateOnScroll();
  }

  animateOnScroll() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateProgress(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    this.progressBars.forEach((bar) => {
      observer.observe(bar);
    });
  }

  animateProgress(progressBar) {
    const progress = progressBar.dataset.progress;
    const progressFill = progressBar.querySelector(".progress-fill");

    if (progressFill) {
      progressFill.style.width = `${progress}%`;
    }
  }
}

// Cursor Effect
class CursorEffect {
  constructor() {
    this.cursor = document.createElement("div");
    this.cursorFollower = document.createElement("div");
    this.init();
  }

  init() {
    this.cursor.className = "custom-cursor";
    this.cursorFollower.className = "cursor-follower";

    document.body.appendChild(this.cursor);
    document.body.appendChild(this.cursorFollower);

    this.bindEvents();
  }

  bindEvents() {
    document.addEventListener("mousemove", (e) => {
      this.cursor.style.left = e.clientX + "px";
      this.cursor.style.top = e.clientY + "px";

      setTimeout(() => {
        this.cursorFollower.style.left = e.clientX + "px";
        this.cursorFollower.style.top = e.clientY + "px";
      }, 100);
    });

    document.querySelectorAll("a, button, .card").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        this.cursor.classList.add("cursor-hover");
        this.cursorFollower.classList.add("cursor-hover");
      });

      el.addEventListener("mouseleave", () => {
        this.cursor.classList.remove("cursor-hover");
        this.cursorFollower.classList.remove("cursor-hover");
      });
    });
  }
}

// Loading Screen
class LoadingScreen {
  constructor() {
    this.loadingElement = document.querySelector(".loading");
    this.init();
  }

  init() {
    window.addEventListener("load", () => {
      setTimeout(() => {
        if (this.loadingElement) {
          this.loadingElement.classList.add("hide");
          setTimeout(() => {
            this.loadingElement.remove();
          }, 500);
        }
      }, 1000);
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize particle system
  const canvas = document.getElementById("particles-canvas");
  if (canvas) {
    new ParticleSystem(canvas);
  }

  // Initialize other components
  new SmoothScroll();
  new MobileNav();
  new ScrollReveal();
  new TiltEffect();
  new ProgressBars();
  new LoadingScreen();

  // Initialize typing animation if element exists
  const typingElement = document.querySelector(".typing-animation");
  if (typingElement) {
    new TypingAnimation(typingElement, [
      "Computer Engineering Student",
      "Python Developer",
      "Web Developer",
      "AI Enthusiast",
      "Problem Solver",
    ]);
  }

  // Initialize cursor effect on desktop
  if (window.innerWidth > 768) {
    new CursorEffect();
  }

  // Add reveal attributes to elements
  document
    .querySelectorAll(".card, .section-title, .hero-content")
    .forEach((el, index) => {
      el.setAttribute("data-reveal", "");
      el.style.opacity = "0";
      el.style.transform = "translateY(50px)";
      el.style.transition = "all 0.6s ease-out";
      el.style.transitionDelay = `${index * 0.1}s`;
    });

  // Reveal animation styles
  const style = document.createElement("style");
  style.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .custom-cursor {
            position: fixed;
            width: 20px;
            height: 20px;
            background: var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: all 0.1s ease;
        }
        
        .cursor-follower {
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%, -50%);
            transition: all 0.3s ease;
            opacity: 0.5;
        }
        
        .cursor-hover {
            transform: translate(-50%, -50%) scale(1.5);
        }
        
        .progress-bar {
            background: rgba(255, 255, 255, 0.1);
            height: 8px;
            border-radius: 4px;
            overflow: hidden;
            margin: 10px 0;
        }
        
        .progress-fill {
            height: 100%;
            background: var(--gradient-primary);
            width: 0%;
            transition: width 2s ease-out;
            border-radius: 4px;
        }
        
        .nav-link.active {
            color: var(--primary);
            text-shadow: 0 0 10px var(--primary);
        }
        
        @media (max-width: 768px) {
            .custom-cursor,
            .cursor-follower {
                display: none;
            }
        }
    `;
  document.head.appendChild(style);
});

// Utility function for throttling
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Utility function for debouncing
function debounce(func, wait, immediate) {
  let timeout;
  return function () {
    const context = this;
    const args = arguments;
    const later = function () {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}
