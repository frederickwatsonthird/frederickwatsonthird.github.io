/* ==========================================================================
   ArenaStream TV — 10-Foot CTV & Send-to-Phone Spatial Focus Engine
   Zero external dependencies — pure vanilla JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const tvScreen = document.getElementById('tvScreen');
  if (!tvScreen) return;

  const tvStage = document.getElementById('tvStage');
  const tvToast = document.getElementById('tvToast');
  const tvToastText = document.getElementById('tvToastText');
  const tvCaptions = document.getElementById('tvCaptions');
  const uxAnnoBar = document.getElementById('uxAnnoBar');

  const clockEl = document.getElementById('matchClock');
  const hp1El = document.getElementById('hpP1');
  const hp2El = document.getElementById('hpP2');

  // Telemetry & Annotation Readouts
  const focusReadout = document.getElementById('focusReadout');
  const inputReadout = document.getElementById('inputReadout');
  const annoViewport = document.getElementById('annoViewport');
  const annoAdLoad = document.getElementById('annoAdLoad');
  const annoGoal = document.getElementById('annoGoal');

  // Companion Phone Elements
  const phoneIdle = document.getElementById('phoneIdle');
  const phoneHandoff = document.getElementById('phoneHandoff');
  const phoneItemImg = document.getElementById('phoneItemImg');
  const phoneItemBanner = document.getElementById('phoneItemBanner');
  const phoneItemTitle = document.getElementById('phoneItemTitle');
  const phoneItemPrice = document.getElementById('phoneItemPrice');
  const phoneItemDesc = document.getElementById('phoneItemDesc');
  const phoneSizeRow = document.getElementById('phoneSizeRow');
  const phoneCheckoutBtn = document.getElementById('phoneCheckoutBtn');
  const phoneSaveBtn = document.getElementById('phoneSaveBtn');
  const phoneCheckoutMsg = document.getElementById('phoneCheckoutMsg');

  // Catalog Items (ties directly into Rick's Street Fighter x Jordan work + tournament pass)
  const CATALOG = {
    ryu: {
      id: 'ryu',
      title: 'Street Fighter × Jordan I "Ryu"',
      price: '$185 · Limited Tournament Drop',
      desc: 'Crisp white gi paneling, black-belt Swoosh contrast, and UE Red headband accents. Sent directly from Grand Finals broadcast.',
      img: 'assets/sf-jordan/sf1_ryu_concept.png',
      options: ['US 9', 'US 10', 'US 11', 'US 12'],
    },
    chunli: {
      id: 'chunli',
      title: 'Street Fighter × Jordan II "Chun-Li"',
      price: '$195 · Limited Tournament Drop',
      desc: 'Medium Blue leather panels trimmed with Orange-Yellow accents inspired by Chun-Li’s iconic colorway.',
      img: 'assets/sf-jordan/sf2_chun-li_concept.png',
      options: ['US 8', 'US 9', 'US 10', 'US 11'],
    },
    luke: {
      id: 'luke',
      title: 'Street Fighter × Jordan VI "Luke"',
      price: '$210 · World Tour Capsule',
      desc: 'Imperial Blue, Honolulu Blue, and Yellow Sun cues built for international tournament travel.',
      img: 'assets/sf-jordan/sf6_luke_concept.png',
      options: ['US 9', 'US 10', 'US 11', 'US 12'],
    },
    vip: {
      id: 'vip',
      title: 'Championship Finals Weekend Pass',
      price: '$89 · Arena Floor Seating',
      desc: '3-day spectator + casuals access with express QR badge pickup. Reserve on phone without pausing the live stream.',
      img: null,
      options: ['Fri–Sun GA', 'Floor VIP', 'Competitor'],
    },
  };

  let state = 'ad-cue'; // 'ambient' | 'ad-cue' | 'rail'
  let isPaused = false;
  let captionsOn = true;
  let kbdCapture = true;
  let activeFocusId = 'btnAdSend';
  let selectedOption = 'US 10';
  let currentPhoneItem = null;
  let toastTimer = null;

  // Deterministic 5-way D-pad Focus Map per UI state
  const FOCUS_GRAPHS = {
    ambient: {
      btnPlayPause: { right: 'btnCaptions', down: 'btnTriggerAd' },
      btnCaptions: { left: 'btnPlayPause', right: 'btnTriggerAd' },
      btnTriggerAd: { left: 'btnCaptions', up: 'btnPlayPause' },
    },
    'ad-cue': {
      btnAdSend: { right: 'btnAdBrowse' },
      btnAdBrowse: { left: 'btnAdSend', right: 'btnAdDismiss' },
      btnAdDismiss: { left: 'btnAdBrowse' },
    },
    rail: {
      railRyu: { down: 'railChunli', left: 'railClose' },
      railChunli: { up: 'railRyu', down: 'railLuke', left: 'railClose' },
      railLuke: { up: 'railChunli', down: 'railVip', left: 'railClose' },
      railVip: { up: 'railLuke', down: 'railClose', left: 'railClose' },
      railClose: { up: 'railVip', right: 'railRyu' },
    },
  };

  const DEFAULT_FOCUS = {
    ambient: 'btnTriggerAd',
    'ad-cue': 'btnAdSend',
    rail: 'railRyu',
  };

  const FOCUS_LABELS = {
    btnPlayPause: 'Player · Play/Pause',
    btnCaptions: 'Player · Live Captions',
    btnTriggerAd: 'Player · Preview Ad Cue',
    btnAdSend: 'Ad Cue · Send to Phone',
    btnAdBrowse: 'Ad Cue · Browse Drop (L-Bar)',
    btnAdDismiss: 'Ad Cue · Dismiss Ad',
    railRyu: 'Shop Rail · Jordan I "Ryu"',
    railChunli: 'Shop Rail · Jordan II "Chun-Li"',
    railLuke: 'Shop Rail · Jordan VI "Luke"',
    railVip: 'Shop Rail · Finals VIP Pass',
    railClose: 'Shop Rail · Return to Full Screen',
  };

  function setFocus(id) {
    document.querySelectorAll('.tv-focusable').forEach((el) => {
      el.classList.remove('tv-focused');
    });
    const target = document.getElementById(id);
    if (target) {
      target.classList.add('tv-focused');
      activeFocusId = id;
      if (focusReadout) focusReadout.textContent = FOCUS_LABELS[id] || id;
    }
  }

  function showToast(msg) {
    if (!tvToast || !tvToastText) return;
    tvToastText.textContent = msg;
    tvToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      tvToast.classList.remove('show');
    }, 3600);
  }

  function updateModeButtons(activeMode) {
    document.querySelectorAll('[data-ctv-mode]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.ctvMode === activeMode));
    });
  }

  function updateAnnotations() {
    if (!annoViewport) return;
    if (state === 'ambient') {
      annoViewport.textContent = '100% Unobstructed';
      annoViewport.className = 'anno-v emerald';
      annoAdLoad.textContent = 'None (0% footprint)';
      annoAdLoad.className = 'anno-v emerald';
      annoGoal.textContent = 'Viewer immersion & zero fatigue';
    } else if (state === 'ad-cue') {
      annoViewport.textContent = '91% Video Visible';
      annoViewport.className = 'anno-v emerald';
      annoAdLoad.textContent = 'Low (Lower-third, 1-click dismiss)';
      annoAdLoad.className = 'anno-v sky';
      annoGoal.textContent = 'Capture intent without hijack';
    } else if (state === 'rail') {
      annoViewport.textContent = '70% Live L-Bar Squeeze';
      annoViewport.className = 'anno-v sky';
      annoAdLoad.textContent = 'Opt-In (Viewer expanded)';
      annoAdLoad.className = 'anno-v sky';
      annoGoal.textContent = 'Browse catalog + zero audio cut';
    }
  }

  function setState(nextState, customFocus) {
    state = nextState;
    tvScreen.classList.toggle('ad-cue-open', state === 'ad-cue');
    tvScreen.classList.toggle('rail-open', state === 'rail');
    updateModeButtons(state);
    updateAnnotations();
    setFocus(customFocus || DEFAULT_FOCUS[state]);
  }

  function sendToPhone(itemKey) {
    const item = CATALOG[itemKey] || CATALOG.ryu;
    currentPhoneItem = item;
    selectedOption = item.options[1] || item.options[0];

    if (phoneIdle) phoneIdle.style.display = 'none';
    if (phoneHandoff) phoneHandoff.classList.add('active');

    if (item.img) {
      phoneItemImg.src = item.img;
      phoneItemImg.alt = item.title;
      phoneItemImg.style.display = 'block';
      phoneItemBanner.style.display = 'none';
    } else {
      phoneItemImg.style.display = 'none';
      phoneItemBanner.style.display = 'flex';
    }

    phoneItemTitle.textContent = item.title;
    phoneItemPrice.textContent = item.price;
    phoneItemDesc.textContent = item.desc;
    phoneCheckoutMsg.classList.remove('show');
    phoneCheckoutMsg.textContent = '';

    // Render interactive size/tier selector chips on Companion Phone
    phoneSizeRow.innerHTML = '';
    item.options.forEach((opt) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'size-chip' + (opt === selectedOption ? ' selected' : '');
      chip.textContent = opt;
      chip.addEventListener('click', () => {
        selectedOption = opt;
        phoneSizeRow.querySelectorAll('.size-chip').forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
      });
      phoneSizeRow.appendChild(chip);
    });

    // Return TV immediately to 100% unobstructed watch + show confirmation toast
    setState('ambient', 'btnPlayPause');
    updateModeButtons('handoff');
    showToast(`Sent "${item.title}" to Companion Phone — back to live match`);
    if (annoGoal) annoGoal.textContent = 'Friction offloaded to mobile';
  }

  function activateFocused() {
    switch (activeFocusId) {
      case 'btnPlayPause': {
        isPaused = !isPaused;
        tvStage.classList.toggle('is-paused', isPaused);
        const btn = document.getElementById('btnPlayPause');
        if (btn) btn.textContent = isPaused ? '▶ Resume' : '❚❚ Pause';
        break;
      }
      case 'btnCaptions': {
        captionsOn = !captionsOn;
        tvCaptions.classList.toggle('hidden', !captionsOn);
        const btn = document.getElementById('btnCaptions');
        if (btn) btn.textContent = captionsOn ? 'CC: ON' : 'CC: OFF';
        break;
      }
      case 'btnTriggerAd':
        setState('ad-cue', 'btnAdSend');
        break;
      case 'btnAdSend':
        sendToPhone('ryu');
        break;
      case 'btnAdBrowse':
        setState('rail', 'railRyu');
        break;
      case 'btnAdDismiss':
        setState('ambient', 'btnTriggerAd');
        showToast('Ad dismissed · Cooldown active to protect watch experience');
        break;
      case 'railRyu':
        sendToPhone('ryu');
        break;
      case 'railChunli':
        sendToPhone('chunli');
        break;
      case 'railLuke':
        sendToPhone('luke');
        break;
      case 'railVip':
        sendToPhone('vip');
        break;
      case 'railClose':
        setState('ambient', 'btnTriggerAd');
        break;
      default:
        break;
    }
  }

  function handleDirection(dir, sourceLabel) {
    if (inputReadout) inputReadout.textContent = sourceLabel;
    if (dir === 'ok') {
      activateFocused();
      return;
    }
    if (dir === 'back') {
      if (state === 'rail') {
        setState('ad-cue', 'btnAdBrowse');
      } else if (state === 'ad-cue') {
        setState('ambient', 'btnTriggerAd');
        showToast('Returned to full-screen match');
      }
      return;
    }
    const graph = FOCUS_GRAPHS[state] || {};
    const node = graph[activeFocusId];
    if (node && node[dir]) {
      setFocus(node[dir]);
    }
  }

  // Click bindings on every TV focusable element
  document.querySelectorAll('.tv-focusable').forEach((el) => {
    el.addEventListener('click', () => {
      setFocus(el.id);
      if (inputReadout) inputReadout.textContent = 'Direct Click / OK';
      activateFocused();
    });
  });

  // Top Mode Switcher Pills
  document.querySelectorAll('[data-ctv-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.ctvMode;
      if (inputReadout) inputReadout.textContent = `Jump: ${btn.textContent.trim()}`;
      if (m === 'handoff') {
        sendToPhone('ryu');
      } else {
        setState(m);
      }
    });
  });

  // Overlay Toggles (5% Safe Zone & UX Annotations & Keyboard Remote)
  const safeZoneBtn = document.getElementById('toggleSafeZone');
  if (safeZoneBtn) {
    safeZoneBtn.addEventListener('click', () => {
      const next = safeZoneBtn.getAttribute('aria-pressed') !== 'true';
      safeZoneBtn.setAttribute('aria-pressed', String(next));
      tvScreen.classList.toggle('show-safe-zone', next);
    });
  }

  const annoBtn = document.getElementById('toggleAnno');
  if (annoBtn) {
    annoBtn.addEventListener('click', () => {
      const next = annoBtn.getAttribute('aria-pressed') !== 'true';
      annoBtn.setAttribute('aria-pressed', String(next));
      uxAnnoBar.classList.toggle('visible', next);
    });
  }

  const kbdBtn = document.getElementById('toggleKbd');
  if (kbdBtn) {
    kbdBtn.addEventListener('click', () => {
      kbdCapture = !kbdCapture;
      kbdBtn.setAttribute('aria-pressed', String(kbdCapture));
    });
  }

  // On-Screen 5-Way Remote Buttons
  document.querySelectorAll('[data-remote-dir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.remoteDir;
      handleDirection(dir, `Remote: ${dir.toUpperCase()}`);
    });
  });

  // Keyboard D-Pad Support (only intercepts arrows when TV stage is in view & kbdCapture enabled)
  function flashRemoteBtn(dir) {
    const btn = document.querySelector(`[data-remote-dir="${dir}"]`);
    if (!btn) return;
    btn.classList.add('pressed');
    setTimeout(() => btn.classList.remove('pressed'), 160);
  }

  document.addEventListener('keydown', (e) => {
    if (!kbdCapture) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const rect = tvScreen.getBoundingClientRect();
    const tvVisible = rect.bottom > 80 && rect.top < window.innerHeight - 80;
    if (!tvVisible) return;

    const map = {
      ArrowUp: 'up',
      ArrowDown: 'down',
      ArrowLeft: 'left',
      ArrowRight: 'right',
      Enter: 'ok',
      Escape: 'back',
      Backspace: 'back',
    };
    const dir = map[e.key];
    if (!dir) return;

    // Only block ArrowUp/ArrowDown scroll when the user is inside the rail or focused on TV
    if (dir === 'left' || dir === 'right' || state === 'rail' || document.activeElement === tvScreen) {
      e.preventDefault();
    }
    flashRemoteBtn(dir);
    handleDirection(dir, `Keyboard: ${e.key}`);
  });

  // Companion Phone Mock Actions
  if (phoneCheckoutBtn) {
    phoneCheckoutBtn.addEventListener('click', () => {
      if (!currentPhoneItem) return;
      phoneCheckoutMsg.textContent = `✓ Express Checkout simulated: ${currentPhoneItem.title} (${selectedOption}). Living-room TV stayed uninterrupted!`;
      phoneCheckoutMsg.classList.add('show');
    });
  }

  if (phoneSaveBtn) {
    phoneSaveBtn.addEventListener('click', () => {
      if (!currentPhoneItem) return;
      phoneCheckoutMsg.textContent = `Saved "${currentPhoneItem.title}" (${selectedOption}) to your mobile watch-later shelf.`;
      phoneCheckoutMsg.classList.add('show');
    });
  }

  // Gentle Live Broadcast Simulation (Clock + Health Bars + Captions)
  const CAPTION_LINES = [
    'Commentator: "Game 5, final round — both players holding full Super meter!"',
    'Commentator: "Clean anti-air punish from RYU_MAIN — momentum shifting!"',
    'Commentator: "Limited Tournament Capsule live now — hit OK to send to your phone."',
    'Commentator: "CHUN_PRO answers back with corner pressure — 60 seconds left!"',
  ];
  let clock = 74;
  let capIdx = 0;
  const hpStates = [
    [78, 64],
    [72, 58],
    [66, 51],
    [61, 44],
    [88, 82],
  ];
  let hpIdx = 0;

  setInterval(() => {
    if (isPaused) return;
    clock = clock > 18 ? clock - 1 : 99;
    if (clockEl) clockEl.textContent = String(clock).padStart(2, '0');
    if (clock % 5 === 0) {
      capIdx = (capIdx + 1) % CAPTION_LINES.length;
      if (tvCaptions) tvCaptions.textContent = CAPTION_LINES[capIdx];
      hpIdx = (hpIdx + 1) % hpStates.length;
      if (hp1El) hp1El.style.width = hpStates[hpIdx][0] + '%';
      if (hp2El) hp2El.style.width = hpStates[hpIdx][1] + '%';
    }
  }, 1200);

  // Initialize in Ad Cue state so reviewers immediately see the non-intrusive Direct Response cue
  setState('ad-cue', 'btnAdSend');
});
