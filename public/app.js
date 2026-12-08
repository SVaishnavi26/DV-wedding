import {
  templeArchSVG,
  brassLampSVG,
  omVinayagarSVG,
  mahalVenueSVG,
  kolamDividerSVG,
  eventIllustrationSVG,
  toranamHeaderSVG,
  floralCornerSVG,
  reachingHandsSVG,
} from '/svg-art.js?v=8';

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
};

const EMPTY_GALLERY_FRAMES = [
  {
    isPlaceholder: true,
    title: 'Engagement Moments',
    subtitle: 'Awaiting Dinesh & Vaishnavi’s engagement photographs',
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

// ==========================================================================
// FLOATING PETALS (Lightweight, subtle)
// ==========================================================================
function flowerSVG(type) {
  if (type === 'heart') {
    return `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27 C7 20 3 13 6 8 C8.5 4 13.5 5 16 9 C18.5 5 23.5 4 26 8 C29 13 25 20 16 27 Z" fill="#F29EB1" opacity="0.72"/></svg>`;
  }
  const styles = {
    jasmine: { petal: '#FFFDFB', edge: '#EEDCE0', center: '#F2CA74', n: 5, rx: 5.2, ry: 9 },
    marigold: { petal: '#F7D28B', edge: '#D49E48', center: '#9C7222', n: 10, rx: 3.6, ry: 9 },
    rose: { petal: '#F3B4C0', edge: '#C9687B', center: '#B5445A', n: 7, rx: 5, ry: 9 },
  };
  const s = styles[type];
  let petals = '';
  for (let i = 0; i < s.n; i += 1) {
    petals += `<ellipse cx="20" cy="11" rx="${s.rx}" ry="${s.ry}" fill="${s.petal}" stroke="${s.edge}" stroke-width="0.8" transform="rotate(${(360 / s.n) * i} 20 20)"/>`;
  }
  return `<svg viewBox="0 0 40 40" aria-hidden="true">${petals}<circle cx="20" cy="20" r="4.2" fill="${s.center}"/></svg>`;
}

function initPetals() {
  const layer = document.getElementById('petal-layer');
  if (!layer) return;


  const types = ['heart', 'jasmine', 'heart', 'rose', 'heart', 'jasmine'];
  const count = window.innerWidth < 640 ? 16 : 30;
  layer.innerHTML = '';

  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('span');
    const size = 18 + Math.random() * 18;
    const duration = 9 + Math.random() * 9;

    el.className = 'petal';
    el.innerHTML = flowerSVG(types[i % types.length]);
    el.style.left = `${Math.random() * 100}%`;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${-Math.random() * duration}s`;
    el.style.setProperty('--drift', `${(Math.random() - 0.5) * 140}px`);

    const svg = el.firstElementChild;
    svg.style.animationDuration = `${2.5 + Math.random() * 3}s`;
    svg.style.animationDelay = `${-Math.random() * 3}s`;

    layer.appendChild(el);
  }
}

// ==========================================================================
// SVG ART INJECTION & REVEAL OBSERVER
// ==========================================================================
function injectStaticArt() {
  const archSlot = document.getElementById('opening-arch-slot');
  if (archSlot) archSlot.innerHTML = templeArchSVG();

  const leftLamp = document.getElementById('lamp-left-slot');
  if (leftLamp) leftLamp.innerHTML = brassLampSVG('left');

  const rightLamp = document.getElementById('lamp-right-slot');
  if (rightLamp) rightLamp.innerHTML = brassLampSVG('right');

  const toranamSlot = document.getElementById('toranam-header-slot');
  if (toranamSlot) toranamSlot.innerHTML = toranamHeaderSVG();

  const handsSlot = document.getElementById('reaching-hands-slot');
  if (handsSlot) handsSlot.innerHTML = reachingHandsSVG();

  const fcLeft = document.getElementById('floral-corner-left');
  if (fcLeft) fcLeft.innerHTML = floralCornerSVG();

  const fcRight = document.getElementById('floral-corner-right');
  if (fcRight) fcRight.innerHTML = floralCornerSVG();

  const heroFcLeft = document.getElementById('hero-floral-left');
  if (heroFcLeft) heroFcLeft.innerHTML = floralCornerSVG();

  const heroFcRight = document.getElementById('hero-floral-right');
  if (heroFcRight) heroFcRight.innerHTML = floralCornerSVG();

  const omVinayagarSlot = document.getElementById('om-vinayagar-slot');
  if (omVinayagarSlot) omVinayagarSlot.innerHTML = omVinayagarSVG();

  const venueMahalSlot = document.getElementById('venue-mahal-slot');
  if (venueMahalSlot) venueMahalSlot.innerHTML = mahalVenueSVG();

  document.querySelectorAll('[data-kolam]').forEach((el) => {
    el.innerHTML = kolamDividerSVG();
  });
}

let revealObserver = null;
let timelineObserver = null;
function setupRevealObserver() {
  if (revealObserver) revealObserver.disconnect();
  if (timelineObserver) timelineObserver.disconnect();

  const timeline = document.getElementById('events-timeline');
  const timelineItems = timeline ? Array.from(timeline.querySelectorAll('.timeline-item.reveal')) : [];
  const otherEls = Array.from(document.querySelectorAll('.reveal')).filter(
    (el) => !el.classList.contains('timeline-item')
  );

  if (!('IntersectionObserver' in window)) {
    otherEls.forEach((el) => el.classList.add('is-visible'));
    timelineItems.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );
  otherEls.forEach((el) => revealObserver.observe(el));

  if (timeline && timelineItems.length) {
    timelineObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            timelineItems.forEach((item, idx) => {
              setTimeout(() => item.classList.add('is-visible'), idx * 190);
            });
            timelineObserver.disconnect();
          }
        }
      },
      { threshold: 0.1 }
    );
    timelineObserver.observe(timeline);
  }
}

function burstSparkles(x, y) {
  const layer = document.getElementById('fx-layer');
  if (!layer) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const colors = ['#F4B8C4', '#B5445A', '#E7C66E', '#FFFDFB', '#8AA882'];
  for (let i = 0; i < 26; i += 1) {
    const s = document.createElement('div');
    s.className = 'spark';
    const angle = Math.random() * Math.PI * 2;
    const dist = 55 + Math.random() * 135;
    s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    s.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.background = colors[i % colors.length];
    layer.appendChild(s);
    setTimeout(() => s.remove(), 980);
  }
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

    ctx.fillStyle = '#7A283A';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ SCRATCH HERE TO REVEAL THE DATE ✨', w / 2, h / 2 - 10);

    ctx.fillStyle = '#B5445A';
    ctx.font = 'italic 14px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Swipe or drag across the gold foil', w / 2, h / 2 + 14);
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
// CONFIG HYDRATION & RENDERING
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
    titleEl.innerHTML = `<span>${escapeHtml(cfg.groomName)}</span><em class="script-amp">&amp;</em><span>${escapeHtml(cfg.brideName)}</span>`;
  }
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
  startCountdown(cfg.weddingDateISO || '2027-02-25T09:30:00+05:30');
}

function renderEvents(events) {
  const container = document.getElementById('events-timeline');
  if (!container) return;

  container.innerHTML = events
    .map((ev, index) => {
      const isFeatured = Boolean(ev.featured || ev.id === 'muhurtham');
      return `
      <article class="timeline-item ${isFeatured ? 'featured' : ''} reveal">
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="event-card cute-white-card">
          <div class="event-card-inner cute-event-inner">
            <div class="event-illustration">${eventIllustrationSVG(ev.id)}</div>
            <div class="event-content">
              <span class="event-badge">${isFeatured ? 'Main Wedding Ceremony · Subha Muhurtham' : `Event ${index + 1}`}</span>
              <h3 class="event-title">${escapeHtml(ev.name)}</h3>
              <p class="event-subtitle">${escapeHtml(ev.subtitle)}</p>
              <div class="event-datetime">
                <span>📅 ${escapeHtml(ev.date)}</span>
                <span>🕒 ${escapeHtml(ev.time)} IST</span>
              </div>
              <p class="event-desc">${escapeHtml(ev.description)}</p>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join('');

  setupRevealObserver();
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
    if (sEl) {
      sEl.textContent = pad(seconds);
      sEl.classList.remove('tick');
      void sEl.offsetWidth;
      sEl.classList.add('tick');
    }
  };

  update();
  state.countdownTimer = setInterval(update, 1000);
}

// ==========================================================================
// BACKGROUND MUSIC CONTROLLER (No Forced Autoplay)
// ==========================================================================
function syncMusicSource(music) {
  const audio = document.getElementById('bg-audio');
  if (!audio || !music?.audioUrl) return;
  const currentSrc = audio.getAttribute('src');
  if (currentSrc !== music.audioUrl) {
    const wasPlaying = !audio.paused;
    audio.setAttribute('src', music.audioUrl);
    audio.load();
    if (wasPlaying) {
      audio.play().catch(() => updateMusicUI(false));
    }
  }
}

function updateMusicUI(playing) {
  state.isPlayingMusic = playing;
  const btn = document.getElementById('music-toggle-btn');
  const iconPlay = document.getElementById('music-icon-play');
  const iconPause = document.getElementById('music-icon-pause');
  const label = document.getElementById('music-btn-label');

  btn?.classList.toggle('playing', playing);
  btn?.setAttribute('aria-pressed', String(playing));
  btn?.setAttribute('aria-label', playing ? 'Pause traditional wedding music' : 'Play traditional wedding music');
  iconPlay?.classList.toggle('hidden', playing);
  iconPause?.classList.toggle('hidden', !playing);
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

  audio.addEventListener('play', () => updateMusicUI(true));
  audio.addEventListener('pause', () => updateMusicUI(false));
  audio.addEventListener('error', () => {
    updateMusicUI(false);
    showMusicTooltip('Unable to load audio file.');
  });

  btn.addEventListener('click', async () => {
    const title = state.config?.music?.title || 'Mangala Vadyam · Bansuri & Santoor Melody';
    if (audio.paused) {
      try {
        await audio.play();
        showMusicTooltip(`Playing: ${title}`);
      } catch {
        updateMusicUI(false);
        showMusicTooltip('Tap again to enable sound.');
      }
    } else {
      audio.pause();
      showMusicTooltip('Music paused');
    }
  });
}

// ==========================================================================
// GALLERY: SINGLE MULTI-PHOTO AUTO-TRANSITIONING CAROUSEL + LIGHTBOX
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
      caption: p.caption || `Dinesh & Vaishnavi · Moment ${idx + 1}`,
    }));
  }
  return EMPTY_GALLERY_FRAMES;
}

