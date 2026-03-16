
/* ═══ MOBILE MENU ═══ */
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('open'));
});

/* ═══ HEADER SCROLL ═══ */
const header = document.getElementById('header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 100) {
    header.style.background = 'rgba(44, 36, 32, 0.95)';
  } else {
    header.style.background = 'rgba(44, 36, 32, 0.85)';
  }
  lastScroll = y;
}, { passive: true });

/* ═══ SCROLL REVEAL ═══ */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => revealObserver.observe(el));

/* ═══ HERO CANVAS STEAM ═══ */
(function() {
  var canvas = document.getElementById('heroSteamCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var W, H;
  var isMobile = window.innerWidth < 600;
  var PARTICLE_COUNT = isMobile ? 35 : 70;
  var particles = [];

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: H + Math.random() * 60,
      r: 1.5 + Math.random() * 3.5,
      speed: 0.3 + Math.random() * 0.7,
      drift: (Math.random() - 0.5) * 0.3,
      opacity: 0,
      maxOpacity: 0.04 + Math.random() * 0.10,
      phase: Math.random() * Math.PI * 2,
      life: 0,
      maxLife: 400 + Math.random() * 400
    };
  }

  function init() {
    resize();
    for (var i = 0; i < PARTICLE_COUNT; i++) {
      var p = createParticle();
      p.life = Math.random() * p.maxLife;
      p.y = H - (p.life / p.maxLife) * H * 1.2;
      particles.push(p);
    }
  }

  var animId = null;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.life++;
      if (p.life > p.maxLife) {
        particles[i] = createParticle();
        continue;
      }
      var progress = p.life / p.maxLife;
      if (progress < 0.15) {
        p.opacity = (progress / 0.15) * p.maxOpacity;
      } else if (progress > 0.7) {
        p.opacity = ((1 - progress) / 0.3) * p.maxOpacity;
      }
      p.y -= p.speed;
      p.x += p.drift + Math.sin(p.phase + p.life * 0.008) * 0.2;
      var currentR = p.r * (1 + progress * 1.8);

      ctx.beginPath();
      var grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, currentR);
      grad.addColorStop(0, 'rgba(212, 179, 115, ' + p.opacity + ')');
      grad.addColorStop(0.5, 'rgba(250, 246, 240, ' + (p.opacity * 0.4) + ')');
      grad.addColorStop(1, 'rgba(250, 246, 240, 0)');
      ctx.fillStyle = grad;
      ctx.arc(p.x, p.y, currentR, 0, Math.PI * 2);
      ctx.fill();
    }
    animId = requestAnimationFrame(draw);
  }

  var heroEl = document.getElementById('hero');
  var heroObserver = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting) {
      if (!animId) draw();
    } else {
      if (animId) { cancelAnimationFrame(animId); animId = null; }
    }
  }, { threshold: 0.05 });

  init();
  heroObserver.observe(heroEl);

  var resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 200);
  });
})();

/* ═══ SCROLL SIDE STEAM ═══ */
(function() {
  var leftEl = document.getElementById('scrollSteamLeft');
  var rightEl = document.getElementById('scrollSteamRight');
  if (!leftEl || !rightEl) return;

  var isMobile = window.innerWidth < 600;
  var SIDE_COUNT = isMobile ? 14 : 22;

  function populateSide(container, side) {
    for (var i = 0; i < SIDE_COUNT; i++) {
      var p = document.createElement('div');
      p.className = 'scroll-steam-particle';
      var size = 40 + Math.random() * 80;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      // For left side: particles spawn from left edge inward
      // For right side: particles spawn from right edge inward
      if (side === 'left') {
        p.style.left = (-10 + Math.random() * 100) + '%';
      } else {
        p.style.right = (-10 + Math.random() * 100) + '%';
        p.style.left = 'auto';
      }
      p.style.animationDuration = (3 + Math.random() * 4) + 's';
      p.style.animationDelay = (Math.random() * 2) + 's';
      container.appendChild(p);
    }
  }
  populateSide(leftEl, 'left');
  populateSide(rightEl, 'right');

  var scrolling = false;
  var scrollTimeout;
  window.addEventListener('scroll', function() {
    if (!scrolling && window.scrollY > 5) {
      scrolling = true;
      leftEl.classList.add('active');
      rightEl.classList.add('active');
    }
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(function() {
      scrolling = false;
      leftEl.classList.remove('active');
      rightEl.classList.remove('active');
    }, 800);
  }, { passive: true });
})();

