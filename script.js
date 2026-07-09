document.addEventListener('DOMContentLoaded', () => {

  // ===== THEME TOGGLE =====
  const themeToggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');
  if (stored) {
    document.documentElement.setAttribute('data-theme', stored);
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // ===== MOBILE MENU =====
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      mobileNav.classList.remove('open');
    });
  });

  // ===== SCROLL REVEAL =====
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // ===== SCROLL TO TOP =====
  document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== ACTIVE NAV LINK HIGHLIGHT =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.style.background = link.getAttribute('href') === `#${current}`
        ? 'var(--accent-light)'
        : 'transparent';
    });
  });

  // ===== CURSOR FOLLOWER (desktop only) =====
  if (window.matchMedia('(pointer: fine)').matches) {
    const follower = document.querySelector('.cursor-follower');
    let mouseX = 0, mouseY = 0;
    let posX = 0, posY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      follower.style.opacity = '1';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
    });

    document.addEventListener('mouseleave', () => {
      follower.style.opacity = '0';
      follower.style.transform = 'translate(-50%,-50%) scale(0)';
    });

    const hoverTargets = document.querySelectorAll('a, button, .skill-tag, .job');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        follower.style.width = '50px';
        follower.style.height = '50px';
        follower.style.borderColor = 'var(--accent)';
        follower.style.background = 'rgba(79,70,229,.08)';
      });
      el.addEventListener('mouseleave', () => {
        follower.style.width = '30px';
        follower.style.height = '30px';
        follower.style.background = 'transparent';
      });
    });

    function animate() {
      posX += (mouseX - posX) * .12;
      posY += (mouseY - posY) * .12;
      follower.style.left = posX + 'px';
      follower.style.top = posY + 'px';
      requestAnimationFrame(animate);
    }
    animate();
  }
});
