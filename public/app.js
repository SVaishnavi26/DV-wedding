import {
  omVinayagarSVG,
  kolamDividerSVG,
  eventIllustrationSVG,
  promenadeSkySVG,
  promenadeCoupleSVG,
  autoRickshawSVG,
} from '/svg-art.js?v=26';

// ==========================================================================
// STATE
// ==========================================================================
const state = {
  config: null,
  photos: [],
  spotlightIndex: 0,
  spotlightTimer: null,
  lightboxIndex: 0,
  lightboxItems: [],
  rsvps: [],
  submissionToken: crypto.randomUUID ? crypto.randomUUID() : `dv-${Date.now()}-${Math.random()}`,
  countdownTimer: null,
  isPlayingMusic: false,
  tooltipTimer: null,
  dateRevealed: false,
  introRunning: false,
  introRunId: 0,
};

const EMPTY_GALLERY_FRAMES = [
  {
    isPlaceholder: true,
    title: 'Engagement Moments',
    subtitle: 'Awaiting Dinesh & Vaishnavi\u2019s engagement photographs',
  },
  {
    isPlaceholder: true,
    title: 'Pre-Wedding Portraits',
    subtitle: 'Your cherished couple moments will shine here',
  },
  {
    isPlaceholder: true,
    title: 'With Our Families',
    subtitle: 'Warm memories with elders and loved ones',
  },
  {
    isPlaceholder: true,
    title: 'Joyful Celebrations',
    subtitle: 'Smiles, traditions & festive blessings',
  },
  {
    isPlaceholder: true,
    title: 'Sacred Traditions',
    subtitle: 'Moments from Haldi, Naandi & Sangeet',
  },
  {
    isPlaceholder: true,
    title: 'Forever Begins',
    subtitle: 'Add your real photographs via Couple Admin Portal',
  },
];

// ==========================================================================
// UTILITIES
// ==========================================================================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showFeedback(el, message, isSuccess = false) {
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden', 'success');
  if (isSuccess) el.classList.add('success');
}

function hideFeedback(el) {
  if (!el) return;
  el.classList.add('hidden');
  el.textContent = '';
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ==========================================================================
// FLOATING PETALS & SPARKLES
// ==========================================================================
function flowerSVG(type) {
  if (type === 'heart') {
    return `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27 C7 20 3 13 6 8 C8.5 4 13.5 5 16 9 C18.5 5 23.5 4 26 8 C29 13 25 20 16 27 Z" fill="#D4A3B3" opacity="0.5"/></svg>`;
  }
  const styles = {
    jasmine: { petal: '#FFFDFB', edge: '#EDDDE2', center: '#EAD6B5', n: 5, rx: 5.2, ry: 9 },
    marigold: { petal: '#F8EAD4', edge: '#D9C09C', center: '#C998A6', n: 8, rx: 4, ry: 8.5 },
    coral: { petal: '#F4D7DE', edge: '#D9B1BC', center: '#FFFDFB', n: 6, rx: 4.8, ry: 8.8 },
  };
  const s = styles[type] || styles.jasmine;
  let petals = '';
  for (let i = 0; i < s.n; i += 1) {
    petals += `<ellipse cx="20" cy="11" rx="${s.rx}" ry="${s.ry}" fill="${s.petal}" stroke="${s.edge}" stroke-width="0.8" transform="rotate(${(360 / s.n) * i} 20 20)"/>`;
  }
  return `<svg viewBox="0 0 40 40" aria-hidden="true">${petals}<circle cx="20" cy="20" r="4.2" fill="${s.center}"/></svg>`;
}

function initPetals() {
  const layer = document.getElementById('petal-layer');
  if (layer) {
    const types = ['jasmine', 'coral', 'marigold', 'heart'];
    const count = window.innerWidth < 640 ? 12 : 20;
    layer.innerHTML = '';
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      const size = 16 + Math.random() * 14;
      const duration = 10 + Math.random() * 8;
      el.className = 'petal';
      el.innerHTML = flowerSVG(types[i % types.length]);
      el.style.left = `${Math.random() * 100}%`;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.animationDuration = `${duration}s`;
      el.style.animationDelay = `${-Math.random() * duration}s`;
      el.style.setProperty('--drift', `${(Math.random() - 0.5) * 120}px`);
      layer.appendChild(el);
    }
  }

  const heroPetals = document.getElementById('hero-petals');
  if (heroPetals) {
    heroPetals.innerHTML = '';
    for (let i = 0; i < 12; i += 1) {
      const p = document.createElement('i');
      p.style.left = `${(i / 12) * 100 + Math.random() * 5}%`;
      p.style.animationDuration = `${16 + Math.random() * 10}s`;
      p.style.animationDelay = `${-Math.random() * 18}s`;
      heroPetals.appendChild(p);
    }
  }
}

function burstSparkles(x, y) {
  const layer = document.getElementById('fx-layer');
  if (!layer) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const colors = ['#E6B6C2', '#F5DFC2', '#9DB3A7', '#FFFDF9', '#D9B8C9'];
  for (let i = 0; i < 24; i += 1) {
    const s = document.createElement('div');
    s.className = 'spark';
    const angle = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 120;
    s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    s.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.background = colors[i % colors.length];
    layer.appendChild(s);
    setTimeout(() => s.remove(), 960);
  }
}

// ==========================================================================
// STATIC ART INJECTION
// ==========================================================================
function injectStaticArt() {
  const setHtml = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  setHtml('hero-sky-slot', promenadeSkySVG(false));
  setHtml('finale-sky-slot', promenadeSkySVG(true));
  setHtml('hero-couple-art', promenadeCoupleSVG({ isFinale: false }));
  setHtml('finale-couple-art', promenadeCoupleSVG({ isFinale: true }));
  setHtml('hero-auto-slot', autoRickshawSVG('hero'));
  setHtml('finale-auto-slot', autoRickshawSVG('finale'));
  setHtml('mini', autoRickshawSVG('mini'));
  setHtml('om-vinayagar-slot', omVinayagarSVG());

  document.querySelectorAll('[data-kolam]').forEach((el) => {
    el.innerHTML = kolamDividerSVG();
  });
}

