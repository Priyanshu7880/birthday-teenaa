/* ════════════════════════════════════════════
   BIRTHDAY WEBSITE — script.js  (Enhanced)
   Teena's Birthday Surprise — June 4, 2026
════════════════════════════════════════════ */

/* ─────────────────────────────────────────
   0. LOADING SCREEN
───────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loaderScreen');
  // Wait for fill animation (~1.8s) then fade out
  setTimeout(() => {
    loader.classList.add('fade-out');
    // Start scroll-reveal observer after loader gone
    setTimeout(initScrollReveal, 500);
  }, 2000);
});

/* ─────────────────────────────────────────
   1. BACKGROUND MUSIC
───────────────────────────────────────── */
const musicBtn   = document.getElementById('musicBtn');
const bgMusic    = document.getElementById('bgMusic');
let musicPlaying = false;

// Initial icon: 🎵 = music is off, click to play
musicBtn.textContent = '🎵';

musicBtn.addEventListener('click', () => {
  if (musicPlaying) {
    // Music is ON → pause it, show 🎵 (click to play again)
    bgMusic.pause();
    musicBtn.textContent = '🎵';
    musicPlaying = false;
  } else {
    // Music is OFF → play it, show 🔇 (click to mute)
    bgMusic.play().catch(() => {});
    musicBtn.textContent = '🔇';
    musicPlaying = true;
  }
});

/* ─────────────────────────────────────────
   2. CONFETTI (hero section)
───────────────────────────────────────── */
(function spawnConfetti() {
  const wrap   = document.getElementById('confettiWrap');
  const colors = ['#f472b6','#c084fc','#a855f7','#f9a8d4','#818cf8','#fde68a','#6ee7b7'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${6 + Math.random() * 8}px;
      height: ${10 + Math.random() * 10}px;
      border-radius: ${Math.random() > .5 ? '50%' : '2px'};
      animation-duration: ${3 + Math.random() * 5}s;
      animation-delay: ${Math.random() * 5}s;
    `;
    wrap.appendChild(p);
  }
})();

/* ─────────────────────────────────────────
   3. FLOATING HEARTS
───────────────────────────────────────── */
(function spawnHearts() {
  const container = document.getElementById('heartsContainer');
  // Heart symbols with soft colours via CSS filter
  const heartSymbols = ['♥', '❤', '💕', '💗', '💖', '💓'];

  function createHeart() {
    const h = document.createElement('span');
    h.className = 'heart-particle';
    const size    = 10 + Math.random() * 22;      // px font-size
    const opacity = 0.18 + Math.random() * 0.45;
    const dur     = 10 + Math.random() * 14;      // seconds
    const delay   = Math.random() * 8;
    const left    = Math.random() * 100;
    const symbol  = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    // Colour range: pinks, reds, white, lavender
    const hues    = ['#f9a8d4','#f472b6','#fb7185','#fecdd3','#e879f9','#fff'];
    const color   = hues[Math.floor(Math.random() * hues.length)];

    h.textContent = symbol;
    h.style.cssText = `
      left: ${left}%;
      font-size: ${size}px;
      color: ${color};
      opacity: ${opacity};
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
      text-shadow: 0 0 ${4 + Math.random() * 6}px ${color};
      filter: blur(${Math.random() > .6 ? '0.8px' : '0px'});
    `;
    container.appendChild(h);

    // Recycle after animation ends
    const total = (dur + delay) * 1000 + 500;
    setTimeout(() => h.remove(), total);
  }

  // Initial batch
  for (let i = 0; i < 18; i++) createHeart();
  // Continuous spawn
  setInterval(createHeart, 1200);
})();

/* ─────────────────────────────────────────
   4. FLOATING BALLOONS
───────────────────────────────────────── */
(function spawnBalloons() {
  const container = document.getElementById('balloonsContainer');
  const colors    = [
    '#f472b6','#c084fc','#a855f7','#f9a8d4',
    '#818cf8','#fb7185','#e879f9','#6366f1'
  ];

  function createBalloon() {
    const b     = document.createElement('div');
    b.className = 'balloon';
    const color = colors[Math.floor(Math.random() * colors.length)];
    b.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${color};
      width: ${45 + Math.random() * 25}px;
      height: ${58 + Math.random() * 30}px;
      animation-duration: ${8 + Math.random() * 10}s;
      animation-delay: ${Math.random() * 6}s;
    `;
    container.appendChild(b);
    const dur = parseFloat(b.style.animationDuration) * 1000
              + parseFloat(b.style.animationDelay)    * 1000 + 500;
    setTimeout(() => b.remove(), dur);
  }

  for (let i = 0; i < 14; i++) createBalloon();
  setInterval(createBalloon, 1800);
})();

