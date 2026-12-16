/* ==========================================================================
   YardSign 2026 — Material Design 3 Expressive Interactive Flow
   Zero external frameworks · Vanilla ES6 · Editorial Artwork + Vector Map
   Features:
     - Live Expanded (Desktop) / Medium (Tablet) / Compact (Mobile) parity
     - Journey 1: Create a Sign -> Adaptive Dual/Split Preview -> Confirm +
       Interactive 3D Flippable 4x6 Physical Postcard with USPS Ink Stamp
     - Journey 2: Discover -> M3 Checkmark Filter Chips -> Bexley Privacy Map
       with animated Host Approval pin-drop -> Direct Neighbor Messages
   ========================================================================== */

(function () {
  'use strict';

  const root = document.getElementById('yardsign-demo-root');
  if (!root) return;

  const deviceFrame = document.getElementById('ys-device-frame');
  const mainScroll = document.getElementById('ys-main-scroll');
  const modalBackdrop = document.getElementById('ys-modal-backdrop');
  const modalContent = document.getElementById('ys-modal-content');
  const tokenToggleBtn = document.getElementById('ys-token-toggle');

  const ARTWORK_MAP = {
    library: 'assets/yardsign/demo/card_robotics.jpg',
    yardsale: 'assets/yardsign/demo/card_yardsale.jpg',
    movie: 'assets/yardsign/demo/card_movie.jpg',
    lawn: 'assets/yardsign/demo/card_lawn.jpg',
    flyers: 'assets/yardsign/demo/card_flyers.jpg'
  };

  const INITIAL_SIGNS = [
    {
      id: 'lib-robotics',
      author: 'Columbus Metropolitan Library',
      initials: 'CL',
      avatarBg: '#1b4d3e',
      neighborhood: 'Bexley Branch · 0.4 mi',
      category: 'volunteer',
      categoryLabel: 'Volunteer Work',
      paid: true,
      payText: '$65 Stipend · 3 hrs',
      fundedBy: 'Community-Funded · Bexley Youth STEM Fund',
      title: 'Robotics Club Competition Judge',
      date: 'Sat, May 16 · 10:00 AM',
      description:
        'Looking for two local tech or design volunteers to score middle-school robotics demos and share encouraging written feedback.',
      exactAddress: '2411 E Main St, Bexley, OH 43209',
      mapCoords: { x: 242, y: 122 },
      artwork: 'library',
      artworkAlt: 'Illustrated library room with volunteer and students testing a tabletop robot',
      spotsLeft: 2,
      phoneRsvp: '(614) 555-0148 · Code #402'
    },
    {
      id: 'brian-yardsale',
      author: 'Brian F.',
      initials: 'BF',
      avatarBg: '#b44c2e',
      neighborhood: 'North Bexley · 0.3 mi',
      category: 'event',
      categoryLabel: 'Community Event',
      paid: false,
      payText: 'Free · Open to All',
      fundedBy: '',
      title: 'Multi-Family Neighborhood Yard Sale',
      date: 'Sun, May 17 · 8:00 AM',
      description:
        'Four households pooling tools, kids bikes, bookshelves, and vinyl records. Unsold coats and books go directly to the Bexley pantry.',
      exactAddress: '418 N Cassady Ave, Bexley, OH 43209',
      mapCoords: { x: 148, y: 68 },
      artwork: 'yardsale',
      artworkAlt: 'Illustrated sunlit brick-home front yard hosting a neighborhood yard sale',
      spotsLeft: 18,
      phoneRsvp: '(614) 555-0192 · Code #118'
    },
    {
      id: 'meghan-movie',
      author: 'Meghan C.',
      initials: 'MC',
      avatarBg: '#315a51',
      neighborhood: 'South Bexley · 0.5 mi',
      category: 'event',
      categoryLabel: 'Community Event',
      paid: false,
      payText: 'Free · Captions On',
      fundedBy: '',
      title: 'Backyard Classic Movie Night',
      date: 'Fri, May 15 · 8:15 PM',
      description:
        'Outdoor projector screening with closed captions enabled, warm cider, and popcorn. Bring a folding chair or picnic blanket.',
      exactAddress: '924 S Drexel Ave, Bexley, OH 43209',
      mapCoords: { x: 288, y: 148 },
      artwork: 'movie',
      artworkAlt: 'Illustrated twilight backyard movie night with string lights and neighbors on blankets',
      spotsLeft: 11,
      phoneRsvp: '(614) 555-0163 · Code #209'
    },
    {
      id: 'ellie-lawn',
      author: 'Ellie M.',
      initials: 'EM',
      avatarBg: '#2e6b53',
      neighborhood: 'Central Bexley · 0.2 mi',
      category: 'volunteer',
      categoryLabel: 'Volunteer Work',
      paid: true,
      payText: '$45 Stipend · 2 hrs',
      fundedBy: 'Community-Funded · Bexley Neighbor Care',
      title: 'Senior Neighbor Lawn Mowing Help',
      date: 'Flexible · This Week',
      description:
        'Front and side yard trim needed after recent rain. Electric mower, trimmer, and yard waste bags are ready in the unlocked shed.',
      exactAddress: '142 S Parkview Ave, Bexley, OH 43209',
      mapCoords: { x: 112, y: 126 },
      artwork: 'lawn',
      artworkAlt: 'Illustrated sunlit Craftsman brick home with striped freshly mowed front lawn',
      spotsLeft: 1,
      phoneRsvp: '(614) 555-0117 · Code #315'
    }
  ];

  const LIBRARY_EXAMPLE = {
    author: 'Columbus Metropolitan Library',
    title: 'Help Needed Handing Out Flyers',
    category: 'volunteer',
    paid: true,
    payText: '$80 for 4 Hours',
    fundedBy: 'Community-Funded · Bexley Library Outreach',
    date: 'Thu, May 21 · 1:00 PM – 5:00 PM',
    neighborhood: 'Bexley Branch · 0.4 mi',
    exactAddress: '2411 E Main St, Bexley, OH 43209',
    description:
      'Walk E Main St storefronts and senior apartment lobbies distributing summer reading calendars and free library-computer workshop schedules.',
    blurLocation: true,
    artwork: 'flyers',
    artworkAlt: 'Illustrated Main Street bulletin kiosk with community volunteer posting neighborhood flyers'
  };

  const state = {
    device: 'desktop',
    view: 'board',
    category: 'all',
    searchQuery: '',
    showTokens: false,
    mobilePreviewStep: 1,
    signs: INITIAL_SIGNS.slice(),
    draft: Object.assign({}, LIBRARY_EXAMPLE),
    lastPublished: null,
    appliedIds: new Set(),
    approvedIds: new Set(),
    mailoutScheduled: false,
    postcardFlipped: false,
    activeModal: null,
    messages: [
      {
        id: 'msg-1',
        sender: 'Columbus Metropolitan Library',
        initials: 'CL',
        avatarBg: '#1b4d3e',
        signTitle: 'Robotics Club Competition Judge',
        time: '12m ago',
        unread: true,
        body: 'Thanks for checking out our robotics event! No robotics background required—we provide a clear 5-point rubric at check-in.'
      },
      {
        id: 'msg-2',
        sender: 'Ellie M.',
        initials: 'EM',
        avatarBg: '#2e6b53',
        signTitle: 'Senior Neighbor Lawn Mowing Help',
        time: '2h ago',
        unread: false,
        body: 'Hi neighbor! Any afternoon after 3 PM works great. Once I approve your request, the exact gate code will unlock on the map.'
      }
    ]
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getArtUrl(key) {
    return ARTWORK_MAP[key] || ARTWORK_MAP.flyers;
  }

  /* ------------------------------------------------------------------------
     Warm Botanical Bexley, OH Neighborhood Map SVG (With Pulse & Pin-Drop)
     ------------------------------------------------------------------------ */
  function renderBexleyMapSvg(sign, isUnlocked, showAllPins) {
    const coords = (sign && sign.mapCoords) || { x: 242, y: 122 };
    let overlay = '';

    if (showAllPins) {
      overlay = state.signs
        .map(function (s) {
          const c = s.mapCoords || { x: 200, y: 100 };
          const unlocked = state.approvedIds.has(s.id);
          const color = s.category === 'volunteer' ? '#1b4d3e' : '#b44c2e';
          return (
            '<g data-open-sign="' + esc(s.id) + '" style="cursor:pointer;">' +
            '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (unlocked ? 11 : 30) + '" fill="' + color + '" fill-opacity="' + (unlocked ? '0.24' : '0.16') + '" stroke="' + color + '" stroke-width="1.6" stroke-dasharray="' + (unlocked ? '0' : '4 3') + '"/>' +
            '<circle cx="' + c.x + '" cy="' + c.y + '" r="5.5" fill="' + color + '" stroke="#fffdf9" stroke-width="2"/>' +
            '</g>'
          );
        })
        .join('');
    } else if (isUnlocked) {
      overlay =
        '<g class="ys-map-pin-drop">' +
        '  <circle cx="' + coords.x + '" cy="' + coords.y + '" r="22" fill="#b44c2e" fill-opacity="0.18"/>' +
        '  <path d="M' + coords.x + ' ' + (coords.y - 25) + ' C' + (coords.x - 11) + ' ' + (coords.y - 25) + ' ' + (coords.x - 13) + ' ' + (coords.y - 9) + ' ' + coords.x + ' ' + coords.y + ' C' + (coords.x + 13) + ' ' + (coords.y - 9) + ' ' + (coords.x + 11) + ' ' + (coords.y - 25) + ' ' + coords.x + ' ' + (coords.y - 25) + ' Z" fill="#b44c2e" stroke="#fffdf9" stroke-width="2"/>' +
        '  <circle cx="' + coords.x + '" cy="' + (coords.y - 15) + '" r="3.8" fill="#fffdf9"/>' +
        '</g>';
    } else {
      overlay =
        '<g class="ys-map-pulse">' +
        '  <circle cx="' + coords.x + '" cy="' + coords.y + '" r="46" fill="#1b4d3e" fill-opacity="0.16" stroke="#1b4d3e" stroke-width="2" stroke-dasharray="6 4"/>' +
        '  <circle cx="' + coords.x + '" cy="' + coords.y + '" r="17" fill="#1b4d3e" fill-opacity="0.22"/>' +
        '  <text x="' + coords.x + '" y="' + (coords.y + 4) + '" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#08261d">~0.5 mi</text>' +
        '</g>';
    }

    return (
      '<svg viewBox="0 0 380 196" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bexley Ohio neighborhood map">' +
      '<rect width="380" height="196" fill="#f1ece0"/>' +
      '<!-- Alum Creek & Botanical Parks -->' +
      '<path d="M44 0 Q58 66 36 122 T54 196 L24 196 Q12 126 26 70 T16 0 Z" fill="#bcd9e3" opacity="0.9"/>' +
      '<rect x="66" y="14" width="68" height="46" rx="10" fill="#cde3cf"/>' +
      '<rect x="272" y="134" width="86" height="44" rx="10" fill="#cde3cf"/>' +
      '<circle cx="80" cy="28" r="7" fill="#9bc5a2" opacity="0.7"/>' +
      '<circle cx="118" cy="48" r="6" fill="#9bc5a2" opacity="0.7"/>' +
      '<circle cx="342" cy="148" r="8" fill="#9bc5a2" opacity="0.7"/>' +
      '<!-- Major Bexley Corridors -->' +
      '<line x1="0" y1="50" x2="380" y2="50" stroke="#fffdf9" stroke-width="7.5"/>' +
      '<line x1="0" y1="50" x2="380" y2="50" stroke="#d5cdbf" stroke-width="1"/>' +
      '<line x1="0" y1="124" x2="380" y2="124" stroke="#fffdf9" stroke-width="8.5"/>' +
      '<line x1="0" y1="124" x2="380" y2="124" stroke="#d5cdbf" stroke-width="1"/>' +
      '<line x1="146" y1="0" x2="146" y2="196" stroke="#fffdf9" stroke-width="5.5"/>' +
      '<line x1="238" y1="0" x2="238" y2="196" stroke="#fffdf9" stroke-width="5.5"/>' +
      '<line x1="306" y1="0" x2="306" y2="196" stroke="#fffdf9" stroke-width="4.5"/>' +
      '<line x1="94" y1="50" x2="94" y2="196" stroke="#fffdf9" stroke-width="4"/>' +
      '<!-- Street & Civic Labels -->' +
      '<text x="166" y="44" font-family="DM Sans, sans-serif" font-size="9" font-weight="700" fill="#5c635b">E BROAD ST</text>' +
      '<text x="162" y="118" font-family="DM Sans, sans-serif" font-size="9" font-weight="700" fill="#5c635b">E MAIN ST</text>' +
      '<text x="74" y="40" font-family="DM Sans, sans-serif" font-size="8.5" font-weight="700" fill="#1b4d3e">Jeffrey Park</text>' +
      '<text x="278" y="160" font-family="DM Sans, sans-serif" font-size="8.5" font-weight="700" fill="#1b4d3e">Capital Univ.</text>' +
      '<text x="154" y="92" font-family="DM Sans, sans-serif" font-size="8" fill="#6b726a">Bexley HS</text>' +
      overlay +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------------
     Editorial Bulletin Card Component (Reused on Board, Preview & Confirm)
     ------------------------------------------------------------------------ */
  function renderSignCardHtml(sign, options) {
    const opts = options || {};
    const isPreview = Boolean(opts.isPreview);
    const isApplied = state.appliedIds.has(sign.id);
    const badgeClass = sign.category === 'volunteer' ? 'volunteer' : 'event';
    const ctaLabel =
      sign.category === 'volunteer'
        ? isApplied
          ? '✓ Applied'
          : 'Apply'
        : isApplied
        ? '✓ Attending'
        : 'Attend';

    return (
      '<article class="ys-sign-card">' +
      '  <div class="ys-card-banner">' +
      '    <img src="' + esc(getArtUrl(sign.artwork)) + '" alt="' + esc(sign.artworkAlt || sign.title) + '" loading="lazy" />' +
      '    <span class="ys-cat-badge ' + badgeClass + ' ys-banner-top-badge">' + esc(sign.categoryLabel) + '</span>' +
      '    <span class="ys-banner-pill">' + esc(sign.date) + '</span>' +
      '    <span class="ys-banner-pill' + (sign.paid ? ' is-paid' : '') + '">' + esc(sign.payText) + '</span>' +
      '  </div>' +
      '  <div class="ys-card-head">' +
      '    <div class="ys-card-author">' +
      '      <span class="ys-avatar" style="background:' + esc(sign.avatarBg || '#1b4d3e') + ';">' + esc(sign.initials || 'YS') + '</span>' +
      '      <div class="ys-author-meta">' +
      '        <div class="ys-author-name">' + esc(sign.author) + '</div>' +
      '        <div class="ys-author-sub">' + esc(sign.neighborhood) + '</div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="ys-card-body">' +
      '    <h4 class="ys-card-title">' + esc(sign.title) + '</h4>' +
      '    <p class="ys-card-desc">' + esc(sign.description) + '</p>' +
      (sign.fundedBy
        ? '<div class="ys-funded-note">✓ ' + esc(sign.fundedBy) + '</div>'
        : '') +
      '    <div class="ys-card-footer">' +
      (isPreview
        ? '<span style="font-size:0.74rem;color:#4c534d;font-weight:600;">🔒 Blurred radius on public board</span>' +
          '<span class="ys-btn-solid" style="opacity:0.9;cursor:default;">' + (sign.category === 'volunteer' ? 'Apply' : 'Attend') + '</span>'
        : '<button type="button" class="ys-btn-outline" data-open-message="' + esc(sign.id) + '">Message</button>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">' +
          '  <button type="button" class="ys-btn-tonal" data-open-sign="' + esc(sign.id) + '">Map</button>' +
          '  <button type="button" class="' + (isApplied ? 'ys-btn-emerald' : 'ys-btn-solid') + '" data-open-sign="' + esc(sign.id) + '">' + ctaLabel + '</button>' +
          '</div>') +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------------
     Main View Renderers
     ------------------------------------------------------------------------ */
  function getFilteredSigns() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.signs.filter(function (s) {
      if (state.category === 'volunteer' && s.category !== 'volunteer') return false;
      if (state.category === 'event' && s.category !== 'event') return false;
      if (state.category === 'paid' && !s.paid) return false;
      if (q) {
        const hay = (s.title + ' ' + s.author + ' ' + s.description + ' ' + s.neighborhood).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderBoardView() {
    const filtered = getFilteredSigns();
    return (
      '<div class="ys-board-hero">' +
      '  <div>' +
      '    <div class="ys-board-kicker">Bexley, Ohio · 43209 · Sunlit Bulletin</div>' +
      '    <h3>Neighborhood Board</h3>' +
      '    <div style="font-size:0.8rem;color:#4c534d;">Verified local listings · Exact addresses hidden until host approval</div>' +
      '  </div>' +
      '  <button type="button" class="ys-btn-solid" data-ys-nav="create">+ Post a Sign</button>' +
      '</div>' +
      '<div class="ys-search-bar">' +
      '  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="6" stroke="#4c534d" stroke-width="1.8"/><path d="M13.5 13.5L17.5 17.5" stroke="#4c534d" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '  <input id="ys-search-input" type="search" placeholder="Search volunteer work, yard sales, library flyers..." value="' + esc(state.searchQuery) + '" aria-label="Search Bexley community signs" />' +
      '</div>' +
      '<div class="ys-filter-row" role="group" aria-label="Filter signs by category">' +
      '  <button type="button" class="ys-filter-chip' + (state.category === 'all' ? ' active' : '') + '" data-ys-cat="all" aria-pressed="' + (state.category === 'all' ? 'true' : 'false') + '"><span class="ys-chip-check" aria-hidden="true">✓</span>All Signs (' + state.signs.length + ')</button>' +
      '  <button type="button" class="ys-filter-chip' + (state.category === 'volunteer' ? ' active' : '') + '" data-ys-cat="volunteer" aria-pressed="' + (state.category === 'volunteer' ? 'true' : 'false') + '"><span class="ys-chip-check" aria-hidden="true">✓</span>Volunteer Work</button>' +
      '  <button type="button" class="ys-filter-chip' + (state.category === 'event' ? ' active' : '') + '" data-ys-cat="event" aria-pressed="' + (state.category === 'event' ? 'true' : 'false') + '"><span class="ys-chip-check" aria-hidden="true">✓</span>Community Events</button>' +
      '  <button type="button" class="ys-filter-chip' + (state.category === 'paid' ? ' active' : '') + '" data-ys-cat="paid" aria-pressed="' + (state.category === 'paid' ? 'true' : 'false') + '"><span class="ys-chip-check" aria-hidden="true">✓</span>Paid / Funded</button>' +
      '</div>' +
      (filtered.length === 0
        ? '<div class="ys-form-card" style="text-align:center;padding:28px;">' +
          '  <div style="font-weight:700;color:#1b211c;margin-bottom:4px;">No signs match that filter</div>' +
          '  <div style="font-size:0.8rem;color:#4c534d;margin-bottom:12px;">Try clearing your search or posting a new sign for Bexley neighbors.</div>' +
          '  <div><button type="button" class="ys-btn-outline" data-ys-cat="all" id="ys-reset-search">Reset Filters</button></div>' +
          '</div>'
        : '<div class="ys-cards-grid">' +
          filtered.map(function (s) { return renderSignCardHtml(s); }).join('') +
          '</div>')
    );
  }

  function renderCreateView() {
    const d = state.draft;
    return (
      '<div class="ys-view-header">' +
      '  <div>' +
      '    <div class="ys-board-kicker">Journey 1 · Linear 3-Step Flow</div>' +
      '    <h3>Create a Sign</h3>' +
      '  </div>' +
      '  <div class="ys-stepper" aria-label="Posting progress">' +
      '    <span class="ys-step-dot active">1. Details</span>' +
      '    <span class="ys-step-dot">2. Preview</span>' +
      '    <span class="ys-step-dot">3. Live &amp; Mail</span>' +
      '  </div>' +
      '</div>' +
      '<div class="ys-form-card">' +
      '  <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-bottom:10px;border-bottom:1px dashed #d5cdbf;">' +
      '    <span style="font-size:0.8rem;color:#4c534d;font-weight:600;">Want to test the 2022 usability study scenario?</span>' +
      '    <button type="button" class="ys-btn-tonal" id="ys-load-example">Load Library Flyer Example</button>' +
      '  </div>' +
      '  <div class="ys-field-row">' +
      '    <div class="ys-field">' +
      '      <label for="ys-f-title">Sign Title</label>' +
      '      <input id="ys-f-title" type="text" value="' + esc(d.title) + '" placeholder="e.g., Help Needed Handing Out Flyers" />' +
      '    </div>' +
      '    <div class="ys-field">' +
      '      <label for="ys-f-author">Host / Organization</label>' +
      '      <input id="ys-f-author" type="text" value="' + esc(d.author) + '" placeholder="Your name or civic org" />' +
      '    </div>' +
      '  </div>' +
      '  <div class="ys-field-row">' +
      '    <div class="ys-field">' +
      '      <label for="ys-f-cat">Category (Separated per UXR Finding)</label>' +
      '      <select id="ys-f-cat">' +
      '        <option value="volunteer"' + (d.category === 'volunteer' ? ' selected' : '') + '>Volunteer Work / Service</option>' +
      '        <option value="event"' + (d.category === 'event' ? ' selected' : '') + '>Community Event / Social</option>' +
      '      </select>' +
      '    </div>' +
      '    <div class="ys-field">' +
      '      <label for="ys-f-pay">Compensation or Entry</label>' +
      '      <input id="ys-f-pay" type="text" value="' + esc(d.payText) + '" placeholder="e.g., $80 for 4 Hours or Free RSVP" />' +
      '    </div>' +
      '  </div>' +
      '  <div class="ys-field-row">' +
      '    <div class="ys-field">' +
      '      <label for="ys-f-date">Date &amp; Time</label>' +
      '      <input id="ys-f-date" type="text" value="' + esc(d.date) + '" />' +
      '    </div>' +
      '    <div class="ys-field">' +
      '      <label for="ys-f-addr">Exact Address (Private Until Approved)</label>' +
      '      <input id="ys-f-addr" type="text" value="' + esc(d.exactAddress) + '" />' +
      '    </div>' +
      '  </div>' +
      '  <div class="ys-field">' +
      '    <label for="ys-f-desc">Description</label>' +
      '    <textarea id="ys-f-desc">' + esc(d.description) + '</textarea>' +
      '  </div>' +
      '  <div class="ys-privacy-toggle-box">' +
      '    <div>' +
      '      <div style="font-size:0.82rem;font-weight:700;color:#08261d;">🔒 Approximate Geolocation Radius (~0.5 mi)</div>' +
      '      <div style="font-size:0.75rem;color:#1b4d3e;">Masks your exact address on public boards and unlocks it only after you approve a volunteer.</div>' +
      '    </div>' +
      '    <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.78rem;font-weight:700;color:#08261d;cursor:pointer;white-space:nowrap;">' +
      '      <input id="ys-f-blur" type="checkbox"' + (d.blurLocation ? ' checked' : '') + ' /> Enabled' +
      '    </label>' +
      '  </div>' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:4px;">' +
      '    <button type="button" class="ys-btn-outline" data-ys-nav="board">Cancel</button>' +
      '    <button type="button" class="ys-btn-solid" id="ys-go-preview">Preview Sign →</button>' +
      '  </div>' +
      '</div>'
    );
  }

  function buildDraftSignObj() {
    const d = state.draft;
    const isPaid = /\$|\bpaid\b|\bstipend\b/i.test(d.payText || '');
    const initials = (d.author || 'YS')
      .split(/\s+/)
      .slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase(); })
      .join('');
    return {
      id: 'draft-preview',
      author: d.author || 'Bexley Neighbor',
      initials: initials || 'BN',
      avatarBg: d.category === 'volunteer' ? '#1b4d3e' : '#b44c2e',
      neighborhood: d.neighborhood || 'Bexley, OH · 0.4 mi',
      category: d.category || 'volunteer',
      categoryLabel: d.category === 'volunteer' ? 'Volunteer Work' : 'Community Event',
      paid: isPaid,
      payText: d.payText || 'Free · Open to All',
      fundedBy: isPaid ? (d.fundedBy || 'Community-Funded · Bexley Outreach') : '',
      title: d.title || 'Neighborhood Community Sign',
      date: d.date || 'Upcoming · Bexley, OH',
      description: d.description || 'Local community sign posted via YardSign.',
      exactAddress: d.exactAddress || '2411 E Main St, Bexley, OH 43209',
      mapCoords: { x: 242, y: 122 },
      artwork: d.artwork || 'flyers',
      artworkAlt: d.artworkAlt || 'Illustrated neighborhood community notice kiosk',
      blurLocation: d.blurLocation !== false,
      spotsLeft: 3,
      phoneRsvp: '(614) 555-0180 · Code #512'
    };
  }

  function renderPreviewView() {
    const previewSign = buildDraftSignObj();
    const isMobile = state.device === 'mobile';
    const step = state.mobilePreviewStep;

    const boardColHtml =
      '<div>' +
      '  <div class="ys-preview-col-label">' + (isMobile ? 'Page 1 of 2 · Community Board Card' : '1. Community Board View') + '</div>' +
      renderSignCardHtml(previewSign, { isPreview: true }) +
      '</div>';

    const detailColHtml =
      '<div>' +
      '  <div class="ys-preview-col-label">' + (isMobile ? 'Page 2 of 2 · Application Detail &amp; Privacy Map' : '2. Application Detail &amp; Privacy Map') + '</div>' +
      '  <div class="ys-map-card">' +
      '    <div class="ys-map-canvas">' +
      renderBexleyMapSvg(previewSign, !previewSign.blurLocation, false) +
      '      <span class="ys-map-badge' + (previewSign.blurLocation ? '' : ' is-unlocked') + '">' +
      (previewSign.blurLocation
        ? '🔒 ~0.5 mi Privacy Radius · Exact address hidden'
        : '📍 Exact Address Visible: ' + esc(previewSign.exactAddress)) +
      '      </span>' +
      '    </div>' +
      '    <div style="padding:14px 16px;">' +
      '      <div style="font-family:Fraunces,Georgia,serif;font-weight:700;font-size:1.02rem;color:#1b211c;margin-bottom:4px;">' + esc(previewSign.title) + '</div>' +
      '      <div style="font-size:0.78rem;color:#4c534d;margin-bottom:10px;">' + esc(previewSign.date) + ' · ' + esc(previewSign.payText) + '</div>' +
      '      <div style="font-size:0.75rem;color:#08261d;background:#cde8dc;border-radius:8px;padding:8px 10px;">' +
      (previewSign.blurLocation
        ? '✓ Neighbors see only the Bexley neighborhood blur until you approve their request.'
        : '⚠ Exact address is publicly shown on this sign.') +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    let bodyHtml = '';
    let footerHtml = '';

    if (isMobile) {
      bodyHtml =
        '<div style="background:#fce1d7;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:0.76rem;color:#451506;display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
        '  <span><strong>UXR Validated Pattern:</strong> Split 2-Step Mobile Preview</span>' +
        '  <span style="font-weight:700;white-space:nowrap;">Page ' + step + ' of 2</span>' +
        '</div>' +
        '<div class="ys-preview-grid">' +
        (step === 1 ? boardColHtml : detailColHtml) +
        '</div>';

      footerHtml =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
        (step === 1
          ? '<button type="button" class="ys-btn-outline" data-ys-nav="create">← Edit Details</button>' +
            '<button type="button" class="ys-btn-solid" id="ys-mob-step-next">Next: Privacy Map (2/2) →</button>'
          : '<button type="button" class="ys-btn-outline" id="ys-mob-step-prev">← Back to Card (1/2)</button>' +
            '<button type="button" class="ys-btn-emerald" id="ys-publish-sign">Publish Sign ✓</button>') +
        '</div>';
    } else {
      bodyHtml =
        '<div style="background:#dfe9df;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:0.77rem;color:#13251c;">' +
        '  <strong>Responsive Parity:</strong> Wide viewports show Board Card &amp; Privacy Map side-by-side. Switch to <strong>Mobile</strong> above to inspect the validated 2-step split preview.' +
        '</div>' +
        '<div class="ys-preview-grid">' +
        boardColHtml +
        detailColHtml +
        '</div>';

      footerHtml =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
        '  <button type="button" class="ys-btn-outline" data-ys-nav="create">← Edit Details</button>' +
        '  <button type="button" class="ys-btn-emerald" id="ys-publish-sign">Publish Sign to Bexley Board ✓</button>' +
        '</div>';
    }

    return (
      '<div class="ys-view-header">' +
      '  <div>' +
      '    <div class="ys-board-kicker">Step 2 · Adaptive Dual / Split Preview</div>' +
      '    <h3>Preview Your Sign</h3>' +
      '  </div>' +
      '  <div class="ys-stepper">' +
      '    <span class="ys-step-dot done">✓ Details</span>' +
      '    <span class="ys-step-dot active">2. Preview</span>' +
      '    <span class="ys-step-dot">3. Live &amp; Mail</span>' +
      '  </div>' +
      '</div>' +
      bodyHtml +
      footerHtml
    );
  }

  function renderConfirmedView() {
    const sign = state.lastPublished || buildDraftSignObj();
    return (
      '<div class="ys-view-header">' +
      '  <div>' +
      '    <div class="ys-board-kicker">Step 3 · Live on Neighborhood Board</div>' +
      '    <h3>Sign Posted!</h3>' +
      '  </div>' +
      '  <div class="ys-stepper">' +
      '    <span class="ys-step-dot done">✓ Details</span>' +
      '    <span class="ys-step-dot done">✓ Preview</span>' +
      '    <span class="ys-step-dot done">✓ Live</span>' +
      '  </div>' +
      '</div>' +
      '<div class="ys-confirm-banner">' +
      '  <div>' +
      '    <div style="font-family:Fraunces,Georgia,serif;font-weight:700;font-size:1.02rem;color:#08261d;">✓ Published to Bexley, OH Neighborhood Board</div>' +
      '    <div style="font-size:0.78rem;color:#1b4d3e;">Exact address stays protected inside a 0.5-mile radius until you approve applicants.</div>' +
      '  </div>' +
      '  <button type="button" class="ys-btn-solid" data-ys-nav="board">View Live on Board →</button>' +
      '</div>' +
      '<div class="ys-inline-tip">' +
      '  <div style="max-width:440px;">' +
      '    <div style="font-size:0.69rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#b44c2e;margin-bottom:3px;">Inline Accessibility Tip · Off-Platform Reach</div>' +
      '    <div style="font-family:Fraunces,Georgia,serif;font-weight:700;font-size:0.98rem;color:#451506;margin-bottom:3px;">Reach neighbors without smartphones via Free Physical Postcard</div>' +
      '    <div style="font-size:0.77rem;color:#451506;opacity:0.9;">YardSign prints and mails up to 25 illustrated 4×6 postcards with a toll-free phone RSVP code to nearby Bexley households at zero cost.</div>' +
      '  </div>' +
      '  <button type="button" class="' + (state.mailoutScheduled ? 'ys-btn-solid' : 'ys-btn-emerald') + '" id="ys-open-mailout">' +
      (state.mailoutScheduled ? '✓ Mailout Scheduled (25 Homes)' : 'Inspect &amp; Flip Free Postcard') +
      '  </button>' +
      '</div>' +
      '<div class="ys-preview-grid">' +
      '  <div>' +
      '    <div class="ys-preview-col-label">Live Board Card</div>' +
      renderSignCardHtml(sign, { isPreview: true }) +
      '  </div>' +
      '  <div>' +
      '    <div class="ys-preview-col-label">Protected Privacy Radius</div>' +
      '    <div class="ys-map-card">' +
      '      <div class="ys-map-canvas">' +
      renderBexleyMapSvg(sign, false, false) +
      '        <span class="ys-map-badge">🔒 ~0.5 mi Privacy Radius Active</span>' +
      '      </div>' +
      '      <div style="padding:14px 16px;font-size:0.78rem;color:#4c534d;">' +
      '        Neighbors can also RSVP offline using <strong>' + esc(sign.phoneRsvp) + '</strong> via the Bexley Public Library desk.' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderMapDirectoryView() {
    return (
      '<div class="ys-view-header">' +
      '  <div>' +
      '    <div class="ys-board-kicker">Geolocation Safety · Bexley, OH</div>' +
      '    <h3>Neighborhood Privacy Map</h3>' +
      '  </div>' +
      '  <button type="button" class="ys-btn-outline" data-ys-nav="board">← Back to Cards</button>' +
      '</div>' +
      '<div class="ys-map-card" style="margin-bottom:16px;">' +
      '  <div class="ys-map-canvas" style="height:248px;">' +
      renderBexleyMapSvg(null, false, true) +
      '    <span class="ys-map-badge">Click any zone pin to inspect &amp; test Host Approval unlock</span>' +
      '  </div>' +
      '</div>' +
      '<div class="ys-cards-grid">' +
      state.signs
        .map(function (s) {
          const unlocked = state.approvedIds.has(s.id);
          return (
            '<div class="ys-form-card" style="padding:14px 16px;gap:8px;">' +
            '  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
            '    <strong style="font-family:Fraunces,Georgia,serif;font-size:0.94rem;color:#1b211c;">' + esc(s.title) + '</strong>' +
            '    <span class="ys-cat-badge ' + (s.category === 'volunteer' ? 'volunteer' : 'event') + '">' + (unlocked ? 'Exact Pin' : '~0.5 mi') + '</span>' +
            '  </div>' +
            '  <div style="font-size:0.76rem;color:#4c534d;">' + esc(unlocked ? s.exactAddress : s.neighborhood + ' · Blurred until approved') + '</div>' +
            '  <div><button type="button" class="ys-btn-tonal" data-open-sign="' + esc(s.id) + '">Inspect &amp; Apply</button></div>' +
            '</div>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function renderMessagesView() {
    return (
      '<div class="ys-view-header">' +
      '  <div>' +
      '    <div class="ys-board-kicker">Direct Coordination · Zero Social Login</div>' +
      '    <h3>Neighbor Inbox</h3>' +
      '  </div>' +
      '  <button type="button" class="ys-btn-outline" data-ys-nav="board">← Back to Board</button>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:12px;">' +
      state.messages
        .map(function (m) {
          return (
            '<div class="ys-form-card" style="padding:16px;gap:8px;">' +
            '  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '    <div class="ys-card-author">' +
            '      <span class="ys-avatar" style="background:' + esc(m.avatarBg) + ';">' + esc(m.initials) + '</span>' +
            '      <div>' +
            '        <div class="ys-author-name">' + esc(m.sender) + '</div>' +
            '        <div class="ys-author-sub">Re: ' + esc(m.signTitle) + '</div>' +
            '      </div>' +
            '    </div>' +
            '    <span style="font-size:0.72rem;color:#4c534d;">' + esc(m.time) + '</span>' +
            '  </div>' +
            '  <p style="margin:0;font-size:0.83rem;color:#4c534d;">' + esc(m.body) + '</p>' +
            '</div>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     M3 Dialog Renderers (Apply + Pin-Drop / Message / 3D Flippable Postcard)
     ------------------------------------------------------------------------ */
  function openSignModal(signId) {
    const sign = state.signs.find(function (s) { return s.id === signId; });
    if (!sign) return;
    state.activeModal = { type: 'sign', signId: signId };
    renderModal();
  }

  function openMessageModal(signId) {
    const sign = state.signs.find(function (s) { return s.id === signId; });
    if (!sign) return;
    state.activeModal = { type: 'message', signId: signId };
    renderModal();
  }

  function openMailoutModal() {
    state.postcardFlipped = state.mailoutScheduled;
    state.activeModal = { type: 'mailout' };
    renderModal();
  }

  function closeModal() {
    state.activeModal = null;
    modalBackdrop.classList.remove('open');
    modalContent.innerHTML = '';
  }

  function renderModal() {
    if (!state.activeModal) {
      modalBackdrop.classList.remove('open');
      return;
    }

    if (state.activeModal.type === 'sign') {
      const sign = state.signs.find(function (s) { return s.id === state.activeModal.signId; });
      if (!sign) return closeModal();
      const isApplied = state.appliedIds.has(sign.id);
      const isUnlocked = state.approvedIds.has(sign.id);

      modalContent.innerHTML =
        '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:14px;">' +
        '  <div>' +
        '    <span class="ys-cat-badge ' + (sign.category === 'volunteer' ? 'volunteer' : 'event') + '" style="display:inline-block;margin-bottom:6px;box-shadow:none;">' + esc(sign.categoryLabel) + ' · ' + esc(sign.payText) + '</span>' +
        '    <h4 style="font-family:Fraunces,Georgia,serif;font-size:1.18rem;margin:0;color:#1b211c;">' + esc(sign.title) + '</h4>' +
        '    <div style="font-size:0.78rem;color:#4c534d;margin-top:2px;">Hosted by ' + esc(sign.author) + ' · ' + esc(sign.date) + '</div>' +
        '  </div>' +
        '  <button type="button" class="ys-btn-outline" id="ys-modal-close" aria-label="Close dialog" style="padding:0 12px;">✕</button>' +
        '</div>' +
        '<div class="ys-map-card" style="margin-bottom:14px;">' +
        '  <div class="ys-map-canvas">' +
        renderBexleyMapSvg(sign, isUnlocked, false) +
        '    <span class="ys-map-badge' + (isUnlocked ? ' is-unlocked' : '') + '">' +
        (isUnlocked
          ? '✓ Host Approved · ' + esc(sign.exactAddress)
          : '🔒 ~0.5 mi Approximate Zone · Hidden until host approves') +
        '    </span>' +
        '  </div>' +
        '</div>' +
        '<p style="font-size:0.84rem;color:#4c534d;margin:0 0 12px;">' + esc(sign.description) + '</p>' +
        '<div style="font-size:0.75rem;color:#13251c;background:#dfe9df;border-radius:10px;padding:10px 12px;margin-bottom:14px;">' +
        '  <strong>No-Smartphone RSVP:</strong> Call ' + esc(sign.phoneRsvp) + ' or sign up at the Bexley Library community terminal.' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px dashed #d5cdbf;">' +
        '  <button type="button" class="ys-btn-tonal" id="ys-toggle-approve">' +
        (isUnlocked ? '🔒 Re-Lock Privacy Radius' : 'Simulate Host Approval →') +
        '  </button>' +
        '  <button type="button" class="' + (isApplied ? 'ys-btn-emerald' : 'ys-btn-solid') + '" id="ys-submit-apply">' +
        (isApplied
          ? '✓ Application Sent'
          : sign.category === 'volunteer'
          ? 'Submit Volunteer Application'
          : 'Confirm Neighborhood RSVP') +
        '  </button>' +
        '</div>';

      modalBackdrop.classList.add('open');

      document.getElementById('ys-modal-close').addEventListener('click', closeModal);
      document.getElementById('ys-toggle-approve').addEventListener('click', function () {
        if (state.approvedIds.has(sign.id)) {
          state.approvedIds.delete(sign.id);
        } else {
          state.approvedIds.add(sign.id);
          state.appliedIds.add(sign.id);
        }
        render();
        renderModal();
      });
      document.getElementById('ys-submit-apply').addEventListener('click', function () {
        state.appliedIds.add(sign.id);
        render();
        renderModal();
      });
      return;
    }

    if (state.activeModal.type === 'message') {
      const sign = state.signs.find(function (s) { return s.id === state.activeModal.signId; });
      if (!sign) return closeModal();

      modalContent.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">' +
        '  <div>' +
        '    <h4 style="font-family:Fraunces,Georgia,serif;font-size:1.12rem;margin:0;color:#1b211c;">Message ' + esc(sign.author) + '</h4>' +
        '    <div style="font-size:0.76rem;color:#4c534d;">Re: ' + esc(sign.title) + '</div>' +
        '  </div>' +
        '  <button type="button" class="ys-btn-outline" id="ys-modal-close" aria-label="Close dialog" style="padding:0 12px;">✕</button>' +
        '</div>' +
        '<div class="ys-field" style="margin-bottom:14px;">' +
        '  <label for="ys-msg-input">Your Message</label>' +
        '  <textarea id="ys-msg-input" placeholder="Introduce yourself or ask about timing, parking, or supplies...">Hi! I live in Bexley and would love to help out with this. Is there anything I should bring?</textarea>' +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;gap:8px;">' +
        '  <button type="button" class="ys-btn-outline" id="ys-modal-cancel">Cancel</button>' +
        '  <button type="button" class="ys-btn-solid" id="ys-send-msg-btn">Send Direct Message</button>' +
        '</div>';

      modalBackdrop.classList.add('open');
      document.getElementById('ys-modal-close').addEventListener('click', closeModal);
      document.getElementById('ys-modal-cancel').addEventListener('click', closeModal);
      document.getElementById('ys-send-msg-btn').addEventListener('click', function () {
        const txt = (document.getElementById('ys-msg-input').value || '').trim();
        if (!txt) return;
        state.messages.unshift({
          id: 'msg-' + Date.now(),
          sender: 'You → ' + sign.author,
          initials: 'RW',
          avatarBg: '#1b211c',
          signTitle: sign.title,
          time: 'Just now',
          unread: false,
          body: txt
        });
        closeModal();
        state.view = 'messages';
        render();
      });
      return;
    }

    if (state.activeModal.type === 'mailout') {
      const sign = state.lastPublished || buildDraftSignObj();
      modalContent.innerHTML =
        '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:8px;">' +
        '  <div>' +
        '    <div style="font-size:0.69rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#b44c2e;">Off-Platform Accessibility Flow</div>' +
        '    <h4 style="font-family:Fraunces,Georgia,serif;font-size:1.16rem;margin:2px 0 0;color:#1b211c;">Free Neighborhood Postcard Mailout</h4>' +
        '  </div>' +
        '  <button type="button" class="ys-btn-outline" id="ys-modal-close" aria-label="Close dialog" style="padding:0 12px;">✕</button>' +
        '</div>' +
        '<p style="font-size:0.79rem;color:#4c534d;margin:0 0 10px;">Designed for non-smartphone residents: YardSign mails physical 4×6 illustrated postcards to 25 nearby Bexley households with large-print details and a phone RSVP code.</p>' +
        '<div class="ys-postcard-stage">' +
        '  <div class="ys-postcard-inner' + (state.postcardFlipped ? ' is-flipped' : '') + '" id="ys-postcard-inner">' +
        '    <!-- FRONT OF PHYSICAL POSTCARD -->' +
        '    <div class="ys-postcard-face ys-postcard-front">' +
        '      <img src="' + esc(getArtUrl(sign.artwork)) + '" alt="' + esc(sign.title) + '" />' +
        '      <div class="ys-postcard-front-content">' +
        '        <div style="font-size:0.64rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fdefd0;margin-bottom:4px;">YardSign · Bexley Civic Bulletin</div>' +
        '        <div style="font-family:Fraunces,Georgia,serif;font-size:1.2rem;font-weight:700;line-height:1.15;margin-bottom:6px;">' + esc(sign.title) + '</div>' +
        '        <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:0.7rem;font-weight:700;">' +
        '          <span style="background:rgba(255,253,249,0.94);color:#1b211c;padding:3px 8px;border-radius:6px;">' + esc(sign.date) + '</span>' +
        '          <span style="background:#b44c2e;color:#fffdf9;padding:3px 8px;border-radius:6px;">' + esc(sign.payText) + '</span>' +
        '        </div>' +
        '      </div>' +
        '    </div>' +
        '    <!-- BACK OF PHYSICAL POSTCARD (USPS + PHONE RSVP + INK STAMP) -->' +
        '    <div class="ys-postcard-face ys-postcard-back">' +
        (state.mailoutScheduled
          ? '<div class="ys-usps-ink-stamp">USPS Civic Drop ✓</div>'
          : '') +
        '      <div style="border-right:1px solid #d5cdbf;padding-right:12px;">' +
        '        <div style="font-size:0.64rem;font-weight:700;color:#1b4d3e;text-transform:uppercase;letter-spacing:0.07em;">Large-Print Community Notice</div>' +
        '        <div style="font-family:Fraunces,Georgia,serif;font-size:0.96rem;font-weight:700;color:#1b211c;margin:4px 0;">' + esc(sign.title) + '</div>' +
        '        <div style="font-size:0.73rem;color:#4c534d;margin-bottom:8px;">' + esc(sign.date) + ' · <strong>' + esc(sign.payText) + '</strong></div>' +
        '        <div style="font-size:0.72rem;color:#08261d;background:#cde8dc;padding:5px 8px;border-radius:6px;font-weight:700;">Phone RSVP: ' + esc(sign.phoneRsvp) + '</div>' +
        '      </div>' +
        '      <div>' +
        '        <span class="ys-postcard-stamp-box">Prepaid Civic Postage</span>' +
        '        <div style="font-size:0.76rem;font-weight:700;color:#1b211c;">Current Resident</div>' +
        '        <div style="font-size:0.72rem;color:#4c534d;">Within 0.5 mi of E Main St</div>' +
        '        <div style="font-size:0.72rem;color:#4c534d;">Bexley, OH 43209</div>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:12px;">' +
        '  <button type="button" class="ys-btn-tonal" id="ys-flip-postcard">' +
        (state.postcardFlipped ? '↻ Show Postcard Front' : '↻ Flip to Back (USPS &amp; Phone RSVP)') +
        '  </button>' +
        '  <button type="button" class="' + (state.mailoutScheduled ? 'ys-btn-solid' : 'ys-btn-emerald') + '" id="ys-confirm-mailout">' +
        (state.mailoutScheduled ? '✓ Scheduled (25 Homes · $0)' : 'Schedule Free Mailout ($0)') +
        '  </button>' +
        '</div>';

      modalBackdrop.classList.add('open');
      document.getElementById('ys-modal-close').addEventListener('click', closeModal);
      document.getElementById('ys-flip-postcard').addEventListener('click', function () {
        state.postcardFlipped = !state.postcardFlipped;
        const inner = document.getElementById('ys-postcard-inner');
        if (inner) inner.classList.toggle('is-flipped', state.postcardFlipped);
        const btn = document.getElementById('ys-flip-postcard');
        if (btn) {
          btn.textContent = state.postcardFlipped
            ? '↻ Show Postcard Front'
            : '↻ Flip to Back (USPS & Phone RSVP)';
        }
      });
      document.getElementById('ys-confirm-mailout').addEventListener('click', function () {
        state.mailoutScheduled = true;
        state.postcardFlipped = true;
        render();
        renderModal();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Sync Navigation Active States & Render Full App Shell
     ------------------------------------------------------------------------ */
  function syncNavChrome() {
    deviceFrame.setAttribute('data-device', state.device);
    deviceFrame.classList.toggle('show-tokens', state.showTokens);

    root.querySelectorAll('[data-ys-device]').forEach(function (btn) {
      const active = btn.getAttribute('data-ys-device') === state.device;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    root.querySelectorAll('[data-ys-jump]').forEach(function (btn) {
      const target = btn.getAttribute('data-ys-jump');
      let active = false;
      if (target === 'board' && state.view === 'board') active = true;
      if (target === 'create' && state.view === 'create') active = true;
      if (target === 'preview' && state.view === 'preview') active = true;
      if (target === 'mailout' && state.view === 'confirmed') active = true;
      btn.classList.toggle('active', active);
    });

    if (tokenToggleBtn) {
      tokenToggleBtn.setAttribute('aria-pressed', state.showTokens ? 'true' : 'false');
      tokenToggleBtn.classList.toggle('active', state.showTokens);
    }

    root.querySelectorAll('[data-ys-nav]').forEach(function (btn) {
      const navTarget = btn.getAttribute('data-ys-nav');
      const isActive =
        navTarget === state.view ||
        (navTarget === 'create' && (state.view === 'preview' || state.view === 'confirmed'));
      btn.classList.toggle('active', isActive);
    });

    const mobFab = document.getElementById('ys-mob-fab');
    if (mobFab) {
      const hideFab = state.view === 'create' || state.view === 'preview' || state.view === 'confirmed';
      mobFab.classList.toggle('is-hidden', hideFab);
    }

    const boardCount = document.getElementById('ys-count-board');
    const msgCount = document.getElementById('ys-count-messages');
    if (boardCount) boardCount.textContent = String(state.signs.length);
    if (msgCount) msgCount.textContent = String(state.messages.length);
  }

  function bindMainViewEvents() {
    const searchInput = document.getElementById('ys-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.searchQuery = e.target.value;
        const caret = e.target.selectionStart;
        render();
        const nextInput = document.getElementById('ys-search-input');
        if (nextInput) {
          nextInput.focus();
          if (typeof caret === 'number') nextInput.setSelectionRange(caret, caret);
        }
      });
    }

    mainScroll.querySelectorAll('[data-ys-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.category = btn.getAttribute('data-ys-cat');
        if (btn.id === 'ys-reset-search') state.searchQuery = '';
        render();
      });
    });

    mainScroll.querySelectorAll('[data-open-sign]').forEach(function (el) {
      el.addEventListener('click', function () {
        openSignModal(el.getAttribute('data-open-sign'));
      });
    });

    mainScroll.querySelectorAll('[data-open-message]').forEach(function (el) {
      el.addEventListener('click', function () {
        openMessageModal(el.getAttribute('data-open-message'));
      });
    });

    mainScroll.querySelectorAll('[data-ys-nav]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.view = el.getAttribute('data-ys-nav');
        render();
      });
    });

    const loadExampleBtn = document.getElementById('ys-load-example');
    if (loadExampleBtn) {
      loadExampleBtn.addEventListener('click', function () {
        state.draft = Object.assign({}, LIBRARY_EXAMPLE);
        render();
      });
    }

    const goPreviewBtn = document.getElementById('ys-go-preview');
    if (goPreviewBtn) {
      goPreviewBtn.addEventListener('click', function () {
        state.draft.title = document.getElementById('ys-f-title').value.trim() || LIBRARY_EXAMPLE.title;
        state.draft.author = document.getElementById('ys-f-author').value.trim() || LIBRARY_EXAMPLE.author;
        state.draft.category = document.getElementById('ys-f-cat').value;
        state.draft.payText = document.getElementById('ys-f-pay').value.trim() || 'Free · Open to All';
        state.draft.date = document.getElementById('ys-f-date').value.trim() || LIBRARY_EXAMPLE.date;
        state.draft.exactAddress = document.getElementById('ys-f-addr').value.trim() || LIBRARY_EXAMPLE.exactAddress;
        state.draft.description = document.getElementById('ys-f-desc').value.trim() || LIBRARY_EXAMPLE.description;
        state.draft.blurLocation = document.getElementById('ys-f-blur').checked;
        state.mobilePreviewStep = 1;
        state.view = 'preview';
        render();
      });
    }

    const nextStepBtn = document.getElementById('ys-mob-step-next');
    if (nextStepBtn) {
      nextStepBtn.addEventListener('click', function () {
        state.mobilePreviewStep = 2;
        render();
      });
    }

    const prevStepBtn = document.getElementById('ys-mob-step-prev');
    if (prevStepBtn) {
      prevStepBtn.addEventListener('click', function () {
        state.mobilePreviewStep = 1;
        render();
      });
    }

    const publishBtn = document.getElementById('ys-publish-sign');
    if (publishBtn) {
      publishBtn.addEventListener('click', function () {
        const newSign = buildDraftSignObj();
        newSign.id = 'posted-' + Date.now();
        state.signs.unshift(newSign);
        state.lastPublished = newSign;
        state.mailoutScheduled = false;
        state.postcardFlipped = false;
        state.view = 'confirmed';
        render();
      });
    }

    const mailoutBtn = document.getElementById('ys-open-mailout');
    if (mailoutBtn) {
      mailoutBtn.addEventListener('click', openMailoutModal);
    }
  }

  function render() {
    syncNavChrome();
    if (state.view === 'board') {
      mainScroll.innerHTML = renderBoardView();
    } else if (state.view === 'create') {
      mainScroll.innerHTML = renderCreateView();
    } else if (state.view === 'preview') {
      mainScroll.innerHTML = renderPreviewView();
    } else if (state.view === 'confirmed') {
      mainScroll.innerHTML = renderConfirmedView();
    } else if (state.view === 'map') {
      mainScroll.innerHTML = renderMapDirectoryView();
    } else if (state.view === 'messages') {
      mainScroll.innerHTML = renderMessagesView();
    }
    bindMainViewEvents();
  }

  /* ------------------------------------------------------------------------
     Global Shell Event Listeners (Toolbar, Rails, Modal Backdrop)
     ------------------------------------------------------------------------ */
  root.querySelectorAll('[data-ys-device]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.device = btn.getAttribute('data-ys-device');
      if (state.view === 'preview') state.mobilePreviewStep = 1;
      render();
    });
  });

  root.querySelectorAll('[data-ys-jump]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-ys-jump');
      closeModal();
      if (target === 'board') {
        state.view = 'board';
        render();
      } else if (target === 'create') {
        state.view = 'create';
        render();
      } else if (target === 'preview') {
        state.device = 'mobile';
        state.mobilePreviewStep = 1;
        state.view = 'preview';
        render();
      } else if (target === 'mailout') {
        state.view = 'confirmed';
        render();
        openMailoutModal();
      }
    });
  });

  if (tokenToggleBtn) {
    tokenToggleBtn.addEventListener('click', function () {
      state.showTokens = !state.showTokens;
      syncNavChrome();
    });
  }

  root.querySelectorAll('.ys-left-rail [data-ys-nav], .ys-mobile-bottombar [data-ys-nav], .ys-mobile-header [data-ys-nav], #ys-mob-fab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal();
      state.view = btn.getAttribute('data-ys-nav');
      render();
    });
  });

  const rightRailMailBtn = document.getElementById('ys-rail-mailout');
  if (rightRailMailBtn) {
    rightRailMailBtn.addEventListener('click', openMailoutModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.activeModal) {
      closeModal();
    }
  });

  render();
})();