// ==========================================================================
// PROMENADE PLACARDS INTRO CHOREOGRAPHY
// ==========================================================================
let audioCtx = null;
function playAutoHonk() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const beep = (delay, f1, f2, dur) => {
      const o1 = audioCtx.createOscillator();
      const o2 = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o1.type = 'sawtooth';
      o2.type = 'triangle';
      o1.frequency.value = f1;
      o2.frequency.value = f2;
      const t = audioCtx.currentTime + delay;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o1.connect(g);
      o2.connect(g);
      g.connect(audioCtx.destination);
      o1.start(t);
      o2.start(t);
      o1.stop(t + dur + 0.02);
      o2.stop(t + dur + 0.02);
    };
    beep(0, 392, 523, 0.14);
    beep(0.18, 415, 554, 0.22);
  } catch {
    // WebAudio blocked or unsupported
  }
}

function initPromenadeIntro() {
  const hero = document.getElementById('hero');
  const couple = document.getElementById('couple');
  const signL = document.getElementById('signL');
  const signR = document.getElementById('signR');
  const txtL = document.getElementById('txtL');
  const txtR = document.getElementById('txtR');
  const typedEl = document.getElementById('typed');
  const scrollHint = document.getElementById('scrollHint');
  const replayBtn = document.getElementById('replay');
  const tapHint = document.getElementById('tapHint');

  if (!hero || !couple || !signL || !signR) return;

  const setMood = (n) => {
    couple.dataset.mood = String(n);
  };

  const setCue = (id, text, huff = false) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('on', 'huff');
    if (!text) return;
    el.textContent = text;
    if (huff) el.classList.add('huff');
    void el.offsetWidth;
    el.classList.add('on');
  };

  const setSignText = (btn, bEl, text, cls = '') => {
    if (!btn || !bEl) return;
    btn.classList.remove('flip');
    void btn.offsetWidth;
    btn.classList.add('flip');
    setTimeout(() => {
      bEl.textContent = text;
      bEl.className = cls;
    }, 240);
  };

  const flipPair = (leftTxt, leftCls, rightTxt, rightCls) => {
    setSignText(signL, txtL, leftTxt, leftCls);
    setSignText(signR, txtR, rightTxt, rightCls);
  };

  const setHeroState = (...classes) => {
    hero.className = ['street', ...classes].join(' ');
  };

  const startMusicOnGesture = () => {
    playWeddingMusic({ onlyIfPaused: true, showTip: false });
  };

  let timers = [];
  let stageState = 'idle';
  const scheduleAt = (ms, fn) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  const wordReveal = (sentence, instant = false) => {
    if (!typedEl) return;
    typedEl.textContent = '';
    sentence.split(/\s+/).forEach((word, i) => {
      const span = document.createElement('span');
      span.textContent = word;
      typedEl.appendChild(span);
      typedEl.appendChild(document.createTextNode(' '));
      if (instant) {
        span.className = 'on';
      } else {
        scheduleAt(550 + i * 230, () => span.classList.add('on'));
      }
    });
  };

  const unlockHero = () => {
    if (scrollHint) scrollHint.hidden = false;
    if (replayBtn) replayBtn.hidden = false;
    stageState = 'done';
    state.introRunning = false;
  };

  const endIntro = () => {
    clearTimers();
    setMood(3);
    setCue('cueG', '');
    setCue('cueB', '');
    setHeroState('s-gone', 's-leave', 's-done', 's-text');
    wordReveal('are getting married', true);
    unlockHero();
  };

  function playIntro() {
    if (stageState === 'playing') {
      endIntro();
      return;
    }
    if (stageState !== 'idle') return;
    stageState = 'playing';
    state.introRunning = true;
    startMusicOnGesture();
    if (scrollHint) scrollHint.hidden = true;
    if (replayBtn) replayBtn.hidden = true;
    if (typedEl) typedEl.textContent = '';

    setHeroState('s-play');

    // Exact 4-beat placard choreography mirroring reference timing
    // Beat 1: Groom (Right) "hehe!", Bride (Left) "hmph!"
    scheduleAt(0, () => {
      flipPair('SAVE', 'accent', 'ME!', '');
      scheduleAt(250, () => {
        setMood(1);
        setCue('cueG', 'hmph!', true);
        setCue('cueB', 'hehe!');
      });
    });

    // Beat 2: Bride (Left) "hehe!", Groom (Right) "hmph!"
    scheduleAt(1750, () => {
      flipPair('NO', '', 'ESCAPE!', 'accent');
      scheduleAt(250, () => {
        setMood(2);
        setCue('cueG', 'hehe!');
        setCue('cueB', 'hmph!', true);
      });
    });

    // Beat 3: Both beam "SAVE THE DATE" + hearts
    scheduleAt(3500, () => {
      flipPair('SAVE', '', 'THE DATE', 'accent');
      scheduleAt(250, () => {
        setMood(3);
        setCue('cueG', '');
        setCue('cueB', '');
      });
    });

    // Beat 4: "25 FEB" / "2027"
    scheduleAt(5000, () => {
      flipPair('25 FEB', 'sm accent', '2027', '');
    });

    // Beat 5: Wedding vehicle arrives while camera stays pushed in
    scheduleAt(6300, () => {
      setHeroState('s-play', 's-arrive');
    });

    // Beat 6: Honk ("pom pom!")
    scheduleAt(7650, () => {
      setHeroState('s-play', 's-arrive', 's-honk');
      playAutoHonk();
    });

    // Beat 7: Couple hops smoothly into vehicle
    scheduleAt(8200, () => {
      setHeroState('s-play', 's-arrive', 's-hop');
    });

    // Beat 8: Vehicle drives off leaving puffs
    scheduleAt(8850, () => {
      setHeroState('s-gone', 's-leave');
    });

    // Beat 9: Sunset reveal + word-by-word sky fade
    scheduleAt(9500, () => {
      setHeroState('s-gone', 's-leave', 's-text');
      wordReveal('are getting married', false);
    });

    scheduleAt(11100, unlockHero);
  }

  function resetIntro() {
    clearTimers();
    state.introRunning = false;
    stageState = 'idle';
    setHeroState('s-idle');
    setMood(0);
    setCue('cueG', '');
    setCue('cueB', '');
    if (txtL) {
      txtL.textContent = 'SHHH...';
      txtL.className = '';
    }
    if (txtR) {
      txtR.textContent = 'TAP US!';
      txtR.className = '';
    }
    if (typedEl) typedEl.textContent = '';
    if (scrollHint) scrollHint.hidden = true;
    if (replayBtn) replayBtn.hidden = true;
  }

  // Click anywhere on hero stage to play (or tap again to skip cleanly to end)
  hero.addEventListener('click', (e) => {
    if (e.target.closest('#replay') || e.target.closest('#scrollHint')) return;
    playIntro();
  });

  scrollHint?.addEventListener('click', () => {
    document.getElementById('invite')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  replayBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    resetIntro();
    setTimeout(playIntro, 80);
  });
}