/* ═══ SCROLL HINT CLICK + FADE ═══ */
(function() {
  var hint = document.getElementById('scrollHint');
  if (hint) {
    hint.addEventListener('click', function() {
      var about = document.getElementById('about');
      if (about) {
        var y = about.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  }
  window.addEventListener('scroll', function() {
    if (hint) {
      var opacity = Math.max(0, 1 - window.scrollY / 300);
      hint.style.opacity = opacity;
    }
  }, { passive: true });
})();

/* ═══ SMOOTH SCROLL ═══ */
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    e.preventDefault();
    var target = document.querySelector(a.getAttribute('href'));
    if (target) {
      var offset = 70;
      var y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    nav.classList.remove('open');
  });
});

/* ═══ BOOKING FORM ═══ */
(function() {
  var form = document.getElementById('bookingForm');
  var phone = document.getElementById('bookingPhone');
  var dateInput = document.getElementById('bookingDate');
  var success = document.getElementById('bookingSuccess');
  var submitBtn = document.getElementById('bookingSubmit');

  if (dateInput) {
    var today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    dateInput.value = today;
  }

  if (phone) {
    phone.addEventListener('input', function() {
      var val = phone.value.replace(/\D/g, '');
      if (val.startsWith('7')) val = val.substring(1);
      if (val.startsWith('8')) val = val.substring(1);
      var formatted = '+7';
      if (val.length > 0) formatted += ' (' + val.substring(0, 3);
      if (val.length >= 3) formatted += ') ' + val.substring(3, 6);
      if (val.length >= 6) formatted += '-' + val.substring(6, 8);
      if (val.length >= 8) formatted += '-' + val.substring(8, 10);
      phone.value = formatted;
    });
    phone.addEventListener('keydown', function(e) {
      if (e.key === 'Backspace' && phone.value.length <= 3) {
        e.preventDefault();
        phone.value = '+7';
      }
    });
    phone.addEventListener('focus', function() {
      if (!phone.value) phone.value = '+7';
    });
  }

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      form.querySelectorAll('.error').forEach(function(el) { el.classList.remove('error'); });
      var name = document.getElementById('bookingName');
      var phoneVal = phone.value.replace(/\D/g, '');
      var valid = true;
      if (!name.value.trim()) { name.classList.add('error'); valid = false; }
      if (phoneVal.length < 11) { phone.classList.add('error'); valid = false; }
      if (!dateInput.value) { dateInput.classList.add('error'); valid = false; }
      if (!valid) return;
      submitBtn.classList.add('sending');
      submitBtn.textContent = 'Отправляем…';
      setTimeout(function() {
        submitBtn.style.display = 'none';
        success.classList.add('show');
        var msg = encodeURIComponent(
          'Заявка на бронирование:\n' +
          'Имя: ' + name.value + '\n' +
          'Телефон: ' + phone.value + '\n' +
          'Дата: ' + dateInput.value + '\n' +
          'Гостей: ' + document.getElementById('bookingGuests').value + '\n' +
          'Тариф: ' + document.getElementById('bookingTariff').value + '\n' +
          'Секция: ' + document.getElementById('bookingSection').value + '\n' +
          'Пожелания: ' + (document.getElementById('bookingNotes').value || '—')
        );
        console.log('Booking data ready. WhatsApp link: https://wa.me/7?text=' + msg);
      }, 800);
    });
  }
})();

/* ═══ MOBILE SWIPE CAROUSELS ═══ */
(function() {
  var wraps = document.querySelectorAll('.carousel-wrap');
  wraps.forEach(function(wrap) {
    var scrollEl = wrap.querySelector('.zones-grid, .steps, .pricing-grid');
    if (!scrollEl) return;
    var dotsEl = wrap.querySelector('.carousel-dots');
    if (!dotsEl) return;
    var items = Array.from(scrollEl.children);
    if (items.length < 2) return;
    items.forEach(function(_, i) {
      var dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Слайд ' + (i + 1));
      dot.addEventListener('click', function() {
        items[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
      dotsEl.appendChild(dot);
    });
    var dots = dotsEl.querySelectorAll('.carousel-dot');
    var ticking = false;
    scrollEl.addEventListener('scroll', function() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function() {
        var center = scrollEl.scrollLeft + scrollEl.offsetWidth / 2;
        var closest = 0;
        var minDist = Infinity;
        items.forEach(function(item, i) {
          var mid = item.offsetLeft + item.offsetWidth / 2;
          var dist = Math.abs(mid - center);
          if (dist < minDist) { minDist = dist; closest = i; }
        });
        dots.forEach(function(d, i) {
          d.classList.toggle('active', i === closest);
        });
        ticking = false;
      });
    }, { passive: true });
  });
})();