function getVisibleCardsCount() {
  return 1;
}

function renderGallery() {
  const track = document.getElementById('multi-carousel-track');
  const dots = document.getElementById('spotlight-dots');
  if (!track || !dots) return;

  const items = getGalleryItems();
  const visibleCount = getVisibleCardsCount();
  const maxStart = Math.max(0, items.length - visibleCount);
  if (state.spotlightIndex > maxStart) state.spotlightIndex = 0;

  track.innerHTML = items
    .map((item, idx) => {
      if (item.isPlaceholder) {
        return `
        <button type="button" class="carousel-slide-card" data-slide-idx="${idx}" aria-label="${escapeHtml(item.title)}">
          <div class="empty-placeholder-stage">
            <div class="empty-frame-ring">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6">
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
        <span class="slide-bg" style="background-image:url('${escapeHtml(item.url)}')" aria-hidden="true"></span>
        <img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
        ${item.caption ? `<div class="spotlight-caption-bar">${escapeHtml(item.caption)}</div>` : ''}
      </button>`;
    })
    .join('');

  const pageCount = maxStart + 1;
  dots.innerHTML = Array.from({ length: pageCount })
    .map(
      (_, idx) =>
        `<button type="button" class="spotlight-dot ${idx === state.spotlightIndex ? 'active' : ''}" data-dot-idx="${idx}" aria-label="View gallery group ${idx + 1}"></button>`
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
  const maxStart = Math.max(0, items.length - getVisibleCardsCount());
  if (maxStart === 0) {
    state.spotlightIndex = 0;
  } else {
    state.spotlightIndex = (nextIdx + (maxStart + 1)) % (maxStart + 1);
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
  window.addEventListener('resize', () => {
    renderGallery();
  });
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
      <div class="empty-placeholder-stage lightbox-placeholder-box">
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
// RSVP FORM (/rsvp) & SEPARATE CONFIRMATION PAGE (/confirmed)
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
      ${info.message ? `<div><strong>Your Message:</strong> “${escapeHtml(info.message)}”</div>` : ''}
    `;
  }
}

// ==========================================================================
// ROUTING & OPENING SCREEN TRANSITION
// ==========================================================================
function setActiveView(viewName) {
  const opening = document.getElementById('opening-screen');
  const curtainLeft = document.getElementById('curtain-left');
  const curtainRight = document.getElementById('curtain-right');
  const main = document.getElementById('main-invitation');
  const rsvpPage = document.getElementById('rsvp-page');
  const confirmed = document.getElementById('confirmed-page');
  const admin = document.getElementById('admin-page');

  opening?.classList.add('hidden');
  curtainLeft?.classList.add('hidden');
  curtainRight?.classList.add('hidden');
  main?.classList.add('hidden');
  rsvpPage?.classList.add('hidden');
  confirmed?.classList.add('hidden');
  admin?.classList.add('hidden');
  document.body.classList.remove('curtain-locked');

  if (viewName === 'opening') {
    // Keep main invitation rendered underneath the closed curtains for zero-snap reveal
    main?.classList.remove('hidden');
    opening?.classList.remove('hidden', 'is-leaving');
    curtainLeft?.classList.remove('hidden', 'open');
    curtainRight?.classList.remove('hidden', 'open');
    document.body.classList.add('curtain-locked');
    setupRevealObserver();
    requestAnimationFrame(() => {
      initScratchDate();
      applyCarouselTransform();
    });
  } else if (viewName === 'main') {
    main?.classList.remove('hidden');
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
      burstSparkles(window.innerWidth * 0.25, window.innerHeight * 0.42);
      burstSparkles(window.innerWidth * 0.75, window.innerHeight * 0.42);
    }, 260);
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
    const opened = sessionStorage.getItem('dv_opened') === '1';
    setActiveView(opened ? 'main' : 'opening');
  }
}

function initNavigation() {
  const openBtn = document.getElementById('open-invitation-btn');
  const sealBtn = document.getElementById('seal-medallion-btn');
  const opening = document.getElementById('opening-screen');
  const curtainLeft = document.getElementById('curtain-left');
  const curtainRight = document.getElementById('curtain-right');

  let openingTriggered = false;
  function triggerCurtainOpen(sourceEl) {
    if (openingTriggered) return;
    openingTriggered = true;
    sessionStorage.setItem('dv_opened', '1');

    const anchor = (sourceEl || sealBtn || openBtn)?.getBoundingClientRect();
    if (anchor) {
      burstSparkles(anchor.left + anchor.width / 2, anchor.top + anchor.height / 2);
    }
    setTimeout(() => burstSparkles(window.innerWidth * 0.28, window.innerHeight * 0.36), 200);
    setTimeout(() => burstSparkles(window.innerWidth * 0.72, window.innerHeight * 0.32), 400);

    opening?.classList.add('is-leaving');
    curtainLeft?.classList.add('open');
    curtainRight?.classList.add('open');
    document.body.classList.remove('curtain-locked');
    window.scrollTo({ top: 0, behavior: 'auto' });

    setTimeout(() => {
      opening?.classList.add('hidden');
      curtainLeft?.classList.add('hidden');
      curtainRight?.classList.add('hidden');
    }, 850);
  }

  openBtn?.addEventListener('click', () => triggerCurtainOpen(openBtn));
  sealBtn?.addEventListener('click', () => triggerCurtainOpen(sealBtn));

  const navLinks = document.getElementById('nav-links');
  const menuBtn = document.getElementById('mobile-menu-btn');

  menuBtn?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  document.querySelectorAll('[data-scroll-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-scroll-target');
      const target = document.getElementById(targetId);
      navLinks?.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll('[data-route]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const route = link.getAttribute('data-route');
      if (route) navigateTo(route);
    });
  });

  document.getElementById('rsvp-back-btn')?.addEventListener('click', () => {
    sessionStorage.setItem('dv_opened', '1');
    navigateTo('/');
  });

  document.getElementById('back-to-invitation-btn')?.addEventListener('click', () => {
    sessionStorage.setItem('dv_opened', '1');
    navigateTo('/');
  });

  document.getElementById('admin-back-btn')?.addEventListener('click', () => {
    sessionStorage.setItem('dv_opened', '1');
    navigateTo('/');
  });

  document.getElementById('copy-address-btn')?.addEventListener('click', async () => {
    const cfg = state.config;
    const text = cfg?.venue
      ? `${cfg.venue.name}, ${cfg.venue.addressLines.join(' ')}`
      : 'Aishwaryaa Mahal A/C, 1/1180, Aishwaryaa Mahal Building, CSI Church, Alagar Kovil Main Rd, near RC School, opposite Kadachanendhal, Madurai, Tamil Nadu 625104';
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
      // Ignore clipboard permission errors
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
    if (curMusic) curMusic.textContent = cfg.music?.title || 'Mangala Vadyam · Bansuri & Santoor Melody';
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
        <td>${escapeHtml(r.contact_number || '—')}</td>
        <td><span class="${r.attending === 'yes' ? 'badge-yes' : 'badge-no'}">${r.attending === 'yes' ? 'Yes, happily!' : 'Unable'}</span></td>
        <td>${r.attending === 'yes' ? escapeHtml(r.guest_count) : '0'}</td>
        <td>${escapeHtml(r.message || '—')}</td>
        <td>${escapeHtml(new Date(r.created_at).toLocaleDateString())}</td>
        <td><button type="button" class="btn-delete-sm" data-delete-rsvp="${r.id}">Remove</button></td>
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
        <div class="admin-photo-item-body">
          <span>${escapeHtml(p.caption || 'Untitled Moment')}</span>
          <button type="button" class="btn-delete-sm" data-delete-photo="${p.id}">Delete Photo</button>
        </div>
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
      if (curMusic) curMusic.textContent = 'Mangala Vadyam · Bansuri & Santoor Melody';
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
// SCROLL-DRIVEN TIMELINE VINE + SAVE TO CALENDAR (.ICS)
// ==========================================================================
function initTimelineScrollProgress() {
  const shell = document.querySelector('.timeline-shell');
  const fill = document.getElementById('timeline-progress-fill');
  if (!shell || !fill) return;

  const updateLine = () => {
    const rect = shell.getBoundingClientRect();
    const viewH = window.innerHeight || 800;
    const progress = Math.min(1, Math.max(0, (viewH * 0.65 - rect.top) / Math.max(rect.height, 1)));
    fill.style.transform = `scaleY(${progress.toFixed(3)})`;
  };

  window.addEventListener('scroll', updateLine, { passive: true });
  window.addEventListener('resize', updateLine);
  updateLine();
}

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
      'LOCATION:Aishwaryaa Mahal A/C\\, Alagar Kovil Main Rd\\, Madurai\\, Tamil Nadu 625104',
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
  initMusicControls();
  initNavigation();
  initSpotlightControls();
  initLightbox();
  initRsvpForm();
  initAdminPortal();
  initTimelineScrollProgress();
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