// ==========================================================================
// REVEAL OBSERVER & SCROLL-DRIVEN AUTO ROUTE (--rp)
// ==========================================================================
let revealObserver = null;
function setupRevealObserver() {
  if (revealObserver) revealObserver.disconnect();
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 }
  );
  els.forEach((el) => revealObserver.observe(el));
}

function initRouteScrollProgress() {
  const road = document.getElementById('road');
  if (!road) return;

  const updateRoute = () => {
    const r = road.getBoundingClientRect();
    const viewH = window.innerHeight || 800;
    const p = Math.min(1, Math.max(0, (viewH * 0.58 - r.top) / Math.max(r.height, 1)));
    road.style.setProperty('--rp', p.toFixed(4));

    const stops = road.querySelectorAll('.stop');
    const mid = viewH * 0.56;
    stops.forEach((li) => {
      const b = li.getBoundingClientRect();
      li.classList.toggle('here', b.top <= mid && b.bottom >= viewH * 0.16);
    });
  };

  window.addEventListener('scroll', updateRoute, { passive: true });
  window.addEventListener('resize', updateRoute);
  updateRoute();
}

// ==========================================================================
// SCRATCH-TO-REVEAL WEDDING DATE
// ==========================================================================
let scratchInitialized = false;
function initScratchDate() {
  const box = document.getElementById('scratch-date-box');
  const canvas = document.getElementById('date-scratch-canvas');
  const fallbackBtn = document.getElementById('scratch-reveal-btn');
  if (!box || !canvas) return;

  if (state.dateRevealed || sessionStorage.getItem('dv_date_revealed') === '1') {
    canvas.classList.add('is-revealed');
    fallbackBtn?.classList.add('hidden');
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let isDrawing = false;
  let strokeCount = 0;

  function paintFoil() {
    const rect = box.getBoundingClientRect();
    if (rect.width < 40 || rect.height < 40) return;
    const w = rect.width;
    const h = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#D7A93F');
    grad.addColorStop(0.32, '#F7E3A1');
    grad.addColorStop(0.66, '#C48F24');
    grad.addColorStop(1, '#EAD07A');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (let x = 14; x < w; x += 26) {
      for (let y = 14; y < h; y += 24) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#1D3A39';
    ctx.font = '700 13px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH HERE TO REVEAL THE DATE', w / 2, h / 2 - 9);

    ctx.fillStyle = '#B3361F';
    ctx.font = '700 17px "Caveat", cursive';
    ctx.fillText('Swipe across the gold foil', w / 2, h / 2 + 12);
  }

  function revealAll() {
    if (state.dateRevealed) return;
    state.dateRevealed = true;
    sessionStorage.setItem('dv_date_revealed', '1');
    canvas.classList.add('is-revealed');
    fallbackBtn?.classList.add('hidden');
    const rect = box.getBoundingClientRect();
    burstSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  function scratchAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    strokeCount += 1;
    if (strokeCount % 8 === 0) checkCoverage();
  }

  function checkCoverage() {
    try {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      let sampled = 0;
      for (let i = 3; i < pixels.length; i += 64) {
        sampled += 1;
        if (pixels[i] < 128) cleared += 1;
      }
      if (sampled > 0 && cleared / sampled >= 0.34) revealAll();
    } catch {
      if (strokeCount > 24) revealAll();
    }
  }

  paintFoil();

  if (!scratchInitialized) {
    scratchInitialized = true;
    canvas.addEventListener('pointerdown', (e) => {
      isDrawing = true;
      canvas.setPointerCapture?.(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!isDrawing) return;
      scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener('pointerup', () => {
      if (isDrawing) {
        isDrawing = false;
        checkCoverage();
      }
    });
    fallbackBtn?.addEventListener('click', revealAll);

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => {
        if (!state.dateRevealed && strokeCount === 0) paintFoil();
      });
      ro.observe(box);
    }
  }
}

// ==========================================================================
// CONFIG HYDRATION & ROUTE RENDERING
// ==========================================================================
async function loadConfig() {
  const res = await fetch('/wedding-config.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load wedding configuration');
  state.config = await res.json();
  renderConfig();
}

function renderConfig() {
  const cfg = state.config;
  if (!cfg) return;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
  };

  setText('opening-blessing', cfg.openingBlessing);
  const titleEl = document.getElementById('opening-couple-title');
  if (titleEl && cfg.groomName && cfg.brideName) {
    titleEl.innerHTML = `${escapeHtml(cfg.groomName)} <em>&amp;</em> ${escapeHtml(cfg.brideName)}`;
  }
  const gName = String(cfg.groomName || 'Dinesh').trim();
  const bName = String(cfg.brideName || 'Vaishnavi').trim();
  setText('groom-display-name', gName.startsWith('N ') ? gName : `N ${gName}`);
  setText('bride-display-name', bName.startsWith('S ') ? bName : `S ${bName}`);
  setText('invitation-lead', cfg.invitationMessage);
  setText('groom-parents', cfg.groomParents);
  setText('bride-parents', cfg.brideParents);

  if (cfg.venue) {
    setText('venue-name', cfg.venue.name);
    const addrEl = document.getElementById('venue-address');
    if (addrEl && Array.isArray(cfg.venue.addressLines)) {
      addrEl.innerHTML = cfg.venue.addressLines.map(escapeHtml).join('<br />');
    }
    const mapsBtn = document.getElementById('venue-maps-btn');
    if (mapsBtn && cfg.venue.mapsUrl) {
      mapsBtn.href = cfg.venue.mapsUrl;
    }
  }

  renderEvents(cfg.events || []);
  syncMusicSource(cfg.music);
  if (cfg.music?.title) {
    setText('credits-music-label', `Music: ${cfg.music.title}`);
  }
  startCountdown(cfg.weddingDateISO || '2027-02-25T09:30:00+05:30');
}

function renderEvents(events) {
  const container = document.getElementById('events-timeline');
  if (!container) return;

  container.innerHTML = events
    .map((ev, index) => {
      const isFeatured = Boolean(ev.featured || ev.id === 'muhurtham');
      return `
      <li class="stop ${isFeatured ? 'featured-stop' : ''} reveal" data-event="${escapeHtml(ev.id)}">
        <span class="stop-no" aria-hidden="true">${index + 1}</span>
        <div class="stop-head">
          <div class="ib-ev">${eventIllustrationSVG(ev.id)}</div>
          <div>
            <span class="stop-kick">${isFeatured ? 'Main Wedding Ceremony \u00b7 Subha Muhurtham' : `Stop ${index + 1}`}</span>
            <h3>${escapeHtml(ev.name)}</h3>
          </div>
        </div>
        <div class="stop-row">
          <span class="stop-pill">&#128197; ${escapeHtml(ev.date)}</span>
          <span class="stop-pill">&#128338; ${escapeHtml(ev.time)} IST</span>
        </div>
        <p class="stop-desc">${escapeHtml(ev.description)}</p>
      </li>`;
    })
    .join('');

  setupRevealObserver();
  initRouteScrollProgress();
}

