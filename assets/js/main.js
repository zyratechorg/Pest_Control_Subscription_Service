/* ==========================================================================
   PestGuard 360 - Main JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initRTL();
  initNavbar();
  initAnimations();
  initParticles();
  initPlanSwitchers();
  initFAQ();
  initInspectionForms();
});

/* 1. Theme Toggle (Pure Black Dark Mode Preservation) */
const toggleTheme = () => {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);

  updateThemeIcons(newTheme);
};

const updateThemeIcons = (theme) => {
  const themeBtns = document.querySelectorAll('.theme-toggle');
  themeBtns.forEach(btn => {
    btn.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    btn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  });
};

const initTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  let currentTheme = 'light';
  if (savedTheme) {
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    currentTheme = 'dark';
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  
  updateThemeIcons(currentTheme);

  const themeBtns = document.querySelectorAll('.theme-toggle');
  themeBtns.forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });
};

/* 2. RTL Toggle */
const toggleRTL = () => {
  const html = document.documentElement;
  const currentDir = html.getAttribute('dir') || 'ltr';
  const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
  html.setAttribute('dir', newDir);
  localStorage.setItem('dir', newDir);
};

const initRTL = () => {
  const savedDir = localStorage.getItem('dir');
  if (savedDir) {
    document.documentElement.setAttribute('dir', savedDir);
  }
  
  const rtlBtns = document.querySelectorAll('.rtl-toggle');
  rtlBtns.forEach(btn => {
    btn.addEventListener('click', toggleRTL);
  });
};

/* 3. Navbar & Mobile Drawer */
const initNavbar = () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    }
  }

  const hamburger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.nav-drawer');
  const drawerClose = document.querySelector('.drawer-close');
  const overlay = document.querySelector('.drawer-overlay');

  const openDrawer = () => {
    if (drawer && overlay) {
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeDrawer = () => {
    if (drawer && overlay) {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
};

/* 4. Intersection Observer Animations */
const initAnimations = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const animatedElements = document.querySelectorAll('.fade-in-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animatedElements.forEach(el => observer.observe(el));
};

/* 5. Particle Canvas Overlay */
const initParticles = () => {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;

  const resize = () => {
    width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
    height = canvas.height = canvas.parentElement.offsetHeight || 600;
  };

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 40 + 10;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.08 + 0.03;
      this.isEmerald = Math.random() > 0.4;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
      if (this.isEmerald) {
        gradient.addColorStop(0, `rgba(16, 185, 129, ${this.opacity})`);
      } else {
        gradient.addColorStop(0, `rgba(14, 165, 233, ${this.opacity})`);
      }
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  particles = Array.from({ length: 25 }, () => new Particle());

  const animate = () => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  };

  animate();
};

/* 6. Pricing Toggle Switchers (Monthly vs Annual, Home vs Office) */
const initPlanSwitchers = () => {
  const billingBtns = document.querySelectorAll('.billing-toggle-btn');
  billingBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      billingBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      const period = e.target.getAttribute('data-period');
      const priceEls = document.querySelectorAll('.price-value');
      
      priceEls.forEach(price => {
        const monthly = price.getAttribute('data-monthly');
        const annual = price.getAttribute('data-annual');
        const periodLabel = price.nextElementSibling;
        
        if (period === 'annual') {
          price.textContent = annual;
          if (periodLabel && periodLabel.classList.contains('price-period')) {
            periodLabel.textContent = '/month (billed annually)';
          }
        } else {
          price.textContent = monthly;
          if (periodLabel && periodLabel.classList.contains('price-period')) {
            periodLabel.textContent = '/month (billed monthly)';
          }
        }
      });
    });
  });

  const propertyBtns = document.querySelectorAll('.property-toggle-btn');
  propertyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      propertyBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      const type = e.target.getAttribute('data-type');
      const homePlans = document.getElementById('residential-plans');
      const officePlans = document.getElementById('commercial-plans');
      
      if (homePlans && officePlans) {
        if (type === 'commercial') {
          homePlans.style.display = 'none';
          officePlans.style.display = 'grid';
        } else {
          homePlans.style.display = 'grid';
          officePlans.style.display = 'none';
        }
      }
    });
  });
};

/* 7. FAQ Accordion */
const initFAQ = () => {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (header) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
};

/* 8. Quick Inspection Form Handler */
const initInspectionForms = () => {
  const forms = document.querySelectorAll('.inspection-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your inspection request has been submitted. A certified PestGuard technician will contact you shortly.');
      form.reset();
    });
  });
};

/* 9. Password Visibility Toggles */
document.querySelectorAll('.password-toggle').forEach(btn => {
  btn.addEventListener('click', function() {
    const input = this.previousElementSibling;
    const icon = this.querySelector('i');
    if (input.type === 'password') {
      input.type = 'text';
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    } else {
      input.type = 'password';
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  });
});