/* ─────────────────────────────────────────
   5. COUNTDOWN TIMER
───────────────────────────────────────── */
(function initCountdown() {
  const BIRTH_MONTH = 5; // June (0-indexed)
  const BIRTH_DAY   = 4;
  const BIRTH_YEAR  = 2026;

  function getTargetBirthday() {
    const specific = new Date(BIRTH_YEAR, BIRTH_MONTH, BIRTH_DAY, 0, 0, 0, 0);
    const now      = new Date();
    if (specific > now) return specific;
    return new Date(now.getFullYear() + 1, BIRTH_MONTH, BIRTH_DAY, 0, 0, 0, 0);
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const now  = new Date();
    const next = getTargetBirthday();
    const diff = next - now;
    const msgEl = document.getElementById('countdownMsg');

    if (now.getMonth() === BIRTH_MONTH && now.getDate() === BIRTH_DAY) {
      msgEl.textContent = "🎉 Today is Teena's Birthday! 🎉";
      ['days','hours','minutes','seconds'].forEach(id => {
        document.getElementById(id).textContent = '00';
      });
      return;
    }

    const isThisYear = (next.getFullYear() === BIRTH_YEAR);
    msgEl.textContent = isThisYear
      ? "🎀 Teena's Birthday is on June 4, 2026 🎀"
      : 'Next Birthday In:';

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000)  / 60000);
    const s = Math.floor((diff % 60000)    / 1000);

    document.getElementById('days').textContent    = pad(d);
    document.getElementById('hours').textContent   = pad(h);
    document.getElementById('minutes').textContent = pad(m);
    document.getElementById('seconds').textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();

/* ─────────────────────────────────────────
   6. BIRTHDAY CAKE — BLOW OUT CANDLES
───────────────────────────────────────── */
(function initCake() {
  const blowBtn = document.getElementById('blowBtn');
  const wishMsg = document.getElementById('wishMsg');
  const flames  = document.querySelectorAll('.flame');
  let blown     = false;

  blowBtn.addEventListener('click', () => {
    if (blown) {
      flames.forEach(f => f.classList.remove('off'));
      blowBtn.textContent = '🌬️ Blow Out the Candles!';
      wishMsg.textContent = '';
      blown = false;
    } else {
      flames.forEach((f, i) => {
        setTimeout(() => f.classList.add('off'), i * 180);
      });
      setTimeout(() => {
        wishMsg.textContent = '🌟 Make a wish, Teena! Your dream is coming true! 🌟';
        blowBtn.textContent = '🕯️ Relight Candles';
        triggerCelebration();
      }, flames.length * 180 + 200);
      blown = true;
    }
  });
})();

/* ─────────────────────────────────────────
   7. PREMIUM PHOTO CAROUSEL
───────────────────────────────────────── */
(function initCarousel() {
  const track   = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dots    = document.querySelectorAll('.carousel-dot');
  const cards   = document.querySelectorAll('.carousel-card');
  const total   = cards.length;

  let current      = 0;
  let autoTimer    = null;
  let touchStartX  = 0;
  let touchEndX    = 0;
  let isDragging   = false;
  let dragStartX   = 0;

  // Build a cloned infinite set: [last, ...originals, first]
  // Instead, simpler approach: use transform offset per card width
  function getCardWidth() {
    if (!cards[0]) return 0;
    const style = getComputedStyle(track);
    const gap   = parseInt(style.gap) || 20;
    return cards[0].offsetWidth + gap;
  }

  function goTo(index, animate = true) {
    // Clamp
    current = ((index % total) + total) % total;
    const offset = current * getCardWidth();

    track.style.transition = animate
      ? 'transform .55s cubic-bezier(.25,.46,.45,.94)'
      : 'none';
    track.style.transform  = `translateX(-${offset}px)`;

    // Update active state
    cards.forEach((c, i) => {
      c.classList.toggle('is-active', i === current);
    });
    // Update dots
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 3800);
  }

  function resetAuto() {
    startAuto();
  }

  // Arrows
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });

  // Dots
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.index));
      resetAuto();
    });
  });

  // Touch swipe
  const wrap = document.querySelector('.carousel-track-wrap');
  wrap.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  wrap.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetAuto();
    }
  }, { passive: true });

  // Mouse drag
  wrap.addEventListener('mousedown', e => {
    isDragging = true;
    dragStartX = e.clientX;
    track.style.transition = 'none';
  });
  window.addEventListener('mouseup', e => {
    if (!isDragging) return;
    isDragging = false;
    const diff = dragStartX - e.clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
    } else {
      goTo(current); // snap back
    }
    resetAuto();
  });

  // Init
  goTo(0, false);
  startAuto();

  // Pause on hover
  wrap.addEventListener('mouseenter', () => clearInterval(autoTimer));
  wrap.addEventListener('mouseleave', () => startAuto());
})();