// ==========================================================================
// LIVE WEDDING COUNTDOWN (Asia/Kolkata IST UTC+05:30)
// ==========================================================================
function startCountdown(targetISO) {
  if (state.countdownTimer) clearInterval(state.countdownTimer);
  const targetMs = Date.parse(targetISO);
  if (Number.isNaN(targetMs)) return;

  const grid = document.getElementById('countdown-grid');
  const arrived = document.getElementById('countdown-arrived');
  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-minutes');
  const sEl = document.getElementById('cd-seconds');

  const pad = (n) => String(n).padStart(2, '0');

  const update = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      grid?.classList.add('hidden');
      arrived?.classList.remove('hidden');
      if (state.countdownTimer) clearInterval(state.countdownTimer);
      return;
    }

    grid?.classList.remove('hidden');
    arrived?.classList.add('hidden');

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    if (dEl) dEl.textContent = String(days);
    if (hEl) hEl.textContent = pad(hours);
    if (mEl) mEl.textContent = pad(minutes);
    if (sEl) sEl.textContent = pad(seconds);
  };

  update();
  state.countdownTimer = setInterval(update, 1000);
}

// ==========================================================================
// BACKGROUND MUSIC CONTROLLER (No Forced Autoplay; Supports YouTube + Audio)
// ==========================================================================
const musicCtrl = {
  youtubeVideoId: null,
  ytPlayer: null,
  ytReady: false,
  ytFailed: false,
  ytApiPromise: null,
  pendingPlay: false,
};

function extractYouTubeId(music) {
  if (!music || music.isCustom) return null;
  if (music.youtubeVideoId && /^[A-Za-z0-9_-]{11}$/.test(music.youtubeVideoId)) {
    return music.youtubeVideoId;
  }
  const url = String(music.youtubeUrl || '').trim();
  if (!url) return null;
  const match = url.match(/(?:v=|\/embed\/|youtu\.be\/|\/shorts\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

function loadYouTubeIframeAPI() {
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (musicCtrl.ytApiPromise) return musicCtrl.ytApiPromise;

  musicCtrl.ytApiPromise = new Promise((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    const timeoutId = setTimeout(() => reject(new Error('YouTube API timeout')), 8000);
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeoutId);
      if (typeof prevReady === 'function') {
        try { prevReady(); } catch { /* ignore */ }
      }
      resolve(window.YT);
    };
    const existing = document.querySelector('script[src*="youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        clearTimeout(timeoutId);
        reject(new Error('YouTube API failed to load'));
      };
      document.head.appendChild(tag);
    }
  });
  return musicCtrl.ytApiPromise;
}

function fallbackToLocalAudio(playNow = false) {
  musicCtrl.ytFailed = true;
  musicCtrl.ytReady = false;
  if (musicCtrl.ytPlayer && typeof musicCtrl.ytPlayer.destroy === 'function') {
    try { musicCtrl.ytPlayer.destroy(); } catch { /* ignore */ }
    musicCtrl.ytPlayer = null;
  }
  const slot = document.getElementById('yt-music-slot');
  if (slot) slot.innerHTML = '';
  if (playNow) {
    const audio = document.getElementById('bg-audio');
    audio?.play().catch(() => updateMusicUI(false));
  }
}

async function initYouTubePlayer(videoId) {
  const slot = document.getElementById('yt-music-slot');
  if (!slot || !videoId) return;

  try {
    const YT = await loadYouTubeIframeAPI();
    if (musicCtrl.youtubeVideoId !== videoId) return;

    if (musicCtrl.ytPlayer && typeof musicCtrl.ytPlayer.loadVideoById === 'function') {
      musicCtrl.ytPlayer.cueVideoById(videoId);
      return;
    }

    slot.innerHTML = '<div id="yt-music-frame"></div>';
    musicCtrl.ytReady = false;
    musicCtrl.ytPlayer = new YT.Player('yt-music-frame', {
      height: '1',
      width: '1',
      videoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: videoId,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
      },
      events: {
        onReady: (e) => {
          musicCtrl.ytReady = true;
          try { e.target.setVolume(65); } catch { /* ignore */ }
          if (musicCtrl.pendingPlay) {
            musicCtrl.pendingPlay = false;
            try { e.target.playVideo(); } catch { fallbackToLocalAudio(true); }
          }
        },
        onStateChange: (e) => {
          // 1 = PLAYING, 3 = BUFFERING, 2 = PAUSED, 0 = ENDED
          if (e.data === 1 || e.data === 3) {
            updateMusicUI(true);
          } else if (e.data === 2) {
            updateMusicUI(false);
          } else if (e.data === 0) {
            try { e.target.playVideo(); } catch { /* ignore */ }
          }
        },
        onError: () => {
          const shouldResume = musicCtrl.pendingPlay || state.isPlayingMusic;
          musicCtrl.pendingPlay = false;
          fallbackToLocalAudio(shouldResume);
        },
      },
    });
  } catch {
    const shouldResume = musicCtrl.pendingPlay || state.isPlayingMusic;
    musicCtrl.pendingPlay = false;
    fallbackToLocalAudio(shouldResume);
  }
}

function getMusicTitle() {
  return state.config?.music?.title || 'Vaa Kannamma BGM (Tamil Wedding Music)';
}

function isUsingYouTubeMusic() {
  return Boolean(musicCtrl.youtubeVideoId && !musicCtrl.ytFailed);
}

