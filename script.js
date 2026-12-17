window.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const hasGSAP = typeof window.gsap !== 'undefined';
  if (hasGSAP && typeof window.ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ----------------------------------------------------------
     1. MUSIC PLAYER WITH SMOOTH FADE-IN
     ---------------------------------------------------------- */
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  let isPlaying = false;
  let userPausedManually = false;
  let bookOpened = false;
  let fadeRaf = null;

  function stopAudio() {
    cancelAnimationFrame(fadeRaf);
    if (audio) {
      audio.pause();
    }
    isPlaying = false;
    musicBtn.classList.remove('playing');
  }

  function fadeAudioIn(targetVol = 0.45, durationMs = 2000) {
    if (!audio || document.hidden) return;
    cancelAnimationFrame(fadeRaf);
    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        if (document.hidden) {
          stopAudio();
          return;
        }
        isPlaying = true;
        musicBtn.classList.add('playing');
        const start = performance.now();
        function step(now) {
          if (document.hidden) {
            stopAudio();
            return;
          }
          const progress = Math.min((now - start) / durationMs, 1);
          audio.volume = progress * targetVol;
          if (progress < 1) fadeRaf = requestAnimationFrame(step);
        }
        fadeRaf = requestAnimationFrame(step);
      }).catch(() => {
        isPlaying = false;
        musicBtn.classList.remove('playing');
      });
    }
  }

  musicBtn.addEventListener('click', () => {
    if (!audio) return;
    if (isPlaying) {
      userPausedManually = true;
      stopAudio();
    } else {
      userPausedManually = false;
      fadeAudioIn(0.45, 900);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAudio();
    } else if (bookOpened && !userPausedManually && !isPlaying) {
      fadeAudioIn(0.45, 900);
    }
  });

  window.addEventListener('pagehide', stopAudio);
  window.addEventListener('beforeunload', stopAudio);

  /* ----------------------------------------------------------
     2. GPU-ACCELERATED FALLING PETALS & CELEBRATION CONFETTI
     ---------------------------------------------------------- */
  const petalsCanvas = document.getElementById('petals-canvas');
  const pCtx = petalsCanvas.getContext('2d');
  let petals = [];
  let petalRaf = null;

  function resizePetalsCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    petalsCanvas.width = window.innerWidth * dpr;
    petalsCanvas.height = window.innerHeight * dpr;
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizePetalsCanvas();
  window.addEventListener('resize', resizePetalsCanvas);

  const PETAL_COLORS = ['#9E2A3B', '#D94F6D', '#F59E0B', '#FBBF24', '#F8E8EC', '#D4AF37'];

  function spawnPetals(count, burst = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
      petals.push({
        x: burst ? w * 0.5 + (Math.random() - 0.5) * w * 0.55 : Math.random() * w,
        y: burst ? h * 0.35 + (Math.random() - 0.5) * 80 : -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * (burst ? 5.5 : 1.4),
        vy: burst ? (Math.random() * -4.5 + 1.5) : (1.5 + Math.random() * 2.2),
        size: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        alpha: 0.9,
        gravity: burst ? 0.08 : 0.015
      });
    }
    if (!petalRaf) animatePetals();
  }

  function animatePetals() {
    pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const h = window.innerHeight;
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.vy += p.gravity;
      p.x += p.vx + Math.sin(p.y * 0.02) * 0.45;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > h - 80) p.alpha -= 0.025;
      if (p.y > h + 30 || p.alpha <= 0) {
        petals.splice(i, 1);
        continue;
      }
      pCtx.save();
      pCtx.globalAlpha = Math.max(0, p.alpha);
      pCtx.translate(p.x, p.y);
      pCtx.rotate(p.rot);
      pCtx.fillStyle = p.color;
      pCtx.beginPath();
      pCtx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.restore();
    }
    if (petals.length > 0) {
      petalRaf = requestAnimationFrame(animatePetals);
    } else {
      petalRaf = null;
      pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ----------------------------------------------------------
     3. PAGE 1: 3D BOOK OPENING (GSAP-ENHANCED)
     ---------------------------------------------------------- */
  const pageBook = document.getElementById('page-book');
  const bookStage = document.getElementById('book-stage');
  const bookWrapper = document.getElementById('book-wrapper');
  const bookCover = document.getElementById('book-cover');
  const floatingNav = document.getElementById('floating-nav');

  // Gentle idle float on closed book
  let idleTween = null;
  if (hasGSAP) {
    idleTween = gsap.to(bookWrapper, {
      y: -7,
      rotateX: 2,
      duration: 2.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });
  }

  function revealInvitationCard() {
    if (hasGSAP) {
      gsap.fromTo('.invite-stagger',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: 'power3.out', clearProps: 'transform' }
      );
    }
  }

  function openBook() {
    if (bookOpened) return;
    bookOpened = true;
    if (idleTween) idleTween.kill();

    spawnPetals(52, false);
    fadeAudioIn(0.45, 2200);
    musicBtn.classList.add('visible');
    if (floatingNav) floatingNav.classList.add('visible');

    if (hasGSAP) {
      const tl = gsap.timeline({
        onComplete: () => {
          pageBook.classList.add('dismissed');
          document.body.classList.remove('book-locked');
          if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
          revealInvitationCard();
        }
      });
      tl.to(bookWrapper, { y: 0, rotateX: 0, duration: 0.25, ease: 'power2.out' })
        .to(bookCover, { rotateY: -158, duration: 1.15, ease: 'power3.inOut' }, 0.05)
        .to(pageBook, { opacity: 0, scale: 1.05, duration: 0.75, ease: 'power2.inOut' }, 0.95);
    } else {
      bookCover.style.transition = 'transform 1.15s ease';
      bookCover.style.transform = 'rotateY(-158deg)';
      setTimeout(() => {
        pageBook.classList.add('dismissed');
        document.body.classList.remove('book-locked');
      }, 1200);
    }
  }

  bookStage.addEventListener('click', openBook);
  bookStage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openBook();
    }
  });

  // Active Floating Nav Link Highlighting on Scroll
  if (floatingNav && 'IntersectionObserver' in window) {
    const navLinks = Array.from(floatingNav.querySelectorAll('.nav-link'));
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('data-section') === id);
          });
        }
      });
    }, { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 });

    ['page-invitation', 'page-scroll', 'page-functions', 'page-gallery', 'page-venue'].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObserver.observe(sec);
    });
  }

  /* ----------------------------------------------------------
     4. GSAP SCROLLTRIGGER REVEALS (PAGES 3 - 8)
     ---------------------------------------------------------- */
  if (hasGSAP && typeof ScrollTrigger !== 'undefined') {
    gsap.utils.toArray('.gsap-reveal').forEach((el) => {
      gsap.fromTo(el,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true
          }
        }
      );
    });
  }

  /* ----------------------------------------------------------
     5. PAGE 3: INTERACTIVE SAVE THE DATE SCROLL + COUNTDOWN + ICS
     ---------------------------------------------------------- */
  const royalScroll = document.getElementById('royal-scroll');
  const scrollParchment = document.getElementById('scroll-parchment');
  const scrollRevealed = document.getElementById('scroll-revealed');
  const tasselTrigger = document.getElementById('tassel-trigger');
  let scrollUnrolled = false;
  let dragStartY = null;

  function unrollScroll() {
    if (scrollUnrolled) return;
    scrollUnrolled = true;
    royalScroll.classList.add('unrolled');
    spawnPetals(46, true);

    if (hasGSAP) {
      const tl = gsap.timeline();
      tl.to(scrollParchment, {
        maxHeight: 920,
        paddingTop: 32,
        paddingBottom: 32,
        duration: 1.05,
        ease: 'power3.out'
      })
      .to(scrollRevealed, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out'
      }, 0.35);
    } else {
      scrollParchment.style.maxHeight = '920px';
      scrollParchment.style.padding = '32px 20px';
      scrollRevealed.style.opacity = '1';
      scrollRevealed.style.transform = 'translateY(0)';
    }
  }

  tasselTrigger.addEventListener('click', unrollScroll);
  tasselTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      unrollScroll();
    }
  });

  tasselTrigger.addEventListener('pointerdown', (e) => { dragStartY = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (dragStartY === null || scrollUnrolled) return;
    if (e.clientY - dragStartY > 18) {
      unrollScroll();
      dragStartY = null;
    }
  });
  window.addEventListener('pointerup', () => { dragStartY = null; });

  // Countdown to Jan 27, 2027 12:34:00 IST (+05:30)
  const targetTime = new Date('2027-01-27T12:34:00+05:30').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const ringDays = document.getElementById('cd-ring-days');
  const ringHours = document.getElementById('cd-ring-hours');
  const ringMins = document.getElementById('cd-ring-mins');
  const ringSecs = document.getElementById('cd-ring-secs');
  const RING_CIRC = 2 * Math.PI * 42; // 263.8937

  function setRingProgress(el, value, max) {
    if (!el) return;
    const ratio = Math.min(1, Math.max(0, value / max));
    el.style.strokeDashoffset = (RING_CIRC * (1 - ratio)).toFixed(2);
  }

  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    cdDays.textContent = String(d).padStart(2, '0');
    cdHours.textContent = String(h).padStart(2, '0');
    cdMins.textContent = String(m).padStart(2, '0');
    cdSecs.textContent = String(s).padStart(2, '0');

    setRingProgress(ringDays, d, 365);
    setRingProgress(ringHours, h, 24);
    setRingProgress(ringMins, m, 60);
    setRingProgress(ringSecs, s, 60);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  document.getElementById('btn-download-ics').addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Shubham and Mrunal Wedding//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:shubham-mrunal-20270127@wedding',
      'DTSTAMP:20261216T120000Z',
      'DTSTART:20270127T070400Z',
      'DTEND:20270127T113000Z',
      'SUMMARY:Shubham & Mrunal Wedding (Shubh Vivah)',
      'DESCRIPTION:Shubh Vivah of Shubham Avadhut Kulkarni & Mrunal Mahesh Kumbhojkar. Shubh Muhurat at 12:34 PM IST.',
      'LOCATION:Shubhankaroti Mangal Karyalaya\\, Gat No. 5\\, Tilawani\\, Ichalkaranji Road\\, Dist. Kolhapur\\, Maharashtra',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Shubham-Mrunal-Wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Calendar invite downloaded!');
  });

  /* ----------------------------------------------------------
     6. PAGE 4: 3D SWIPEABLE FUNCTIONS CAROUSEL (GSAP + POINTER)
     ---------------------------------------------------------- */
  const fnCards = Array.from(document.querySelectorAll('#fn-stage .fn-card'));
  const fnDotsWrap = document.getElementById('fn-dots');
  const fnTabBtns = Array.from(document.querySelectorAll('#fn-tabs .fn-tab-btn'));
  let fnIndex = 0;

  fnTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-fn-index'));
      if (!Number.isNaN(idx)) setFnIndex(idx);
    });
  });

  fnCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to function ' + (i + 1));
    dot.addEventListener('click', () => setFnIndex(i));
    fnDotsWrap.appendChild(dot);
  });

  function layoutFnCards(immediate = false) {
    const total = fnCards.length;
    const prevIdx = (fnIndex - 1 + total) % total;
    const nextIdx = (fnIndex + 1) % total;
    const spread = window.innerWidth >= 1200 ? 48 : window.innerWidth >= 768 ? 28 : 13;

    fnCards.forEach((card, i) => {
      card.classList.toggle('active', i === fnIndex);
      let props;
      if (i === fnIndex) {
        props = { xPercent: 0, z: 0, scale: 1, rotateY: 0, opacity: 1, zIndex: 3 };
      } else if (i === prevIdx) {
        props = { xPercent: -spread, z: -90, scale: 0.88, rotateY: 10, opacity: 0.48, zIndex: 2 };
      } else if (i === nextIdx) {
        props = { xPercent: spread, z: -90, scale: 0.88, rotateY: -10, opacity: 0.48, zIndex: 2 };
      } else {
        props = { xPercent: 0, z: -180, scale: 0.76, rotateY: 0, opacity: 0, zIndex: 1 };
      }

      if (hasGSAP) {
        gsap.to(card, { ...props, duration: immediate ? 0 : 0.55, ease: 'power3.out' });
      } else {
        card.style.opacity = props.opacity;
        card.style.zIndex = props.zIndex;
        card.style.transform = `translate3d(${props.xPercent}%, 0, ${props.z}px) scale(${props.scale}) rotateY(${props.rotateY}deg)`;
      }
    });

    Array.from(fnDotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle('active', i === fnIndex);
    });

    fnTabBtns.forEach((btn, i) => {
      const isActive = i === fnIndex;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  function setFnIndex(nextIdx) {
    fnIndex = (nextIdx + fnCards.length) % fnCards.length;
    layoutFnCards(false);
  }

  layoutFnCards(true);
  window.addEventListener('resize', () => layoutFnCards(true));
  document.getElementById('fn-prev').addEventListener('click', () => setFnIndex(fnIndex - 1));
  document.getElementById('fn-next').addEventListener('click', () => setFnIndex(fnIndex + 1));

  // Unified Pointer/Touch swipe for Functions
  let fnPointerX = null;
  const fnCarousel = document.getElementById('fn-carousel');
  fnCarousel.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    fnPointerX = e.clientX;
  });
  fnCarousel.addEventListener('pointerup', (e) => {
    if (fnPointerX === null) return;
    const dx = e.clientX - fnPointerX;
    if (Math.abs(dx) > 36) setFnIndex(dx < 0 ? fnIndex + 1 : fnIndex - 1);
    fnPointerX = null;
  });
  fnCarousel.addEventListener('pointercancel', () => { fnPointerX = null; });

  /* ----------------------------------------------------------
     7. PAGE 5: OUR STORY PHOTO GALLERY (GSAP + POINTER)
     ---------------------------------------------------------- */
  const galTrack = document.getElementById('gallery-track');
  const galSlides = Array.from(galTrack.children);
  const galDotsWrap = document.getElementById('gal-dots');
  let galIndex = 0;

  galSlides.forEach((slide) => {
    const img = slide.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        slide.classList.add('img-missing');
      });
    }
  });

  galSlides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'View photo ' + (i + 1));
    dot.addEventListener('click', () => setGalIndex(i));
    galDotsWrap.appendChild(dot);
  });

  function setGalIndex(nextIdx) {
    galIndex = (nextIdx + galSlides.length) % galSlides.length;
    if (hasGSAP) {
      gsap.to(galTrack, { xPercent: -(galIndex * 100), duration: 0.6, ease: 'power3.out' });
    } else {
      galTrack.style.transition = 'transform 0.55s ease';
      galTrack.style.transform = `translate3d(-${galIndex * 100}%, 0, 0)`;
    }
    Array.from(galDotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle('active', i === galIndex);
    });
  }

  document.getElementById('gal-prev').addEventListener('click', () => setGalIndex(galIndex - 1));
  document.getElementById('gal-next').addEventListener('click', () => setGalIndex(galIndex + 1));

  let galPointerX = null;
  const galShell = document.getElementById('gallery-shell');
  galShell.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    galPointerX = e.clientX;
  });
  galShell.addEventListener('pointerup', (e) => {
    if (galPointerX === null) return;
    const dx = e.clientX - galPointerX;
    if (Math.abs(dx) > 36) setGalIndex(dx < 0 ? galIndex + 1 : galIndex - 1);
    galPointerX = null;
  });
  galShell.addEventListener('pointercancel', () => { galPointerX = null; });

  /* ----------------------------------------------------------
     8. PAGE 6: FLOATING GOLDEN PARTICLES
     ---------------------------------------------------------- */
  const goldCanvas = document.getElementById('gold-particles');
  const gCtx = goldCanvas.getContext('2d');
  let goldDots = [];

  function initGoldParticles() {
    const rect = goldCanvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    goldCanvas.width = rect.width * dpr;
    goldCanvas.height = rect.height * dpr;
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    goldDots = Array.from({ length: 34 }, () => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      r: 1 + Math.random() * 2.2,
      vy: -0.25 - Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.55
    }));
  }

  function animateGoldParticles() {
    const w = goldCanvas.parentElement.clientWidth;
    const h = goldCanvas.parentElement.clientHeight;
    gCtx.clearRect(0, 0, w, h);
    for (const d of goldDots) {
      d.y += d.vy;
      d.x += d.vx;
      if (d.y < -10) {
        d.y = h + 10;
        d.x = Math.random() * w;
      }
      gCtx.beginPath();
      gCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      gCtx.fillStyle = 'rgba(245, 230, 179, ' + d.alpha + ')';
      gCtx.fill();
    }
    requestAnimationFrame(animateGoldParticles);
  }

  initGoldParticles();
  animateGoldParticles();
  window.addEventListener('resize', initGoldParticles);

  /* ----------------------------------------------------------
     9. PAGE 7: COPY ADDRESS + TOAST
     ---------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  document.getElementById('btn-copy-address').addEventListener('click', () => {
    const fullAddress = 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall (Dandage Bandhu), Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullAddress).then(() => {
        showToast('Copied!');
      }).catch(() => fallbackCopy(fullAddress));
    } else {
      fallbackCopy(fullAddress);
    }
  });

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Copied!');
    } catch (e) {
      showToast('Please copy the address manually.');
    }
    document.body.removeChild(ta);
  }
});