/* ─────────────────────────────────────────
   8. FIREWORKS
───────────────────────────────────────── */
const canvas = document.getElementById('fireworksCanvas');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];

function randomColor() {
  const cols = [
    '#f472b6','#c084fc','#a855f7','#f9a8d4',
    '#818cf8','#fde68a','#fb7185','#6ee7b7','#fff'
  ];
  return cols[Math.floor(Math.random() * cols.length)];
}

class Particle {
  constructor(x, y) {
    this.x = x; this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 6;
    this.vx      = Math.cos(angle) * speed;
    this.vy      = Math.sin(angle) * speed;
    this.alpha   = 1;
    this.decay   = .012 + Math.random() * .016;
    this.radius  = 2 + Math.random() * 3;
    this.color   = randomColor();
    this.gravity = .08;
    this.trail   = [];
  }
  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 6) this.trail.shift();
    this.vx  *= .98;
    this.vy   = this.vy * .98 + this.gravity;
    this.x   += this.vx;
    this.y   += this.vy;
    this.alpha -= this.decay;
  }
  draw() {
    ctx.save();
    for (let i = 0; i < this.trail.length; i++) {
      const t = this.trail[i];
      ctx.globalAlpha = (i / this.trail.length) * this.alpha * .4;
      ctx.beginPath();
      ctx.arc(t.x, t.y, this.radius * .6, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
    ctx.globalAlpha   = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle     = this.color;
    ctx.shadowBlur    = 8;
    ctx.shadowColor   = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function launchFirework(x, y) {
  const count = 80 + Math.floor(Math.random() * 60);
  for (let i = 0; i < count; i++) particles.push(new Particle(x, y));
}

function fireworkLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].draw();
    if (particles[i].alpha <= 0) particles.splice(i, 1);
  }
  requestAnimationFrame(fireworkLoop);
}
fireworkLoop();

// Auto fireworks
setInterval(() => {
  launchFirework(
    canvas.width  * (.2 + Math.random() * .6),
    canvas.height * (.1 + Math.random() * .5)
  );
}, 2200);

// Click to launch
document.addEventListener('click', e => {
  if (e.target.closest('button, a, .carousel-card, .lightbox, .music-btn, .surprise-overlay')) return;
  launchFirework(e.clientX, e.clientY);
});

/* ─────────────────────────────────────────
   9. CELEBRATION BURST (candles blown)
───────────────────────────────────────── */
function triggerCelebration() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      launchFirework(
        canvas.width  * (.15 + Math.random() * .7),
        canvas.height * (.1  + Math.random() * .5)
      );
    }, i * 250);
  }
}