async function playWeddingMusic({ onlyIfPaused = false, showTip = true } = {}) {
  if (onlyIfPaused && (state.isPlayingMusic || musicCtrl.pendingPlay)) return;
  const audio = document.getElementById('bg-audio');
  const title = getMusicTitle();

  if (isUsingYouTubeMusic()) {
    if (audio && !audio.paused) audio.pause();
    if (musicCtrl.ytReady && musicCtrl.ytPlayer && typeof musicCtrl.ytPlayer.playVideo === 'function') {
      try {
        musicCtrl.ytPlayer.playVideo();
        updateMusicUI(true);
        if (showTip) showMusicTooltip(`Playing: ${title}`);
        return;
      } catch {
        fallbackToLocalAudio(true);
      }
    } else {
      musicCtrl.pendingPlay = true;
      updateMusicUI(true);
      if (showTip) showMusicTooltip(`Playing: ${title}`);
      if (!musicCtrl.ytPlayer) initYouTubePlayer(musicCtrl.youtubeVideoId);
      return;
    }
  }

  if (!audio) return;
  try {
    await audio.play();
    if (showTip) showMusicTooltip(`Playing: ${title}`);
  } catch {
    updateMusicUI(false);
    if (showTip) showMusicTooltip('Tap again to enable sound.');
  }
}

function pauseWeddingMusic({ showTip = true } = {}) {
  musicCtrl.pendingPlay = false;
  if (musicCtrl.ytPlayer && typeof musicCtrl.ytPlayer.pauseVideo === 'function') {
    try { musicCtrl.ytPlayer.pauseVideo(); } catch { /* ignore */ }
  }
  const audio = document.getElementById('bg-audio');
  if (audio && !audio.paused) audio.pause();
  updateMusicUI(false);
  if (showTip) showMusicTooltip('Music paused');
}

function syncMusicSource(music) {
  const audio = document.getElementById('bg-audio');
  const ytId = extractYouTubeId(music);
  musicCtrl.youtubeVideoId = ytId;
  musicCtrl.ytFailed = false;

  if (audio && music?.audioUrl) {
    const currentSrc = audio.getAttribute('src');
    if (currentSrc !== music.audioUrl) {
      const wasAudioPlaying = !audio.paused;
      audio.setAttribute('src', music.audioUrl);
      audio.load();
      if (wasAudioPlaying && !ytId) {
        audio.play().catch(() => updateMusicUI(false));
      }
    }
  }

  if (ytId) {
    if (audio && !audio.paused) audio.pause();
    initYouTubePlayer(ytId);
  } else if (musicCtrl.ytPlayer && typeof musicCtrl.ytPlayer.stopVideo === 'function') {
    try { musicCtrl.ytPlayer.stopVideo(); } catch { /* ignore */ }
    musicCtrl.ytReady = false;
  }
}

function updateMusicUI(playing) {
  state.isPlayingMusic = playing;
  const btn = document.getElementById('music-toggle-btn');
  const label = document.getElementById('music-btn-label');

  btn?.classList.toggle('playing', playing);
  btn?.classList.toggle('on', playing);
  btn?.setAttribute('aria-pressed', String(playing));
  btn?.setAttribute('aria-label', playing ? 'Pause wedding music' : 'Play wedding music');
  if (label) label.textContent = playing ? 'Playing' : 'Music';
}

function showMusicTooltip(text) {
  const tip = document.getElementById('music-tooltip');
  if (!tip) return;
  tip.textContent = text;
  tip.classList.add('visible');
  clearTimeout(state.tooltipTimer);
  state.tooltipTimer = setTimeout(() => {
    tip.classList.remove('visible');
  }, 2800);
}

function initMusicControls() {
  const btn = document.getElementById('music-toggle-btn');
  const audio = document.getElementById('bg-audio');
  if (!btn || !audio) return;

  audio.volume = 0.55;

  audio.addEventListener('play', () => {
    if (!isUsingYouTubeMusic()) updateMusicUI(true);
  });
  audio.addEventListener('pause', () => {
    if (!isUsingYouTubeMusic()) updateMusicUI(false);
  });
  audio.addEventListener('error', () => {
    if (!isUsingYouTubeMusic()) {
      updateMusicUI(false);
      showMusicTooltip('Unable to load audio file.');
    }
  });

  btn.addEventListener('click', () => {
    if (state.isPlayingMusic || musicCtrl.pendingPlay) {
      pauseWeddingMusic({ showTip: true });
    } else {
      playWeddingMusic({ onlyIfPaused: false, showTip: true });
    }
  });
}

// ==========================================================================
// GALLERY: PINNED STRING SHOWCASE + LIGHTBOX
// ==========================================================================
async function loadPhotos() {
  try {
    const res = await fetch('/photos.json', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    state.photos = Array.isArray(data.photos) ? data.photos : [];
  } catch {
    state.photos = [];
  }
  renderGallery();
}

function getGalleryItems() {
  if (state.photos.length > 0) {
    return state.photos.map((p, idx) => ({
      isPlaceholder: false,
      url: p.url,
      caption: p.caption || `Dinesh & Vaishnavi \u00b7 Moment ${idx + 1}`,
    }));
  }
  return EMPTY_GALLERY_FRAMES;
}

function renderGallery() {
  const track = document.getElementById('multi-carousel-track');
  const dots = document.getElementById('spotlight-dots');
  if (!track || !dots) return;

  const items = getGalleryItems();
  if (state.spotlightIndex >= items.length) state.spotlightIndex = 0;

  track.innerHTML = items
    .map((item, idx) => {
      if (item.isPlaceholder) {
        return `
        <button type="button" class="carousel-slide-card" data-slide-idx="${idx}" aria-label="${escapeHtml(item.title)}">
          <div class="empty-placeholder-stage">
            <div class="empty-frame-ring">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="8.5" cy="10.5" r="1.5" />
                <path d="M21 15l-5-5L5 19" />
              </svg>
            </div>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.subtitle)}</p>
          </div>
        </button>`;
      }
      return `
      <button type="button" class="carousel-slide-card" data-slide-idx="${idx}" aria-label="Enlarge ${escapeHtml(item.caption)}">
        <img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
        ${item.caption ? `<div class="spotlight-caption-bar">${escapeHtml(item.caption)}</div>` : ''}
      </button>`;
    })
    .join('');

  dots.innerHTML = items
    .map(
      (_, idx) =>
        `<button type="button" class="spotlight-dot ${idx === state.spotlightIndex ? 'active' : ''}" data-dot-idx="${idx}" aria-label="View gallery photo ${idx + 1}"></button>`
    )
    .join('');

  track.querySelectorAll('.carousel-slide-card').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(items, Number(el.dataset.slideIdx || 0));
    });
  });

  dots.querySelectorAll('.spotlight-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      setSpotlightSlide(Number(dot.dataset.dotIdx || 0));
      restartSpotlightAutoplay();
    });
  });

  applyCarouselTransform();
  restartSpotlightAutoplay();
}

