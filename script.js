/* =========================================================
   Elvirda Adristi — Interactive Portfolio Logic
   ========================================================= */

(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 0. Fast Cinematic Preloader */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('done'), reducedMotion ? 50 : 650);
  }

  /* 0b. Interactive Constellation Particle Canvas */
  const canvas = document.getElementById('bgCanvas');
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999 };
    const count = Math.min(55, Math.floor((w * h) / 26000));
    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: Math.random() * 1.9 + 0.8,
      isAccent: idx % 3 === 0
    }));

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    const drawParticles = () => {
      ctx.clearRect(0, 0, w, h);
      const isLight = root.dataset.theme === 'light';
      const lineBase = isLight ? '37, 99, 235' : '96, 165, 250';
      const neutralBase = isLight ? '13, 148, 136' : '45, 212, 191';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent
          ? `rgba(${lineBase}, ${isLight ? 0.42 : 0.52})`
          : `rgba(${neutralBase}, ${isLight ? 0.38 : 0.32})`;
        ctx.fill();

        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineBase}, ${(1 - mDist / 140) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(drawParticles);
    };
    drawParticles();
  }

  /* 0c. Smooth Cursor Aura & 3D Tilt Cards */
  const cursorAura = document.getElementById('cursorAura');
  if (cursorAura && !reducedMotion) {
    window.addEventListener('mousemove', (e) => {
      cursorAura.style.left = `${e.clientX}px`;
      cursorAura.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  if (!reducedMotion) {
    document.querySelectorAll('.tilt-card, .project-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* 0d. Interactive Mini Terminal */
  const terminalOutput = document.getElementById('terminalOutput');
  const termResponses = {
    whoami: [
      'Elvirda Adristi Putri Winandy — S1 Teknik Informatika UNESA (2025)',
      'Fokus: Web Development, Python for Data Analysis & AI Education.'
    ],
    skills: [
      'Web: HTML5, CSS3, JavaScript, TypeScript, Node.js, Bootstrap, PHP (PDO)',
      'Programming & Data: Python, Java, C++, OOP/PBO, MySQL, MariaDB, SQL, Octave, Git & Gemini AI'
    ],
    awards: [
      'Medali Emas PESONA 2026 Matematika (Predikat A+, Nasional)',
      'Peringkat 2 Mahasiswa Berprestasi PT (KOPMEN PRIMPOLRES 2026) + 6 Prestasi Voli & KSN'
    ],
    projects: [
      '6 Proyek GitHub: PawMatch, Basis Data Klinik Gigi, Flappy Bird (Python PBO),',
      'Website Pernikahan, Undangan Pernikahan Digital, dan ELVIRDA-CODE.'
    ],
    contact: [
      'Email: elvirdaa@gmail.com | GitHub: github.com/elvirdaa',
      'LinkedIn: Elvirda Adristi Putri Winandy — siap berkolaborasi!'
    ]
  };

  document.querySelectorAll('[data-term-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.termCmd;
      document.querySelectorAll('[data-term-cmd]').forEach((b) => b.classList.toggle('active', b === btn));
      if (!terminalOutput || !termResponses[cmd]) return;
      const lines = termResponses[cmd];
      terminalOutput.innerHTML =
        `<div class="t-line"><span class="t-prompt">$</span> <span class="t-cmd">${cmd}</span></div>` +
        lines.map((l, idx) => `<div class="t-res${idx ? ' muted' : ''}">${l}</div>`).join('');
    });
  });

  /* 0e. Confetti Micro-Celebration Helper */
  const burstConfetti = (x, y) => {
    if (reducedMotion) return;
    const colors = ['#6366f1', '#38bdf8', '#fbbf24', '#10b981', '#f43f5e'];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement('span');
      el.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.4;
      const dist = 40 + Math.random() * 65;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.background = colors[i % colors.length];
      el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--dy', `${Math.sin(angle) * dist - 20}px`);
      el.style.setProperty('--rot', `${Math.random() * 360}deg`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }
  };

  /* 0f. Interactive Flowing Wave Canvas + Magnetic Buttons */
  const waveCanvas = document.getElementById('waveCanvas');
  const studioHero = document.querySelector('.studio-hero');

  if (waveCanvas && studioHero && !reducedMotion) {
    const wCtx = waveCanvas.getContext('2d');
    let ww = 0;
    let wh = 0;
    let mouseYRatio = 0.5;

    const resizeWave = () => {
      ww = waveCanvas.width = studioHero.clientWidth;
      wh = waveCanvas.height = studioHero.clientHeight;
    };
    resizeWave();
    window.addEventListener('resize', resizeWave);

    studioHero.addEventListener('mousemove', (e) => {
      const rect = studioHero.getBoundingClientRect();
      mouseYRatio = (e.clientY - rect.top) / rect.height;
    }, { passive: true });

    const drawWaves = (t) => {
      wCtx.clearRect(0, 0, ww, wh);
      const isDark = root.dataset.theme === 'dark';
      const lines = [
        { amp: 34, freq: 0.0042, speed: 0.0009, yOff: 0.42, color: isDark ? 'rgba(129, 140, 248, 0.26)' : 'rgba(79, 70, 229, 0.16)' },
        { amp: 26, freq: 0.0056, speed: -0.0007, yOff: 0.56, color: isDark ? 'rgba(251, 191, 36, 0.22)' : 'rgba(217, 119, 6, 0.15)' },
        { amp: 42, freq: 0.0034, speed: 0.0006, yOff: 0.68, color: isDark ? 'rgba(45, 212, 191, 0.16)' : 'rgba(13, 148, 136, 0.12)' }
      ];

      lines.forEach((l, idx) => {
        wCtx.beginPath();
        const baseY = wh * (l.yOff + (mouseYRatio - 0.5) * 0.08 * (idx + 1));
        for (let x = 0; x <= ww; x += 18) {
          const y = baseY + Math.sin(x * l.freq + t * l.speed + idx) * l.amp + Math.cos(x * l.freq * 1.7 - t * l.speed) * (l.amp * 0.4);
          if (x === 0) wCtx.moveTo(x, y);
          else wCtx.lineTo(x, y);
        }
        wCtx.strokeStyle = l.color;
        wCtx.lineWidth = 1.6;
        wCtx.stroke();
      });

      requestAnimationFrame(drawWaves);
    };
    requestAnimationFrame(drawWaves);
  }

  if (!reducedMotion) {
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* 0g. Interactive 3D Stacked Card Deck */
  const cardDeck = document.getElementById('cardDeck');
  const deckCards = Array.from(document.querySelectorAll('.deck-card'));
  const deckNextBtn = document.getElementById('deckNextBtn');
  const deckStatus = document.getElementById('deckStatus');

  if (cardDeck && deckCards.length) {
    let order = deckCards.map((_, i) => i);
    let animating = false;

    const syncDeck = () => {
      order.forEach((cardIdx, pos) => {
        deckCards[cardIdx].dataset.pos = String(pos);
      });
      if (deckStatus) {
        deckStatus.textContent = `Kartu ${order[0] + 1} / ${deckCards.length} — Klik kartu untuk ganti`;
      }
    };

    const nextCard = () => {
      if (animating) return;
      animating = true;
      const topCard = deckCards[order[0]];
      topCard.classList.add('fly-out');
      setTimeout(() => {
        topCard.classList.remove('fly-out');
        order.push(order.shift());
        syncDeck();
        animating = false;
      }, 280);
    };

    syncDeck();
    cardDeck.addEventListener('click', nextCard);
    deckNextBtn?.addEventListener('click', nextCard);
  }

  /* 1. Theme (Light Default / Dark Toggle) Persistence */
  const themeToggle = document.getElementById('themeToggle');
  try {
    const savedTheme = localStorage.getItem('elvirda-theme-v6');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      root.dataset.theme = savedTheme;
    }
  } catch (_) {}

  themeToggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('elvirda-theme-v6', next); } catch (_) {}
  });

  /* 2. Accent Color Picker Persistence */
  const accentBtns = document.querySelectorAll('[data-accent-btn]');
  const setAccent = (accent) => {
    root.dataset.accent = accent;
    accentBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accentBtn === accent);
    });
    try { localStorage.setItem('elvirda-accent-v3', accent); } catch (_) {}
  };

  try {
    const savedAccent = localStorage.getItem('elvirda-accent-v3');
    if (savedAccent) setAccent(savedAccent);
  } catch (_) {}

  accentBtns.forEach((btn) => {
    btn.addEventListener('click', () => setAccent(btn.dataset.accentBtn));
  });

  /* 3. Mobile Navigation Drawer */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinksEl = document.getElementById('navLinks');

  mobileToggle?.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* 4. Typing / Rotating Role Effect */
  const typingEl = document.getElementById('typingRole');
  const roles = [
    'Mahasiswa Teknik Informatika UNESA',
    'Web Developer Enthusiast',
    'Data Analysis Learner',
    'Atlet Voli & Problem Solver'
  ];

  if (typingEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 55);
      } else {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 30);
      }
    };

    setTimeout(() => {
      deleting = true;
      tick();
    }, 2400);
  }

  /* 5. Scroll Progress Bar & Scroll-Spy Active Nav */
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    let activeId = 'beranda';
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 6. Mouse-Tracking Spotlight Effect on Cards */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* 7. Project Technology Filter */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      projectCards.forEach((card) => {
        const tags = (card.dataset.tags || '').split(' ');
        const match = filter === 'all' || tags.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* 7b. Certificate Category Filter */
  const certFilterBtns = document.querySelectorAll('[data-cert-filter]');
  const certGalleryCards = document.querySelectorAll('.cert-gallery-card');

  certFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.certFilter;
      certFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      certGalleryCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.certCat === cat;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* 8. Copy Email to Clipboard + Toast */
  const toast = document.getElementById('toast');
  let toastTimer;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      const email = btn.dataset.email || 'elvirdaa@gmail.com';
      burstConfetti(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email ${email} berhasil disalin!`);
      } catch (_) {
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        showToast(`Email ${email} berhasil disalin!`);
      }
    });
  });

  /* 9. Certificate Lightbox Modal with Prev/Next Navigation */
  const lightbox = document.getElementById('certLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const galleryItems = Array.from(document.querySelectorAll('.cert-gallery [data-cert-src]')).map((el) => ({
    src: el.dataset.certSrc,
    title: el.dataset.certTitle || 'Piagam Penghargaan'
  }));
  let currentCertIdx = 0;

  const renderLightboxItem = (idx) => {
    if (!galleryItems.length || !lightboxImg) return;
    currentCertIdx = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentCertIdx];
    lightboxImg.src = item.src;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCounter) lightboxCounter.textContent = `${currentCertIdx + 1} / ${galleryItems.length}`;
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-cert-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      const foundIdx = galleryItems.findIndex((i) => i.src === trigger.dataset.certSrc);
      if (foundIdx >= 0) {
        renderLightboxItem(foundIdx);
      } else {
        lightboxImg.src = trigger.dataset.certSrc;
        if (lightboxTitle && trigger.dataset.certTitle) lightboxTitle.textContent = trigger.dataset.certTitle;
      }
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxPrev?.addEventListener('click', () => renderLightboxItem(currentCertIdx - 1));
  lightboxNext?.addEventListener('click', () => renderLightboxItem(currentCertIdx + 1));

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightboxItem(currentCertIdx - 1);
    if (e.key === 'ArrowRight') renderLightboxItem(currentCertIdx + 1);
  });

  /* 10. Animated Count-Up Stats & Smooth Scroll Reveal */
  const animateCount = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    if (isNaN(target) || reducedMotion) return;
    const start = target > 100 ? target - 25 : 0;
    const duration = 900;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(start + (target - start) * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.querySelectorAll('.count-up').forEach(animateCount);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }
})();