/* ─────────────────────────────────────────
   10. SCROLL REVEAL (blur-to-clear)
───────────────────────────────────────── */
function initScrollReveal() {
  const sections = document.querySelectorAll('.reveal-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  sections.forEach(sec => observer.observe(sec));
}

/* ─────────────────────────────────────────
   11. LETTER TYPING ANIMATION
───────────────────────────────────────── */
(function initLetter() {
  const letterText = `I don't know if this small surprise can fully express how special you are, but I wanted to create something meaningful just for you.\n\nThank you for the smiles, memories, and moments that make life brighter.\n\nI genuinely hope this birthday brings happiness, peace, success, and everything your heart wishes for.\n\nStay amazing always ✨\nHappy Birthday.`;

  const bodyEl   = document.getElementById('letterBody');
  const sigText  = document.getElementById('sigText');
  const section  = document.getElementById('letter');

  let started = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        observer.unobserve(entry.target);
        startTyping();
      }
    });
  }, { threshold: 0.25 });

  observer.observe(section);

  function startTyping() {
    let i = 0;
    bodyEl.textContent = '';

    // Spawn letter sparkles
    spawnLetterSparkles();

    const typeInterval = setInterval(() => {
      if (i < letterText.length) {
        bodyEl.textContent += letterText[i];
        i++;
        // Auto-scroll inside section if needed
        bodyEl.scrollTop = bodyEl.scrollHeight;
      } else {
        clearInterval(typeInterval);
        bodyEl.classList.add('typing-done');
        // Reveal signature
        sigText.textContent = 'With love always 💜';
        sigText.classList.add('revealed');
        document.querySelector('.sig-line').classList.add('revealed');
      }
    }, 28); // ms per character
  }
})();

/* ─────────────────────────────────────────
   12. LETTER SPARKLES
───────────────────────────────────────── */
function spawnLetterSparkles() {
  const wrap = document.getElementById('letterSparkles');
  if (!wrap) return;
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('div');
    s.className = 'letter-sparkle';
    s.style.cssText = `
      left: ${Math.random() * 100}%;
      top:  ${Math.random() * 100}%;
      width:  ${4 + Math.random() * 5}px;
      height: ${4 + Math.random() * 5}px;
      animation-duration: ${2 + Math.random() * 3}s;
      animation-delay:    ${Math.random() * 2}s;
    `;
    wrap.appendChild(s);
    setTimeout(() => s.remove(), 6000);
  }
  // Keep spawning while letter visible
  setInterval(() => {
    if (!wrap.isConnected) return;
    for (let i = 0; i < 3; i++) {
      const s = document.createElement('div');
      s.className = 'letter-sparkle';
      s.style.cssText = `
        left: ${Math.random() * 100}%;
        top:  ${Math.random() * 100}%;
        width:  ${4 + Math.random() * 6}px;
        height: ${4 + Math.random() * 6}px;
        animation-duration: ${2 + Math.random() * 3}s;
        animation-delay: 0s;
      `;
      wrap.appendChild(s);
      setTimeout(() => s.remove(), 5500);
    }
  }, 1200);
}

/* ─────────────────────────────────────────
   13. MIDNIGHT SURPRISE POPUP (June 4)
───────────────────────────────────────── */
(function initMidnightSurprise() {
  const overlay     = document.getElementById('surpriseOverlay');
  const surpriseBtn = document.getElementById('surpriseBtn');
  const BDAY_MONTH  = 5; // June
  const BDAY_DAY    = 4;

  function checkBirthday() {
    const now = new Date();
    if (now.getMonth() === BDAY_MONTH && now.getDate() === BDAY_DAY) {
      showSurprise();
    }
  }

  function showSurprise() {
    overlay.classList.remove('hidden');
    overlay.classList.add('visible');
    spawnSurpriseConfetti();
    // Burst fireworks
    setTimeout(() => {
      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          launchFirework(
            canvas.width  * (.15 + Math.random() * .7),
            canvas.height * (.1  + Math.random() * .6)
          );
        }, i * 300);
      }
    }, 600);
  }

  function hideSurprise() {
    overlay.classList.remove('visible');
    setTimeout(() => overlay.classList.add('hidden'), 600);
    // Trigger extra fireworks
    triggerCelebration();
    triggerCelebration();
  }

  surpriseBtn.addEventListener('click', hideSurprise);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) hideSurprise();
  });

  // Check now, then every 30s
  checkBirthday();
  setInterval(checkBirthday, 30000);
})();

/* ─────────────────────────────────────────
   14. SURPRISE POPUP CONFETTI
───────────────────────────────────────── */
function spawnSurpriseConfetti() {
  const wrap   = document.getElementById('surpriseConfetti');
  const colors = ['#f472b6','#c084fc','#fde68a','#fff','#6ee7b7','#f9a8d4'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${5 + Math.random() * 7}px;
      height: ${8 + Math.random() * 10}px;
      border-radius: ${Math.random() > .5 ? '50%' : '2px'};
      animation-duration: ${2 + Math.random() * 4}s;
      animation-delay: ${Math.random() * 2}s;
    `;
    wrap.appendChild(p);
  }
}