function applyCarouselTransform() {
  const track = document.getElementById('multi-carousel-track');
  if (!track) return;
  const firstCard = track.querySelector('.carousel-slide-card');
  if (!firstCard) return;

  const stepPx = firstCard.getBoundingClientRect().width + 14;
  track.style.transform = `translateX(-${state.spotlightIndex * stepPx}px)`;

  document.querySelectorAll('#spotlight-dots .spotlight-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === state.spotlightIndex);
  });
}

function setSpotlightSlide(nextIdx) {
  const items = getGalleryItems();
  if (items.length <= 1) {
    state.spotlightIndex = 0;
  } else {
    state.spotlightIndex = (nextIdx + items.length) % items.length;
  }
  applyCarouselTransform();
}

function restartSpotlightAutoplay() {
  if (state.spotlightTimer) clearInterval(state.spotlightTimer);
  const bar = document.getElementById('gallery-progress-bar');
  if (bar) {
    bar.classList.remove('animating');
    void bar.offsetWidth;
    bar.classList.add('animating');
  }
  state.spotlightTimer = setInterval(() => {
    setSpotlightSlide(state.spotlightIndex + 1);
    if (bar) {
      bar.classList.remove('animating');
      void bar.offsetWidth;
      bar.classList.add('animating');
    }
  }, 3800);
}

function initSpotlightControls() {
  document.getElementById('spotlight-prev')?.addEventListener('click', () => {
    setSpotlightSlide(state.spotlightIndex - 1);
    restartSpotlightAutoplay();
  });
  document.getElementById('spotlight-next')?.addEventListener('click', () => {
    setSpotlightSlide(state.spotlightIndex + 1);
    restartSpotlightAutoplay();
  });
  window.addEventListener('resize', applyCarouselTransform);
}

// Lightbox
function openLightbox(items, index) {
  state.lightboxItems = items;
  state.lightboxIndex = index;
  renderLightboxFrame();
  document.getElementById('lightbox')?.classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightbox')?.classList.add('hidden');
}

function renderLightboxFrame() {
  const mediaEl = document.getElementById('lightbox-media');
  const capEl = document.getElementById('lightbox-caption');
  const item = state.lightboxItems[state.lightboxIndex];
  if (!mediaEl || !capEl || !item) return;

  if (item.isPlaceholder) {
    mediaEl.innerHTML = `
      <div class="empty-placeholder-stage" style="width: 300px; max-width: 80vw;">
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.subtitle)}</p>
      </div>`;
    capEl.textContent = item.title;
  } else {
    mediaEl.innerHTML = `<img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.caption)}" />`;
    capEl.textContent = item.caption || '';
  }
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    renderLightboxFrame();
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    renderLightboxFrame();
  });
  lb?.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (lb?.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') document.getElementById('lightbox-prev')?.click();
    if (e.key === 'ArrowRight') document.getElementById('lightbox-next')?.click();
  });
}

// ==========================================================================
// RSVP FORM (/rsvp) & CONFIRMATION (/confirmed)
// ==========================================================================
function initRsvpForm() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const countField = document.getElementById('guest-count-field');
  const feedback = document.getElementById('rsvp-feedback');
  const dupBox = document.getElementById('rsvp-duplicate-actions');
  const updateBtn = document.getElementById('rsvp-update-btn');
  const submitBtn = document.getElementById('rsvp-submit-btn');

  form.querySelectorAll('input[name="attending"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const isNo = form.querySelector('input[name="attending"]:checked')?.value === 'no';
      countField?.classList.toggle('hidden', isNo);
    });
  });

  async function submitRsvp(allowUpdate = false) {
    hideFeedback(feedback);
    dupBox?.classList.add('hidden');

    const guestName = form.guestName.value.trim();
    const contactNumber = form.contactNumber.value.trim();
    const attending = form.querySelector('input[name="attending"]:checked')?.value || '';
    const guestCount = attending === 'no' ? 0 : Number(form.guestCount.value || 1);
    const message = form.message.value.trim();

    if (guestName.length < 2) {
      showFeedback(feedback, 'Please enter your full name so we can welcome you.');
      form.guestName.focus();
      return;
    }
    if (!attending) {
      showFeedback(feedback, 'Please select whether you will be able to attend.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'CONFIRMING...';

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName,
          contactNumber,
          attending,
          guestCount,
          message,
          submissionToken: state.submissionToken,
          allowUpdate,
        }),
      });
      const data = await res.json();

      if (res.status === 409 && data.code === 'DUPLICATE_RSVP') {
        showFeedback(feedback, data.error);
        dupBox?.classList.remove('hidden');
        return;
      }

      if (!res.ok) {
        showFeedback(feedback, data.error || 'Could not record your RSVP. Please try again.');
        return;
      }

      state.submissionToken = crypto.randomUUID ? crypto.randomUUID() : `dv-${Date.now()}-${Math.random()}`;
      sessionStorage.setItem('dv_last_rsvp', JSON.stringify(data.confirmation));
      renderConfirmedPage(data.confirmation);
      navigateTo('/confirmed');
    } catch {
      showFeedback(feedback, 'Network error while saving your RSVP. Please try again.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'CONFIRM ATTENDANCE';
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitRsvp(false);
  });

  updateBtn?.addEventListener('click', () => {
    submitRsvp(true);
  });
}

function renderConfirmedPage(confirmation) {
  let info = confirmation;
  if (!info) {
    try {
      info = JSON.parse(sessionStorage.getItem('dv_last_rsvp') || 'null');
    } catch {
      info = null;
    }
  }

  const heading = document.getElementById('confirmed-heading');
  const subtext = document.getElementById('confirmed-subtext');
  const summary = document.getElementById('confirmed-summary');

  if (!info) {
    if (heading) heading.textContent = 'Thank You for Your Blessings!';
    if (subtext) subtext.textContent = 'Your RSVP has been recorded. We look forward to celebrating with you!';
    if (summary) summary.innerHTML = '';
    return;
  }

  const isAttending = info.attending === 'yes';
  if (heading) {
    heading.textContent = isAttending
      ? `We Joyfully Await You, ${info.guestName}!`
      : `Thank You for Letting Us Know, ${info.guestName}`;
  }
  if (subtext) {
    subtext.textContent = isAttending
      ? 'Your attendance is confirmed. Dinesh, Vaishnavi, and both families are honoured to celebrate this sacred occasion with you.'
      : 'We will miss your presence, and we deeply cherish your warm wishes and blessings for Dinesh & Vaishnavi.';
  }
  if (summary) {
    summary.innerHTML = `
      <div><strong>Guest Name:</strong> ${escapeHtml(info.guestName)}</div>
      <div><strong>Response:</strong> ${isAttending ? 'Yes, happily attending!' : 'Unable to attend'}</div>
      ${isAttending ? `<div><strong>Guests Attending:</strong> ${escapeHtml(info.guestCount)}</div>` : ''}
      ${info.message ? `<div><strong>Your Message:</strong> &ldquo;${escapeHtml(info.message)}&rdquo;</div>` : ''}
    `;
  }
}

