/* ==========================================================================
   PlayStation Classics — Clean, Zero-Scroll Real-Asset 10-Foot Console Engine
   - Frame 1: Bespoke PS1–PS4 cards + era-reactive animated Canvas backdrops
   - Frame 2: PS1 Library (8 full-res real jewel-case covers, 4x2 no-scroll fit)
   - Frame 3: Bust-A-Groove 2 Detail (2 real screenshots + exact-fit cover art)
   ========================================================================== */

(() => {
  'use strict';

  const CONSOLES = [
    {
      id: 'ps1',
      name: 'PlayStation®',
      shortName: 'PS1',
      year: '1994',
      caption: 'PlayStation® (1994) — Press ✕ to browse PS1 Classics',
      hasLibrary: true,
      cardImg: 'assets/ps-classics/console_ps1.jpg',
      bannerImg: 'assets/ps-classics/ps1_hardware_banner.jpg',
      nativeRes: '240p → 1080p',
    },
    {
      id: 'ps2',
      name: 'PlayStation® 2',
      shortName: 'PS2',
      year: '2000',
      caption: 'PlayStation® 2 (2000) — Live era backdrop preview',
      hasLibrary: false,
      cardImg: 'assets/ps-classics/console_ps2.jpg',
      bannerImg: 'assets/ps-classics/console_ps2.jpg',
      nativeRes: '480i → 1440p',
    },
    {
      id: 'ps3',
      name: 'PlayStation® 3',
      shortName: 'PS3',
      year: '2006',
      caption: 'PlayStation® 3 (2006) — Live XMB wave backdrop preview',
      hasLibrary: false,
      cardImg: 'assets/ps-classics/console_ps3.jpg',
      bannerImg: 'assets/ps-classics/console_ps3.jpg',
      nativeRes: '720p → 4K',
    },
    {
      id: 'ps4',
      name: 'PlayStation® 4',
      shortName: 'PS4',
      year: '2013',
      caption: 'PlayStation® 4 (2013) — Live PlayStation blue backdrop preview',
      hasLibrary: false,
      cardImg: 'assets/ps-classics/console_ps4.jpg',
      bannerImg: 'assets/ps-classics/console_ps4.jpg',
      nativeRes: '1080p → 4K60',
    },
  ];

  // The 8 crisp full-resolution (218x218) PS1 jewel-case covers from Rick's Frame 2 grid
  const GAMES = [
    {
      id: 'bust-a-groove-2',
      title: 'Bust-A-Groove 2',
      year: 1999,
      genre: 'Rhythm',
      players: '1–2P',
      esrb: 'E',
      publisher: 'Enix / Metro Corporation',
      cover: 'assets/ps-classics/cover_bust_a_groove_2.jpg',
      detailCover: 'assets/ps-classics/bag2_cover_hi.jpg',
      hasDetailFlow: true,
      pitch:
        'Competitive 1v1 rhythm-dance battle with signature Jammer attacks, Fever Time combos, and an iconic late-90s soundtrack.',
      description:
        'Step back onto the dance floor in this cult-classic PlayStation rhythm fighter. Match directional beats on the fourth measure to chain combo tiers, unleash character-specific Jammer attacks to disrupt your rival, and build Fever Time multipliers across vibrant low-poly stages with dancers like Shorty, Kitty-N, Strike, and Hiro.',
      copyright:
        '© 1999 Enix Corporation / Metro Corporation. PlayStation marks are trademarks of Sony Interactive Entertainment Inc. Non-commercial UX portfolio concept.',
      slides: [
        {
          src: 'assets/ps-classics/bag2_slide1_gameplay.jpg',
          alt: 'Bust-A-Groove 2 live rhythm battle gameplay',
        },
        {
          src: 'assets/ps-classics/bag2_slide2_charsel.jpg',
          alt: 'Bust-A-Groove 2 character select screen with Kitty-N and Strike',
        },
      ],
    },
    {
      id: 'crash-3',
      title: 'Crash Bandicoot 3: Warped',
      year: 1998,
      genre: 'Platformer',
      players: '1P',
      esrb: 'E',
      publisher: 'Naughty Dog / Sony Computer Entertainment',
      cover: 'assets/ps-classics/cover_crash_3.jpg',
      hasDetailFlow: false,
      pitch:
        'Time-traveling 3D platforming through medieval castles, prehistoric swamps, and motorcycle highways with Crash and Coco.',
    },
    {
      id: 'digimon-world-2',
      title: 'Digimon World 2',
      year: 2000,
      genre: 'RPG',
      players: '1P',
      esrb: 'E',
      publisher: 'BEC / Bandai',
      cover: 'assets/ps-classics/cover_digimon_world_2.jpg',
      hasDetailFlow: false,
      pitch:
        'Turn-based 3v3 dungeon crawler piloting the Digi-Beetle across shifting Domains with DNA Digivolution.',
    },
    {
      id: 'dino-crisis',
      title: 'Dino Crisis',
      year: 1999,
      genre: 'Horror',
      players: '1P',
      esrb: 'M',
      publisher: 'Capcom',
      cover: 'assets/ps-classics/cover_dino_crisis.jpg',
      hasDetailFlow: false,
      pitch:
        'High-tension panic horror from Shinji Mikami—outsmart relentless Velociraptors across Ibis Island in real-time 3D.',
    },
    {
      id: 'dragon-ball-gt',
      title: 'Dragon Ball GT: Final Bout',
      year: 1997,
      genre: 'Fighting',
      players: '1–2P',
      esrb: 'T',
      publisher: 'TOSE / Bandai',
      cover: 'assets/ps-classics/cover_dragon_ball_gt.jpg',
      hasDetailFlow: false,
      pitch:
        '3D polygon anime arena fighter featuring beam-struggle clashes, meteor combos, and Super Saiyan 4 Goku.',
    },
    {
      id: 'gran-turismo-2',
      title: 'Gran Turismo 2',
      year: 1999,
      genre: 'Racing',
      players: '1–2P',
      esrb: 'E',
      publisher: 'Polyphony Digital / SCE',
      cover: 'assets/ps-classics/cover_gran_turismo_2.jpg',
      hasDetailFlow: false,
      pitch:
        'The landmark 650-car Real Driving Simulator spanning street tuning, rally dirt circuits, and endurance championships.',
    },
    {
      id: 'gundam-ba2',
      title: 'Gundam Battle Assault 2',
      year: 2002,
      genre: 'Fighting',
      players: '1–2P',
      esrb: 'T',
      publisher: 'Natsume / Bandai',
      cover: 'assets/ps-classics/cover_gundam_ba2.jpg',
      hasDetailFlow: false,
      pitch:
        'Heavyweight 2D sprite mecha fighting uniting Mobile Suit Gundam, G Gundam, and Gundam Wing with Mega Specials.',
    },
    {
      id: 'jet-moto',
      title: 'Jet Moto',
      year: 1996,
      genre: 'Racing',
      players: '1–2P',
      esrb: 'K-A',
      publisher: 'SingleTrac / SCE',
      cover: 'assets/ps-classics/cover_jet_moto.jpg',
      hasDetailFlow: false,
      pitch:
        'High-speed hoverbike racing over waves, canyons, and icebergs using magnetic grapple hooks around hairpin turns.',
    },
  ];

  // =========================================================================
  // State
  // =========================================================================
  const state = {
    tab: 'consoles',
    view: 'consoles', // 'consoles' | 'library' | 'detail' | 'home' | 'favorites'
    activeEra: 'ps1',
    slideIndex: 0,
    focusIndex: 0,
    favorites: new Set(['bust-a-groove-2', 'crash-3', 'dino-crisis', 'gran-turismo-2']),
    saveStates: {
      'bust-a-groove-2': ['Stage 3 · 04:12', 'Boss · Kitty-N', null],
    },
    crtEnabled: false,
    aspectRatio: '4:3',
    audioEnabled: true,
    searchOpen: false,
    emuOpen: false,
  };

  // =========================================================================
  // Toast Helper
  // =========================================================================
  let toastTimer = null;
  function showToast(message, actionLabel = null, onAction = null) {
    let el = document.getElementById('pscToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pscToast';
      el.className = 'psc-toast';
      el.setAttribute('role', 'status');
      viewport.appendChild(el);
    }
    el.innerHTML = `<span>${message}</span>${
      actionLabel ? `<button type="button" class="psc-toast-action">${actionLabel}</button>` : ''
    }`;
    if (actionLabel && onAction) {
      el.querySelector('.psc-toast-action').addEventListener('click', () => {
        el.classList.remove('is-visible');
        onAction();
      });
    }
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3600);
  }

  // =========================================================================
  // Subtle PlayStation-Inspired Web Audio UI Chimes
  // =========================================================================
  let audioCtx = null;
  function playChime(kind) {
    if (!state.audioEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (kind === 'move') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.045);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (kind === 'select') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (kind === 'back') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.09);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
        osc.start(now);
        osc.stop(now + 0.12);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(680, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.065);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.09);
      }
    } catch {
      // Safe no-op before user gesture
    }
  }

  // =========================================================================
  // Era-Reactive Animated Background Canvas (PS1, PS2, PS3, PS4)
  // =========================================================================
  const canvas = document.getElementById('pscBgCanvas');
  const ctx = canvas.getContext('2d');

  const ERA_PALETTES = {
    ps1: { top: [16, 18, 24], bot: [30, 32, 40] },
    ps2: { top: [4, 12, 40], bot: [16, 48, 134] },
    ps3: { top: [22, 4, 30], bot: [66, 14, 60] },
    ps4: { top: [0, 38, 112], bot: [0, 92, 196] },
  };

  let curTop = [...ERA_PALETTES.ps1.top];
  let curBot = [...ERA_PALETTES.ps1.bot];
  const particles = Array.from({ length: 36 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 1.2 + (i % 3) * 0.9,
    speed: 0.00022 + (i % 5) * 0.0001,
    phase: i * 0.7,
  }));

  function lerpColor(cur, target, t) {
    for (let i = 0; i < 3; i++) cur[i] += (target[i] - cur[i]) * t;
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(320, Math.floor(rect.width * dpr));
    canvas.height = Math.max(180, Math.floor(rect.height * dpr));
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let animTime = 0;
  function renderBackground() {
    animTime += 0.016;
    const w = canvas.width;
    const h = canvas.height;
    const target = ERA_PALETTES[state.activeEra] || ERA_PALETTES.ps4;
    lerpColor(curTop, target.top, 0.07);
    lerpColor(curBot, target.bot, 0.07);

    const grad = ctx.createLinearGradient(0, 0, w * 0.35, h);
    grad.addColorStop(0, `rgb(${curTop[0] | 0}, ${curTop[1] | 0}, ${curTop[2] | 0})`);
    grad.addColorStop(1, `rgb(${curBot[0] | 0}, ${curBot[1] | 0}, ${curBot[2] | 0})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (state.activeEra === 'ps1') {
      ctx.save();
      ctx.translate(w * 0.5, h * 0.52);
      ctx.rotate(Math.sin(animTime * 0.35) * 0.14);
      const sz = Math.min(w, h) * 0.38;
      const pGrad = ctx.createLinearGradient(-sz, -sz, sz, sz);
      pGrad.addColorStop(0, 'rgba(251, 191, 36, 0.14)');
      pGrad.addColorStop(0.5, 'rgba(239, 68, 68, 0.09)');
      pGrad.addColorStop(1, 'rgba(59, 130, 246, 0.14)');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.moveTo(0, -sz);
      ctx.lineTo(sz * 0.9, 0);
      ctx.lineTo(0, sz);
      ctx.lineTo(-sz * 0.9, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (state.activeEra === 'ps2') {
      ctx.save();
      for (let i = 0; i < 12; i++) {
        const bx = ((i + 0.5) / 12) * w;
        const bh = h * (0.22 + 0.15 * Math.sin(animTime * 0.7 + i * 0.9));
        const bw = w * 0.034;
        const by = h * 0.54 - bh * 0.5 + Math.cos(animTime * 0.5 + i) * 16;
        const colGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
        colGrad.addColorStop(0, 'rgba(147, 197, 253, 0.22)');
        colGrad.addColorStop(1, 'rgba(30, 64, 175, 0.04)');
        ctx.fillStyle = colGrad;
        ctx.fillRect(bx - bw / 2, by, bw, bh);
      }
      for (let k = 0; k < 7; k++) {
        const angle = animTime * (0.45 + k * 0.06) + k * 0.9;
        const ox = w * 0.5 + Math.cos(angle) * w * 0.24;
        const oy = h * 0.5 + Math.sin(angle * 1.3) * h * 0.22;
        const orb = ctx.createRadialGradient(ox, oy, 0, ox, oy, 24);
        orb.addColorStop(0, 'rgba(191, 219, 254, 0.72)');
        orb.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = orb;
        ctx.beginPath();
        ctx.arc(ox, oy, 24, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (state.activeEra === 'ps3') {
      ctx.save();
      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        const baseY = h * (0.44 + r * 0.09);
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= w; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.0045 + animTime * (0.7 + r * 0.22) + r * 1.5) * (h * 0.075);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        const wGrad = ctx.createLinearGradient(0, baseY - 60, 0, baseY + 180);
        wGrad.addColorStop(0, `rgba(244, 180, 255, ${0.14 - r * 0.03})`);
        wGrad.addColorStop(1, 'rgba(20, 4, 28, 0)');
        ctx.fillStyle = wGrad;
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 225, 255, ${0.3 - r * 0.08})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();
    } else {
      ctx.save();
      for (let r = 0; r < 2; r++) {
        ctx.beginPath();
        const baseY = h * (0.48 + r * 0.14);
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= w; x += 28) {
          const y =
            baseY +
            Math.sin(x * 0.0038 + animTime * (0.55 + r * 0.2) + r * 2.1) * (h * 0.09);
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(147, 197, 253, ${0.26 - r * 0.08})`;
        ctx.lineWidth = 22 - r * 8;
        ctx.stroke();
      }
      ctx.restore();
    }

    const moteAlpha = state.activeEra === 'ps1' ? 0.16 : 0.38;
    ctx.fillStyle = `rgba(224, 242, 254, ${moteAlpha})`;
    for (const p of particles) {
      p.y -= p.speed;
      if (p.y < -0.02) p.y = 1.02;
      const px = (p.x + Math.sin(animTime * 0.4 + p.phase) * 0.015) * w;
      const py = p.y * h;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(renderBackground);
  }
  requestAnimationFrame(renderBackground);

  // =========================================================================
  // DOM Refs & Helpers
  // =========================================================================
  const viewport = document.getElementById('pscViewport');
  const stage = document.getElementById('pscStage');
  const favBadge = document.getElementById('pscFavBadge');
  const legendContext = document.getElementById('pscLegendContext');
  const searchModal = document.getElementById('pscSearchModal');
  const searchInput = document.getElementById('pscSearchInput');
  const searchResults = document.getElementById('pscSearchResults');
  const emuModal = document.getElementById('pscEmuModal');
  const emuScreen = document.getElementById('pscEmuScreen');
  const emuImg = document.getElementById('pscEmuImg');
  const emuTitle = document.getElementById('pscEmuTitle');
  const emuStatus = document.getElementById('pscEmuStatus');
  const emuCrtBtn = document.getElementById('emuCrtBtn');
  const emuRatioBtn = document.getElementById('emuRatioBtn');
  const saveSlotsEl = document.getElementById('pscSaveSlots');

  function getConsole(id) {
    return CONSOLES.find((c) => c.id === id) || CONSOLES[0];
  }

  function getGame(id) {
    return GAMES.find((g) => g.id === id) || GAMES[0];
  }

  function syncToolbarPills() {
    favBadge.textContent = `(${state.favorites.size})`;
    document.querySelectorAll('.psc-tab-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-tab') === state.tab);
    });
    document.querySelectorAll('.psc-mode-btn').forEach((btn) => {
      const jump = btn.getAttribute('data-jump');
      const isActive =
        (jump === 'consoles' && state.view === 'consoles') ||
        (jump === 'ps1-library' && state.view === 'library') ||
        (jump === 'bag2-detail' && state.view === 'detail');
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function updateLegend() {
    if (state.view === 'consoles') {
      legendContext.innerHTML = `
        <span class="psc-key"><span class="psc-sym cross">✕</span> Open PlayStation®</span>
        <span class="psc-key"><span class="psc-sym triangle">△</span> Search</span>
      `;
    } else if (state.view === 'library') {
      legendContext.innerHTML = `
        <span class="psc-key"><span class="psc-sym cross">✕</span> Open Bust-A-Groove 2</span>
        <span class="psc-key"><span class="psc-sym circle">○</span> Back</span>
        <span class="psc-key"><span class="psc-sym square">□</span> Favorite</span>
      `;
    } else if (state.view === 'detail') {
      legendContext.innerHTML = `
        <span class="psc-key"><span class="psc-sym cross">✕</span> Play Classic</span>
        <span class="psc-key"><span class="psc-sym circle">○</span> Back to PS1</span>
        <span class="psc-key"><span class="psc-sym square">□</span> Favorite</span>
      `;
    } else {
      legendContext.innerHTML = `
        <span class="psc-key"><span class="psc-sym cross">✕</span> Open</span>
        <span class="psc-key"><span class="psc-sym square">□</span> Favorite</span>
      `;
    }
  }

  // =========================================================================
  // FRAME 1: Consoles Hub (Calm, Zero-Scroll 2x2 Grid — Pure Artwork)
  // =========================================================================
  function renderConsolesHub() {
    const focused = CONSOLES[state.focusIndex] || CONSOLES[0];
    state.activeEra = focused.id;

    stage.innerHTML = `
      <div class="psc-hub-wrap">
        <div class="psc-console-grid" role="grid" aria-label="Select PlayStation console">
          ${CONSOLES.map((c, idx) => {
            const isFoc = idx === state.focusIndex;
            return `
              <button
                type="button"
                class="psc-console-card psc-focusable ${isFoc ? 'is-focused' : ''}"
                data-console-id="${c.id}"
                data-index="${idx}"
                aria-label="${c.name} (${c.year})"
              >
                <img src="${c.cardImg}" alt="${c.name} hardware icon" />
              </button>
            `;
          }).join('')}
        </div>
        <div id="pscHubCaption" class="psc-hub-caption">
          <strong>${focused.name}</strong> (${focused.year}) — ${focused.hasLibrary ? 'Press ✕ to browse PS1 Classics' : 'Live animated era backdrop'}
        </div>
      </div>
    `;

    stage.querySelectorAll('.psc-console-card').forEach((card) => {
      const idx = Number(card.getAttribute('data-index'));
      const cId = card.getAttribute('data-console-id');
      card.addEventListener('mouseenter', () => {
        if (state.focusIndex !== idx) {
          state.focusIndex = idx;
          playChime('move');
          updateConsoleHubFocus();
        }
      });
      card.addEventListener('click', () => activateConsoleTile(cId));
    });
  }

  function updateConsoleHubFocus() {
    const focused = CONSOLES[state.focusIndex] || CONSOLES[0];
    state.activeEra = focused.id;
    const cap = document.getElementById('pscHubCaption');
    if (cap) {
      cap.innerHTML = `<strong>${focused.name}</strong> (${focused.year}) — ${focused.hasLibrary ? 'Press ✕ to browse PS1 Classics' : 'Live animated era backdrop'}`;
    }
    stage.querySelectorAll('.psc-console-card').forEach((card, idx) => {
      card.classList.toggle('is-focused', idx === state.focusIndex);
    });
  }

  function activateConsoleTile(consoleId) {
    const c = getConsole(consoleId);
    if (c.hasLibrary) {
      playChime('select');
      openPs1Library();
      return;
    }
    playChime('move');
    state.activeEra = c.id;
    showToast(
      `${c.name} era backdrop active — PlayStation® holds the real cover library in this flow.`,
      'Open PS1 →',
      () => openPs1Library(),
    );
  }

  // =========================================================================
  // FRAME 2: PS1 Library (Zero-Scroll Hero + 4x2 Real Jewel-Case Grid)
  // =========================================================================
  function renderLibHeroInner(game) {
    return `
      <div class="psc-lib-hero-copy">
        <div class="psc-lib-kicker">
          <button id="btnLibBack" type="button" class="psc-back-pill">○ Consoles</button>
          <span>PlayStation® · ${game.year} · ${game.genre} · ${game.players} · ESRB ${game.esrb}</span>
        </div>
        <h2>${game.title}</h2>
        <p class="psc-lib-hero-pitch">${game.pitch}</p>
        <div class="psc-lib-hero-hint">
          ${game.hasDetailFlow ? 'Press ✕ to open Frame 3 Slideshow &amp; Details →' : 'Highlight Bust-A-Groove 2 to open the full Frame 3 slideshow'}
        </div>
      </div>
      <div class="psc-lib-hero-hw">
        <img src="assets/ps-classics/ps1_hardware_banner.jpg" alt="PlayStation hardware" />
      </div>
    `;
  }

  function renderLibraryView() {
    state.activeEra = 'ps1';
    if (state.focusIndex >= GAMES.length) state.focusIndex = 0;
    const focusedGame = GAMES[state.focusIndex];

    stage.innerHTML = `
      <div class="psc-lib-wrap">
        <div class="psc-lib-hero" id="pscLibHero">
          ${renderLibHeroInner(focusedGame)}
        </div>

        <div class="psc-game-grid" role="grid" aria-label="PlayStation classics library">
          ${GAMES.map((g, idx) => {
            const isFoc = idx === state.focusIndex;
            const isFav = state.favorites.has(g.id);
            return `
              <button
                type="button"
                class="psc-game-card psc-focusable ${isFoc ? 'is-focused' : ''}"
                data-game-id="${g.id}"
                data-index="${idx}"
                aria-label="${g.title}, ${g.year}, ${g.genre}"
              >
                <div class="psc-game-card-body">
                  <div class="psc-game-card-title">${g.title}</div>
                  <div class="psc-game-card-meta">
                    <span>${g.year} · ${g.genre}</span>
                    ${isFav ? '<span class="psc-game-card-star" aria-label="Favorited">★</span>' : ''}
                  </div>
                </div>
                <div class="psc-game-card-art">
                  <img src="${g.cover}" alt="${g.title} cover art" />
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    bindLibraryBack();
    stage.querySelectorAll('.psc-game-card').forEach((card) => {
      const idx = Number(card.getAttribute('data-index'));
      const gId = card.getAttribute('data-game-id');
      card.addEventListener('mouseenter', () => {
        if (state.focusIndex !== idx) {
          state.focusIndex = idx;
          playChime('move');
          updateLibraryFocus();
        }
      });
      card.addEventListener('click', () => activateGameCard(gId));
    });
  }

  function bindLibraryBack() {
    const backBtn = document.getElementById('btnLibBack');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        playChime('back');
        openConsolesHub('ps1');
      });
    }
  }

  function updateLibraryFocus() {
    const focusedGame = GAMES[state.focusIndex];
    if (!focusedGame) return;
    const hero = document.getElementById('pscLibHero');
    if (hero) {
      hero.innerHTML = renderLibHeroInner(focusedGame);
      bindLibraryBack();
    }
    stage.querySelectorAll('.psc-game-card').forEach((card, idx) => {
      card.classList.toggle('is-focused', idx === state.focusIndex);
    });
  }

  function activateGameCard(gameId) {
    const g = getGame(gameId);
    if (g.hasDetailFlow) {
      playChime('select');
      openGameDetail();
      return;
    }
    playChime('move');
    showToast(
      `Gameplay screenshots for ${g.title} aren't added yet — open Bust-A-Groove 2 for Frame 3.`,
      'Open Bust-A-Groove 2 →',
      () => openGameDetail(),
    );
  }

  // =========================================================================
  // FRAME 3: Bust-A-Groove 2 Detail & Real 2-Slide Carousel (Zero Scroll!)
  // =========================================================================
  function renderDetailView() {
    state.activeEra = 'ps1';
    const game = getGame('bust-a-groove-2');
    const slides = game.slides;
    const curIdx = ((state.slideIndex % slides.length) + slides.length) % slides.length;
    const nextIdx = (curIdx + 1) % slides.length;
    const isFav = state.favorites.has(game.id);

    stage.innerHTML = `
      <div class="psc-detail-layout">
        <div class="psc-carousel-wrap" aria-label="${game.title} screenshot slideshow">
          <div class="psc-carousel-track">
            <div class="psc-slide-main">
              <img class="psc-slide-fg" src="${slides[curIdx].src}" alt="${slides[curIdx].alt}" />
            </div>
            <div class="psc-slide-peek" id="pscSlidePeek" title="Switch screenshot">
              <img class="psc-slide-fg" src="${slides[nextIdx].src}" alt="${slides[nextIdx].alt}" />
            </div>
          </div>
          <button id="btnSlidePrev" class="psc-carousel-nav psc-carousel-prev" type="button" aria-label="Previous screenshot">‹</button>
          <button id="btnSlideNext" class="psc-carousel-nav psc-carousel-next" type="button" aria-label="Next screenshot">›</button>
          <div class="psc-carousel-dots" role="tablist" aria-label="Slideshow slides">
            ${slides
              .map(
                (_, i) => `
              <button type="button" class="psc-dot ${i === curIdx ? 'is-active' : ''}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>
            `,
              )
              .join('')}
          </div>
        </div>

        <div class="psc-detail-body-grid">
          <section class="psc-detail-main">
            <div>
              <h2 class="psc-detail-title">${game.title}</h2>
              <div class="psc-detail-submeta">
                PlayStation® · ${game.year} · ${game.publisher} · ${game.genre} · ${game.players} · ESRB ${game.esrb}
              </div>
            </div>

            <p class="psc-detail-desc">${game.description}</p>

            <div class="psc-detail-actions">
              <button id="btnPlayClassic" class="psc-btn psc-btn-primary psc-focusable ${state.focusIndex === 0 ? 'is-focused' : ''}" type="button">
                ▶ Play Classic
              </button>
              <button id="btnToggleFav" class="psc-btn psc-btn-secondary psc-focusable ${isFav ? 'is-starred' : ''} ${state.focusIndex === 1 ? 'is-focused' : ''}" type="button">
                ${isFav ? '★ Favorited' : '☆ Favorite'}
              </button>
              <button id="btnDetailBack" class="psc-btn psc-btn-secondary psc-focusable ${state.focusIndex === 2 ? 'is-focused' : ''}" type="button">
                ○ Back to PS1
              </button>
            </div>

            <p class="psc-copyright">${game.copyright}</p>
          </section>

          <aside class="psc-detail-cover-box">
            <img src="${game.detailCover}" alt="${game.title} PlayStation cover art" />
          </aside>
        </div>
      </div>
    `;

    document.getElementById('btnSlidePrev').addEventListener('click', () => stepSlide(-1));
    document.getElementById('btnSlideNext').addEventListener('click', () => stepSlide(1));
    document.getElementById('pscSlidePeek').addEventListener('click', () => stepSlide(1));
    stage.querySelectorAll('.psc-dot').forEach((d) => {
      d.addEventListener('click', () => {
        playChime('move');
        state.slideIndex = Number(d.getAttribute('data-slide'));
        renderDetailView();
      });
    });

    document.getElementById('btnPlayClassic').addEventListener('click', () => {
      playChime('select');
      openEmuModal(game);
    });
    document.getElementById('btnToggleFav').addEventListener('click', () => {
      playChime('tab');
      toggleFavorite(game.id);
      renderDetailView();
    });
    document.getElementById('btnDetailBack').addEventListener('click', () => {
      playChime('back');
      openPs1Library(game.id);
    });
  }

  // =========================================================================
  // HOME & FAVORITES (Calm, Zero-Scroll Real PS1 Art)
  // =========================================================================
  function renderHomeView() {
    state.activeEra = 'ps1';
    const heroGame = getGame('bust-a-groove-2');
    const row = GAMES.slice(0, 4);

    stage.innerHTML = `
      <div class="psc-simple-wrap">
        <div class="psc-simple-head">
          <h2>Continue Playing</h2>
        </div>

        <div class="psc-home-row">
          <button id="btnContinueHero" type="button" class="psc-continue-card psc-focusable ${state.focusIndex === 0 ? 'is-focused' : ''}">
            <div class="psc-continue-art">
              <img src="${heroGame.detailCover}" alt="${heroGame.title} cover art" />
            </div>
            <div>
              <div style="font-size:0.78rem;color:#94a3b8;font-weight:600;">PlayStation® · ${heroGame.year} · ${heroGame.genre}</div>
              <h3 style="margin:6px 0 8px;font-family:'Space Grotesk',sans-serif;font-size:1.3rem;">${heroGame.title}</h3>
              <p style="margin:0;font-size:0.84rem;color:#cbd5e1;line-height:1.45;">${heroGame.pitch}</p>
            </div>
          </button>

          <button id="btnHomePs1" type="button" class="psc-home-console-card" aria-label="Open PlayStation Library">
            <img src="assets/ps-classics/ps1_hardware_banner.jpg" alt="PlayStation hardware" />
          </button>
        </div>

        <div class="psc-simple-head">
          <h2>PlayStation® Highlights</h2>
        </div>

        <div class="psc-single-row-grid">
          ${row
            .map(
              (g) => `
            <button type="button" class="psc-game-card psc-focusable" data-open-game="${g.id}">
              <div class="psc-game-card-body">
                <div class="psc-game-card-title">${g.title}</div>
                <div class="psc-game-card-meta"><span>${g.year} · ${g.genre}</span></div>
              </div>
              <div class="psc-game-card-art"><img src="${g.cover}" alt="${g.title} cover art" /></div>
            </button>
          `,
            )
            .join('')}
        </div>
      </div>
    `;

    document.getElementById('btnContinueHero').addEventListener('click', () => {
      playChime('select');
      openGameDetail();
    });
    document.getElementById('btnHomePs1').addEventListener('click', () => {
      playChime('select');
      openPs1Library();
    });
    stage.querySelectorAll('[data-open-game]').forEach((btn) => {
      btn.addEventListener('click', () => activateGameCard(btn.getAttribute('data-open-game')));
    });
  }

  function renderFavoritesView() {
    state.activeEra = 'ps1';
    const favGames = GAMES.filter((g) => state.favorites.has(g.id));

    stage.innerHTML = `
      <div class="psc-simple-wrap">
        <div class="psc-simple-head">
          <h2>Favorites (${favGames.length})</h2>
          <button id="btnFavBrowse" type="button" class="psc-back-pill">Browse PS1 Library →</button>
        </div>
        ${
          favGames.length === 0
            ? `<div class="psc-empty-state">No favorites pinned yet. Highlight any PS1 classic and press <strong>□</strong> to pin it here.</div>`
            : `<div class="psc-game-grid">
                ${favGames
                  .map(
                    (g, idx) => `
                  <button type="button" class="psc-game-card psc-focusable ${idx === state.focusIndex ? 'is-focused' : ''}" data-fav-game="${g.id}" data-index="${idx}">
                    <div class="psc-game-card-body">
                      <div class="psc-game-card-title">${g.title}</div>
                      <div class="psc-game-card-meta"><span>${g.year} · ${g.genre}</span><span class="psc-game-card-star">★</span></div>
                    </div>
                    <div class="psc-game-card-art"><img src="${g.cover}" alt="${g.title} cover art" /></div>
                  </button>
                `,
                  )
                  .join('')}
              </div>`
        }
      </div>
    `;

    document.getElementById('btnFavBrowse').addEventListener('click', () => {
      playChime('select');
      openPs1Library();
    });
    stage.querySelectorAll('[data-fav-game]').forEach((card) => {
      const idx = Number(card.getAttribute('data-index'));
      const gId = card.getAttribute('data-fav-game');
      card.addEventListener('mouseenter', () => {
        state.focusIndex = idx;
        stage.querySelectorAll('[data-fav-game]').forEach((el, i) => {
          el.classList.toggle('is-focused', i === idx);
        });
      });
      card.addEventListener('click', () => activateGameCard(gId));
    });
  }

  function render() {
    syncToolbarPills();
    updateLegend();
    if (state.view === 'consoles') renderConsolesHub();
    else if (state.view === 'library') renderLibraryView();
    else if (state.view === 'detail') renderDetailView();
    else if (state.view === 'home') renderHomeView();
    else if (state.view === 'favorites') renderFavoritesView();
  }

  // =========================================================================
  // Navigation & Actions
  // =========================================================================
  function openConsolesHub(focusConsoleId = null) {
    state.tab = 'consoles';
    state.view = 'consoles';
    state.focusIndex = focusConsoleId ? Math.max(0, CONSOLES.findIndex((c) => c.id === focusConsoleId)) : 0;
    render();
  }

  function openPs1Library(focusGameId = null) {
    state.tab = 'consoles';
    state.view = 'library';
    state.focusIndex = focusGameId ? Math.max(0, GAMES.findIndex((g) => g.id === focusGameId)) : 0;
    render();
  }

  function openGameDetail() {
    state.tab = 'consoles';
    state.view = 'detail';
    state.slideIndex = 0;
    state.focusIndex = 0;
    render();
  }

  function switchTab(tabName) {
    state.tab = tabName;
    state.focusIndex = 0;
    state.view = tabName;
    render();
  }

  function cycleTab(dir) {
    const order = ['home', 'consoles', 'favorites'];
    const cur = order.indexOf(state.tab);
    playChime('tab');
    switchTab(order[(cur + dir + order.length) % order.length]);
  }

  function stepSlide(delta) {
    if (state.view !== 'detail') return;
    const game = getGame('bust-a-groove-2');
    playChime('move');
    state.slideIndex = (state.slideIndex + delta + game.slides.length) % game.slides.length;
    renderDetailView();
  }

  function toggleFavorite(gameId) {
    if (state.favorites.has(gameId)) state.favorites.delete(gameId);
    else state.favorites.add(gameId);
    syncToolbarPills();
  }

  // =========================================================================
  // Modals: Search & Bust-A-Groove 2 CRT / Save-State Launcher
  // =========================================================================
  function openSearchModal() {
    state.searchOpen = true;
    searchModal.classList.add('is-open');
    searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => searchInput.focus(), 20);
  }

  function closeSearchModal() {
    state.searchOpen = false;
    searchModal.classList.remove('is-open');
    viewport.focus();
  }

  function renderSearchResults(q) {
    const term = q.trim().toLowerCase();
    const matches = GAMES.filter(
      (g) => !term || g.title.toLowerCase().includes(term) || g.genre.toLowerCase().includes(term),
    );
    searchResults.innerHTML =
      matches.length === 0
        ? `<div class="psc-empty-state" style="grid-column:1/-1;">No PS1 titles matched "${q}".</div>`
        : matches
            .map(
              (g) => `
          <button type="button" class="psc-game-card" data-search-game="${g.id}">
            <div class="psc-game-card-body">
              <div class="psc-game-card-title">${g.title}</div>
              <div class="psc-game-card-meta"><span>${g.year} · ${g.genre}</span></div>
            </div>
            <div class="psc-game-card-art"><img src="${g.cover}" alt="${g.title} cover art" /></div>
          </button>
        `,
            )
            .join('');

    searchResults.querySelectorAll('[data-search-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-search-game');
        closeSearchModal();
        playChime('select');
        if (getGame(id).hasDetailFlow) openGameDetail();
        else openPs1Library(id);
      });
    });
  }

  function openEmuModal(game) {
    state.emuOpen = true;
    emuTitle.textContent = `${game.title} — Classic Launcher`;
    emuImg.src = game.slides[0].src;
    syncEmuModalUI(game);
    emuModal.classList.add('is-open');
  }

  function syncEmuModalUI(game) {
    emuScreen.classList.toggle('ratio-43', state.aspectRatio === '4:3');
    emuCrtBtn.textContent = state.crtEnabled ? 'On' : 'Off';
    emuCrtBtn.classList.toggle('is-active', state.crtEnabled);
    emuRatioBtn.textContent = state.aspectRatio === '4:3' ? '4:3 Classic' : '16:9 Wide';
    emuStatus.textContent = `1080p Up-Rendered · ${state.aspectRatio} Aspect · CRT ${state.crtEnabled ? 'ON' : 'OFF'}`;

    const slots = state.saveStates[game.id] || [null, null, null];
    saveSlotsEl.innerHTML = slots
      .map(
        (label, idx) => `
      <button type="button" class="psc-slot-btn ${label ? 'has-save' : ''}" data-slot="${idx}">
        <div>Slot ${idx + 1}</div>
        <small>${label || 'Empty'}</small>
      </button>
    `,
      )
      .join('');

    saveSlotsEl.querySelectorAll('.psc-slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playChime('select');
        const idx = Number(btn.getAttribute('data-slot'));
        const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        state.saveStates[game.id][idx] = `Saved ${stamp}`;
        syncEmuModalUI(game);
      });
    });
  }

  function closeEmuModal() {
    state.emuOpen = false;
    emuModal.classList.remove('is-open');
    viewport.focus();
  }

  // =========================================================================
  // Keyboard & Gamepad Dispatcher
  // =========================================================================
  function handleNavAction(action) {
    if (state.searchOpen) { if (action === 'back') closeSearchModal(); return; }
    if (state.emuOpen) { if (action === 'back') closeEmuModal(); return; }
    if (action === 'l1') { cycleTab(-1); return; }
    if (action === 'r1') { cycleTab(1); return; }
    if (action === 'search') { playChime('select'); openSearchModal(); return; }
    if (action === 'l2') { stepSlide(-1); return; }
    if (action === 'r2') { stepSlide(1); return; }

    if (state.view === 'consoles') {
      if (action === 'right') state.focusIndex = (state.focusIndex + 1) % 4;
      else if (action === 'left') state.focusIndex = (state.focusIndex + 3) % 4;
      else if (action === 'down' || action === 'up') state.focusIndex = (state.focusIndex + 2) % 4;
      else if (action === 'select') { activateConsoleTile(CONSOLES[state.focusIndex].id); return; }
      else return;
      playChime('move');
      updateConsoleHubFocus();
    } else if (state.view === 'library') {
      const cols = window.innerWidth <= 1024 ? 2 : 4;
      if (action === 'right') state.focusIndex = (state.focusIndex + 1) % GAMES.length;
      else if (action === 'left') state.focusIndex = (state.focusIndex - 1 + GAMES.length) % GAMES.length;
      else if (action === 'down') state.focusIndex = Math.min(GAMES.length - 1, state.focusIndex + cols);
      else if (action === 'up') state.focusIndex = Math.max(0, state.focusIndex - cols);
      else if (action === 'select') { activateGameCard(GAMES[state.focusIndex].id); return; }
      else if (action === 'favorite') { playChime('tab'); toggleFavorite(GAMES[state.focusIndex].id); renderLibraryView(); return; }
      else if (action === 'back') { playChime('back'); openConsolesHub('ps1'); return; }
      else return;
      playChime('move');
      updateLibraryFocus();
    } else if (state.view === 'detail') {
      const game = getGame('bust-a-groove-2');
      if (action === 'right') state.focusIndex = (state.focusIndex + 1) % 3;
      else if (action === 'left') state.focusIndex = (state.focusIndex + 2) % 3;
      else if (action === 'select') {
        playChime('select');
        if (state.focusIndex === 0) openEmuModal(game);
        else if (state.focusIndex === 1) { toggleFavorite(game.id); renderDetailView(); }
        else openPs1Library(game.id);
        return;
      } else if (action === 'favorite') { playChime('tab'); toggleFavorite(game.id); renderDetailView(); return; }
      else if (action === 'back') { playChime('back'); openPs1Library(game.id); return; }
      else return;
      playChime('move');
      renderDetailView();
    } else if (state.view === 'favorites') {
      const favs = GAMES.filter((g) => state.favorites.has(g.id));
      if (favs.length === 0) return;
      if (action === 'right') state.focusIndex = (state.focusIndex + 1) % favs.length;
      else if (action === 'left') state.focusIndex = (state.focusIndex - 1 + favs.length) % favs.length;
      else if (action === 'select') { activateGameCard(favs[state.focusIndex].id); return; }
      else if (action === 'favorite') { playChime('tab'); toggleFavorite(favs[state.focusIndex].id); state.focusIndex = 0; renderFavoritesView(); return; }
      else return;
      playChime('move');
      renderFavoritesView();
    }
  }

  document.addEventListener('keydown', (e) => {
    if (document.activeElement === searchInput) {
      if (e.key === 'Escape') { e.preventDefault(); closeSearchModal(); }
      return;
    }
    const map = {
      ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
      Enter: 'select', ' ': 'select', Escape: 'back', Backspace: 'back',
      q: 'l1', Q: 'l1', e: 'r1', E: 'r1', '[': 'l2', ']': 'r2', s: 'search', S: 'search', f: 'favorite', F: 'favorite',
    };
    const act = map[e.key];
    if (!act) return;
    const rect = viewport.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    e.preventDefault();
    handleNavAction(act);
  });

  // Native Gamepad API
  const gamepadPill = document.getElementById('pscGamepadPill');
  let lastGamepadTick = 0;
  let prevButtons = [];
  function pollGamepads() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = Array.from(pads).find(Boolean);
    if (pad) {
      if (!gamepadPill.classList.contains('connected')) {
        gamepadPill.classList.add('connected');
        gamepadPill.textContent = `🎮 ${pad.id.slice(0, 24)}`;
      }
      const now = performance.now();
      const pressed = (idx) => Boolean(pad.buttons[idx] && pad.buttons[idx].pressed);
      const justPressed = (idx) => pressed(idx) && !prevButtons[idx];
      if (justPressed(0)) handleNavAction('select');
      else if (justPressed(1)) handleNavAction('back');
      else if (justPressed(2)) handleNavAction('favorite');
      else if (justPressed(3)) handleNavAction('search');
      else if (justPressed(4)) handleNavAction('l1');
      else if (justPressed(5)) handleNavAction('r1');
      else if (justPressed(6)) handleNavAction('l2');
      else if (justPressed(7)) handleNavAction('r2');
      else if (now - lastGamepadTick > 190) {
        const axX = pad.axes[0] || 0;
        const axY = pad.axes[1] || 0;
        if (pressed(12) || axY < -0.55) { handleNavAction('up'); lastGamepadTick = now; }
        else if (pressed(13) || axY > 0.55) { handleNavAction('down'); lastGamepadTick = now; }
        else if (pressed(14) || axX < -0.55) { handleNavAction('left'); lastGamepadTick = now; }
        else if (pressed(15) || axX > 0.55) { handleNavAction('right'); lastGamepadTick = now; }
      }
      prevButtons = pad.buttons.map((b) => Boolean(b && b.pressed));
    }
    requestAnimationFrame(pollGamepads);
  }
  requestAnimationFrame(pollGamepads);

  // Wire Controls
  document.getElementById('pscBrandBtn').addEventListener('click', () => { playChime('tab'); openConsolesHub(); });
  document.getElementById('btnL1').addEventListener('click', () => cycleTab(-1));
  document.getElementById('btnR1').addEventListener('click', () => cycleTab(1));
  document.querySelectorAll('.psc-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => { playChime('tab'); switchTab(btn.getAttribute('data-tab')); });
  });
  document.getElementById('btnOpenSearch').addEventListener('click', () => { playChime('select'); openSearchModal(); });
  document.getElementById('btnCloseSearch').addEventListener('click', closeSearchModal);
  searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  searchModal.addEventListener('click', (e) => { if (e.target === searchModal) closeSearchModal(); });
  document.getElementById('btnCloseEmu').addEventListener('click', closeEmuModal);
  emuModal.addEventListener('click', (e) => { if (e.target === emuModal) closeEmuModal(); });

  const toggleCrtBtn = document.getElementById('toggleCrt');
  function setCrt(on) {
    state.crtEnabled = on;
    viewport.classList.toggle('crt-on', on);
    toggleCrtBtn.setAttribute('aria-pressed', String(on));
    if (state.emuOpen) syncEmuModalUI(getGame('bust-a-groove-2'));
  }
  toggleCrtBtn.addEventListener('click', () => { playChime('move'); setCrt(!state.crtEnabled); });
  emuCrtBtn.addEventListener('click', () => { playChime('move'); setCrt(!state.crtEnabled); });
  emuRatioBtn.addEventListener('click', () => {
    playChime('move');
    state.aspectRatio = state.aspectRatio === '4:3' ? '16:9' : '4:3';
    syncEmuModalUI(getGame('bust-a-groove-2'));
  });

  const toggleSafeZone = document.getElementById('toggleSafeZone');
  toggleSafeZone.addEventListener('click', () => {
    const next = toggleSafeZone.getAttribute('aria-pressed') !== 'true';
    toggleSafeZone.setAttribute('aria-pressed', String(next));
    viewport.classList.toggle('show-safe-zone', next);
  });

  const toggleAudio = document.getElementById('toggleAudio');
  toggleAudio.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    toggleAudio.setAttribute('aria-pressed', String(state.audioEnabled));
    if (state.audioEnabled) playChime('tab');
  });

  document.getElementById('toggleFullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) viewport.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  document.querySelectorAll('.psc-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playChime('select');
      const jump = btn.getAttribute('data-jump');
      if (jump === 'consoles') openConsolesHub();
      else if (jump === 'ps1-library') openPs1Library();
      else if (jump === 'bag2-detail') openGameDetail();
    });
  });

  // Allow direct hash deep-links (#consoles, #library, #detail, #favorites, #home)
  const hash = (window.location.hash || '').replace('#', '');
  if (hash === 'library') openPs1Library();
  else if (hash === 'detail') openGameDetail();
  else if (hash === 'favorites') switchTab('favorites');
  else if (hash === 'home') switchTab('home');
  else render();
})();