// ==========================================================================
// ROUTING
// ==========================================================================
function setActiveView(viewName) {
  const app = document.getElementById('app');
  const rsvpPage = document.getElementById('rsvp-page');
  const confirmed = document.getElementById('confirmed-page');
  const admin = document.getElementById('admin-page');

  app?.classList.add('hidden');
  rsvpPage?.classList.add('hidden');
  confirmed?.classList.add('hidden');
  admin?.classList.add('hidden');

  if (viewName === 'main') {
    app?.classList.remove('hidden');
    setupRevealObserver();
    requestAnimationFrame(() => {
      initScratchDate();
      applyCarouselTransform();
    });
  } else if (viewName === 'rsvp') {
    rsvpPage?.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
  } else if (viewName === 'confirmed') {
    confirmed?.classList.remove('hidden');
    renderConfirmedPage();
    window.scrollTo({ top: 0, behavior: 'auto' });
    setTimeout(() => {
      burstSparkles(window.innerWidth * 0.5, window.innerHeight * 0.28);
    }, 220);
  } else if (viewName === 'admin') {
    admin?.classList.remove('hidden');
    checkAdminSession();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function navigateTo(pathname) {
  if (window.location.pathname !== pathname) {
    history.pushState({}, '', pathname);
  }
  syncRoute();
}

function syncRoute() {
  const path = window.location.pathname;
  if (path === '/rsvp') {
    setActiveView('rsvp');
  } else if (path === '/confirmed') {
    setActiveView('confirmed');
  } else if (path === '/admin') {
    setActiveView('admin');
  } else {
    setActiveView('main');
  }
}

function initNavigation() {
  document.querySelectorAll('[data-route]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const route = link.getAttribute('data-route');
      if (route) navigateTo(route);
    });
  });

  document.getElementById('rsvp-back-btn')?.addEventListener('click', () => navigateTo('/'));
  document.getElementById('back-to-invitation-btn')?.addEventListener('click', () => navigateTo('/'));
  document.getElementById('admin-back-btn')?.addEventListener('click', () => navigateTo('/'));

  document.getElementById('copy-address-btn')?.addEventListener('click', async () => {
    const cfg = state.config;
    const text = cfg?.venue
      ? `${cfg.venue.name}, ${cfg.venue.addressLines.join(' ')}`
      : 'Aishwaryaa Mahal, 1/1180, Aishwaryaa Mahal Building, CSI Church, Alagar Kovil Main Rd, near RC School, opposite Kadachanendhal, Madurai, Tamil Nadu 625104';
    try {
      await navigator.clipboard.writeText(text);
      const btn = document.getElementById('copy-address-btn');
      if (btn) {
        const span = btn.querySelector('span');
        const orig = span.textContent;
        span.textContent = 'Address Copied!';
        setTimeout(() => {
          span.textContent = orig;
        }, 2000);
      }
    } catch {
      // Ignore clipboard errors
    }
  });

  window.addEventListener('popstate', syncRoute);
}

// ==========================================================================
// COUPLE ADMIN PORTAL (/admin)
// ==========================================================================
async function checkAdminSession() {
  const loginCard = document.getElementById('admin-login-card');
  const dashboard = document.getElementById('admin-dashboard');
  const logoutBtn = document.getElementById('admin-logout-btn');

  try {
    const res = await fetch('/api/admin/session', { cache: 'no-store' });
    const data = await res.json();
    if (data.authenticated) {
      loginCard?.classList.add('hidden');
      dashboard?.classList.remove('hidden');
      logoutBtn?.classList.remove('hidden');
      await hydrateAdminDashboard();
    } else {
      loginCard?.classList.remove('hidden');
      dashboard?.classList.add('hidden');
      logoutBtn?.classList.add('hidden');
    }
  } catch {
    loginCard?.classList.remove('hidden');
    dashboard?.classList.add('hidden');
  }
}

async function hydrateAdminDashboard() {
  await Promise.all([loadAdminRsvps(), loadPhotos(), loadConfig()]);
  renderAdminPhotos();

  const cfg = state.config;
  if (cfg) {
    const gp = document.getElementById('cfg-groom-parents');
    const bp = document.getElementById('cfg-bride-parents');
    const msg = document.getElementById('cfg-invitation-msg');
    const curMusic = document.getElementById('admin-current-music');
    if (gp) gp.value = cfg.groomParents || '';
    if (bp) bp.value = cfg.brideParents || '';
    if (msg) msg.value = cfg.invitationMessage || '';
    if (curMusic) curMusic.textContent = cfg.music?.title || 'Mangala Vadyam \u00b7 Bansuri & Santoor Melody';
  }
}

async function loadAdminRsvps() {
  const res = await fetch('/api/admin/rsvps', { cache: 'no-store' });
  if (!res.ok) return;
  const data = await res.json();
  state.rsvps = data.rsvps || [];

  const setNum = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(v ?? 0);
  };
  setNum('stat-total-responses', data.stats?.totalResponses);
  setNum('stat-attending', data.stats?.attendingResponses);
  setNum('stat-headcount', data.stats?.totalGuestsAttending);
  setNum('stat-declined', data.stats?.declinedResponses);
  renderAdminRsvpTable();
}

function renderAdminRsvpTable(query = '') {
  const tbody = document.getElementById('admin-rsvp-tbody');
  if (!tbody) return;

  const q = query.trim().toLowerCase();
  const filtered = state.rsvps.filter(
    (r) =>
      !q ||
      (r.guest_name || '').toLowerCase().includes(q) ||
      (r.contact_number || '').toLowerCase().includes(q) ||
      (r.message || '').toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">No RSVP responses recorded yet.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (r) => `
      <tr>
        <td><strong>${escapeHtml(r.guest_name)}</strong></td>
        <td>${escapeHtml(r.contact_number || '\u2014')}</td>
        <td><span>${r.attending === 'yes' ? 'Yes, happily!' : 'Unable'}</span></td>
        <td>${r.attending === 'yes' ? escapeHtml(r.guest_count) : '0'}</td>
        <td>${escapeHtml(r.message || '\u2014')}</td>
        <td>${escapeHtml(new Date(r.created_at).toLocaleDateString())}</td>
        <td><button type="button" class="ib-btn" style="min-height:30px;padding:4px 10px;" data-delete-rsvp="${r.id}">Remove</button></td>
      </tr>`
    )
    .join('');

  tbody.querySelectorAll('[data-delete-rsvp]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.deleteRsvp;
      const res = await fetch(`/api/admin/rsvps/${id}`, { method: 'DELETE' });
      if (res.ok) await loadAdminRsvps();
    });
  });
}

function renderAdminPhotos() {
  const list = document.getElementById('admin-photo-list');
  if (!list) return;

  if (state.photos.length === 0) {
    list.innerHTML = '<p class="admin-hint">No photographs uploaded yet. Upload your real engagement or couple photos above.</p>';
    return;
  }

  list.innerHTML = state.photos
    .map(
      (p) => `
      <div class="admin-photo-item">
        <img src="${escapeHtml(p.url)}" alt="${escapeHtml(p.caption || 'Wedding photograph')}" />
        <p style="font-size:12px;margin:6px 0;">${escapeHtml(p.caption || 'Untitled Moment')}</p>
        <button type="button" class="ib-btn" style="min-height:30px;padding:4px 10px;" data-delete-photo="${p.id}">Delete</button>
      </div>`
    )
    .join('');

  list.querySelectorAll('[data-delete-photo]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const res = await fetch(`/api/admin/photos/${btn.dataset.deletePhoto}`, { method: 'DELETE' });
      if (res.ok) {
        await loadPhotos();
        renderAdminPhotos();
      }
    });
  });
}

function initAdminPortal() {
  const loginForm = document.getElementById('admin-login-form');
  const loginErr = document.getElementById('admin-login-error');

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideFeedback(loginErr);
    const passcode = document.getElementById('admin-passcode')?.value || '';
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await res.json();
    if (!res.ok) {
      showFeedback(loginErr, data.error || 'Incorrect passcode.');
      return;
    }
    document.getElementById('admin-passcode').value = '';
    await checkAdminSession();
  });

  document.getElementById('admin-logout-btn')?.addEventListener('click', async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    await checkAdminSession();
  });

  document.getElementById('admin-rsvp-search')?.addEventListener('input', (e) => {
    renderAdminRsvpTable(e.target.value || '');
  });

  const photoForm = document.getElementById('admin-photo-form');
  const photoStatus = document.getElementById('admin-photo-status');
  photoForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideFeedback(photoStatus);
    const fileInput = document.getElementById('admin-photo-file');
    const captionInput = document.getElementById('admin-photo-caption');
    if (!fileInput?.files?.[0]) {
      showFeedback(photoStatus, 'Please select a photograph to upload.');
      return;
    }

    const fd = new FormData();
    fd.append('photo', fileInput.files[0]);
    fd.append('caption', captionInput?.value || '');

    const res = await fetch('/api/admin/photos', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok) {
      showFeedback(photoStatus, data.error || 'Upload failed.');
      return;
    }
    photoForm.reset();
    showFeedback(photoStatus, 'Photograph uploaded and added to gallery!', true);
    await loadPhotos();
    renderAdminPhotos();
  });

  const musicForm = document.getElementById('admin-music-form');
  const musicStatus = document.getElementById('admin-music-status');
  musicForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideFeedback(musicStatus);
    const fileInput = document.getElementById('admin-music-file');
    const titleInput = document.getElementById('admin-music-title');
    if (!fileInput?.files?.[0]) {
      showFeedback(musicStatus, 'Please select an MP3 or audio file.');
      return;
    }
    const fd = new FormData();
    fd.append('audio', fileInput.files[0]);
    fd.append('title', titleInput?.value || '');

    const res = await fetch('/api/admin/music', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok) {
      showFeedback(musicStatus, data.error || 'Could not upload audio file.');
      return;
    }
    musicForm.reset();
    showFeedback(musicStatus, 'Custom wedding melody updated!', true);
    await loadConfig();
    const curMusic = document.getElementById('admin-current-music');
    if (curMusic && data.music?.title) curMusic.textContent = data.music.title;
  });

  document.getElementById('admin-music-reset-btn')?.addEventListener('click', async () => {
    const res = await fetch('/api/admin/music', { method: 'DELETE' });
    if (res.ok) {
      showFeedback(musicStatus, 'Restored default Carnatic wedding melody.', true);
      await loadConfig();
      const curMusic = document.getElementById('admin-current-music');
      if (curMusic) curMusic.textContent = 'Mangala Vadyam \u00b7 Bansuri & Santoor Melody';
    }
  });

  const cfgForm = document.getElementById('admin-config-form');
  const cfgStatus = document.getElementById('admin-config-status');
  cfgForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideFeedback(cfgStatus);
    const payload = {
      groomParents: document.getElementById('cfg-groom-parents')?.value.trim(),
      brideParents: document.getElementById('cfg-bride-parents')?.value.trim(),
      invitationMessage: document.getElementById('cfg-invitation-msg')?.value.trim(),
    };
    const res = await fetch('/api/admin/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      showFeedback(cfgStatus, data.error || 'Could not save changes.');
      return;
    }
    showFeedback(cfgStatus, 'Wedding invitation details updated!', true);
    await loadConfig();
  });
}

// ==========================================================================
// SAVE TO CALENDAR (.ICS)
// ==========================================================================
function initCalendarButton() {
  const btn = document.getElementById('save-calendar-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//DineshWedsVaishnavi//Wedding//EN',
      'BEGIN:VEVENT',
      'SUMMARY:Dinesh Weds Vaishnavi - Subha Muhurtham',
      'DTSTART:20270225T040000Z',
      'DTEND:20270225T053000Z',
      'LOCATION:Aishwaryaa Mahal\\, Alagar Kovil Main Rd\\, Madurai\\, Tamil Nadu 625104',
      'DESCRIPTION:With the blessings of our families\\, join us for the wedding Muhurtham of Dinesh & Vaishnavi (9:30 AM IST).',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Dinesh_Weds_Vaishnavi_Muhurtham.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

// ==========================================================================
// BOOTSTRAP
// ==========================================================================
async function init() {
  injectStaticArt();
  initPetals();
  initPromenadeIntro();
  initMusicControls();
  initNavigation();
  initSpotlightControls();
  initLightbox();
  initRsvpForm();
  initAdminPortal();
  initCalendarButton();

  try {
    await Promise.all([loadConfig(), loadPhotos()]);
  } catch (err) {
    console.error('Initialization error:', err);
  }

  syncRoute();
  setupRevealObserver();
}

document.addEventListener('DOMContentLoaded', init);
