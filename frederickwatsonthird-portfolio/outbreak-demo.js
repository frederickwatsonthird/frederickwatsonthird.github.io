/* ==========================================================================
   Resident Evil Outbreak — Interactive 10-Foot Console Menu & Co-Op HUD Demo
   Frederick (Rick) Watson Portfolio
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     ASSET MANIFEST — Drop real image paths here to swap out placeholders.
     Any null entry automatically renders the stylized placeholder artwork.
     ------------------------------------------------------------------------ */
  const ASSET_MANIFEST = {
    portraits: {
      mark: 'assets/outbreak/demo/portraits/mark.jpg',
      alyssa: 'assets/outbreak/demo/portraits/alyssa.jpg',
      kevin: 'assets/outbreak/demo/portraits/kevin.jpg',
      david: 'assets/outbreak/demo/portraits/david.jpg',
      yoko: 'assets/outbreak/demo/portraits/yoko.jpg',
      george: 'assets/outbreak/demo/portraits/george.jpg',
      jim: 'assets/outbreak/demo/portraits/jim.jpg',
      cindy: 'assets/outbreak/demo/portraits/cindy.jpg'
    },
    scenes: {
      outbreak: 'assets/outbreak/demo/scenes/js_bar.jpg',
      bfp: 'assets/outbreak/demo/scenes/bfp.jpg',
      hive: 'assets/outbreak/demo/scenes/raccoon_hospital.jpg',
      hellfire: 'assets/outbreak/demo/scenes/hellfire.jpg',
      decisions: 'assets/outbreak/demo/scenes/decisions.jpg',
      wildthings: 'assets/outbreak/demo/scenes/wildthings.jpg',
      underbelly: 'assets/outbreak/demo/scenes/underbelly.jpg',
      flashback: 'assets/outbreak/demo/scenes/flashback.jpg',
      desperate: 'assets/outbreak/demo/scenes/desperate.jpg',
      endofroad: 'assets/outbreak/demo/scenes/endofroad.jpg'
    },
    hudWorld: {
      outbreak: 'assets/outbreak/demo/scenes/js_bar.jpg',
      bfp: 'assets/outbreak/demo/scenes/bfp.jpg',
      hive: 'assets/outbreak/demo/scenes/raccoon_hospital.jpg',
      hellfire: 'assets/outbreak/demo/scenes/hellfire.jpg',
      decisions: 'assets/outbreak/demo/scenes/decisions.jpg',
      wildthings: 'assets/outbreak/demo/scenes/wildthings.jpg',
      underbelly: 'assets/outbreak/demo/scenes/underbelly.jpg',
      flashback: 'assets/outbreak/demo/scenes/flashback.jpg',
      desperate: 'assets/outbreak/demo/scenes/desperate.jpg',
      endofroad: 'assets/outbreak/demo/scenes/endofroad.jpg'
    },
    ui: {
      biocellBg: 'assets/outbreak/demo/ui/biocell_bg.jpg',
      virusLow: 'assets/outbreak/demo/ui/virus_low.jpg',
      virusMid: 'assets/outbreak/demo/ui/virus_mid.jpg',
      virusHigh: 'assets/outbreak/demo/ui/virus_high.jpg'
    }
  };

  /* ------------------------------------------------------------------------
     DATA: 8 CANONICAL SURVIVORS
     ------------------------------------------------------------------------ */
  const CHARACTERS = [
    {
      id: 'mark',
      shortName: 'Mark',
      fullName: 'Mark Wilkins',
      role: 'Security Guard',
      bio: 'A veteran security guard and Vietnam war survivor with iron nerves. His high vitality and steady guard protect teammates holding tight choke points.',
      abilities: ['Full Guard', 'Heavy Melee Swing'],
      personalItem: '9mm Handgun (15 rds)',
      slots: 4,
      accent: 'rgba(234, 179, 8, 0.28)',
      fileHint: 'mark.png',
      starterItems: [
        { id: 'hg_9mm', name: '9mm Handgun', icon: 'gun', type: 'weapon', qty: 15, maxClip: 15, equipped: true, desc: 'Standard security sidearm. Combine with 9mm Ammo to reload.' },
        { id: 'ammo_9mm', name: '9mm Ammo', icon: 'ammo', type: 'ammo', qty: 15, combinesWith: 'hg_9mm', desc: 'Spare 9mm rounds. Combine with Handgun or pass to a teammate.' },
        { id: 'herb_g', name: 'Green Herb', icon: 'herb_g', type: 'heal', qty: 1, combinesWith: 'herb_r', desc: 'Restores moderate health. Combine with Red Herb for full recovery.' },
        { id: 'herb_r', name: 'Red Herb', icon: 'herb_r', type: 'herb_mod', qty: 1, combinesWith: 'herb_g', desc: 'Amplifies a Green Herb when combined.' }
      ]
    },
    {
      id: 'alyssa',
      shortName: 'Alyssa',
      fullName: 'Alyssa Ashcroft',
      role: 'Investigative Reporter',
      bio: 'Sharp-tongued and relentlessly observant. Alyssa slips past locked doors with her custom pick kit and lands precision critical shots under pressure.',
      abilities: ['Backstep', 'Focused Aim'],
      personalItem: 'Lockpick Set',
      slots: 4,
      accent: 'rgba(239, 68, 68, 0.28)',
      fileHint: 'alyssa.png',
      starterItems: [
        { id: 'lockpick', name: 'Lockpick Set', icon: 'key', type: 'tool', qty: 1, desc: 'Personal item: unlocks simple doors and supply cabinets without keys.' },
        { id: 'hg_9mm', name: '9mm Handgun', icon: 'gun', type: 'weapon', qty: 10, maxClip: 15, equipped: true, desc: 'Compact semi-auto sidearm. Combine with 9mm Ammo to reload.' },
        { id: 'herb_g', name: 'Green Herb', icon: 'herb_g', type: 'heal', qty: 1, combinesWith: 'herb_r', desc: 'Restores moderate health. Combine with Red Herb for full recovery.' },
        { id: 'antivirus', name: 'Anti-Virus Pill', icon: 'pill', type: 'antivirus', qty: 2, desc: 'Temporarily suppresses viral progression by 12%.' }
      ]
    },
    {
      id: 'kevin',
      shortName: 'Kevin',
      fullName: 'Kevin Ryman',
      role: 'R.P.D. Police Officer',
      bio: 'A charismatic member of the Raccoon Police Department. This gifted athlete is faster and stronger than most survivors. His aggressive approach to survival encourages ease of use.',
      abilities: ['Elbow Tackle / Kick', 'Pot Shot (Expert Aim)'],
      personalItem: '.45 Auto Handgun',
      slots: 4,
      accent: 'rgba(56, 189, 248, 0.30)',
      fileHint: 'kevin.png',
      starterItems: [
        { id: 'hg_45', name: '.45 Auto Handgun', icon: 'gun', type: 'weapon', qty: 7, maxClip: 7, equipped: true, desc: 'High-stopping-power R.P.D. service pistol. Supports Pot Shot criticals.' },
        { id: 'ammo_45', name: '.45 Auto Rounds', icon: 'ammo', type: 'ammo', qty: 14, combinesWith: 'hg_45', desc: 'Heavy .45 ACP ammunition. Combine with .45 Auto to reload.' },
        { id: 'herb_g', name: 'Green Herb', icon: 'herb_g', type: 'heal', qty: 1, combinesWith: 'herb_r', desc: 'Restores moderate health. Combine with Red Herb for full recovery.' },
        { id: 'herb_r', name: 'Red Herb', icon: 'herb_r', type: 'herb_mod', qty: 1, combinesWith: 'herb_g', desc: 'Combine with Green Herb to create a potent Mixed Herb (G+R).' }
      ]
    },
    {
      id: 'david',
      shortName: 'David',
      fullName: 'David King',
      role: 'Plumber & Mechanic',
      bio: 'Quiet, resourceful, and pragmatic. David improvises survival weapons from scrap hardware and keeps makeshift gear running when ammo dries up.',
      abilities: ['Wrench Throw', 'Improvised Weapon Craft'],
      personalItem: 'Mechanic Toolbox',
      slots: 4,
      accent: 'rgba(249, 115, 22, 0.28)',
      fileHint: 'david.png',
      starterItems: [
        { id: 'toolbox', name: 'Mechanic Toolbox', icon: 'tool', type: 'tool', qty: 1, desc: 'Personal item: contains tape, wrench, and repair parts for crafting.' },
        { id: 'hg_9mm', name: '9mm Handgun', icon: 'gun', type: 'weapon', qty: 12, maxClip: 15, equipped: true, desc: 'Reliable sidearm scavenged from J\'s Bar back office.' },
        { id: 'herb_g', name: 'Green Herb', icon: 'herb_g', type: 'heal', qty: 1, combinesWith: 'herb_r', desc: 'Restores health or combines with Red Herb.' },
        { id: 'spray', name: 'First Aid Spray', icon: 'spray', type: 'heal_full', qty: 1, desc: 'Fully restores health and clears bleeding status.' }
      ]
    },
    {
      id: 'yoko',
      shortName: 'Yoko',
      fullName: 'Yoko Suzuki',
      role: 'University Student',
      bio: 'Quiet and guarded, Yoko carries a reinforced knapsack doubling her inventory capacity to 8 slots—making her the backbone of squad logistics.',
      abilities: ['Escape Crawl', 'Knapsack (+4 Inventory Slots)'],
      personalItem: 'Knapsack (8 Total Slots)',
      slots: 8,
      accent: 'rgba(168, 85, 247, 0.30)',
      fileHint: 'yoko.png',
      starterItems: [
        { id: 'hg_9mm', name: '9mm Handgun', icon: 'gun', type: 'weapon', qty: 10, maxClip: 15, equipped: true, desc: 'Lightweight 9mm pistol for self-defense.' },
        { id: 'ammo_9mm', name: '9mm Ammo', icon: 'ammo', type: 'ammo', qty: 15, combinesWith: 'hg_9mm', desc: 'Spare 9mm rounds. Combine with Handgun or pass to squadmates.' },
        { id: 'herb_g', name: 'Green Herb', icon: 'herb_g', type: 'heal', qty: 1, combinesWith: 'herb_r', desc: 'Medicinal Raccoon flora. Combine with Red Herb.' },
        { id: 'herb_r', name: 'Red Herb', icon: 'herb_r', type: 'herb_mod', qty: 1, combinesWith: 'herb_g', desc: 'Enhances Green Herb potency when combined.' },
        { id: 'antivirus', name: 'Anti-Virus Pill', icon: 'pill', type: 'antivirus', qty: 2, desc: 'Experimental Umbrella suppressant. Reduces viral gauge by 12%.' },
        { id: 'spray', name: 'First Aid Spray', icon: 'spray', type: 'heal_full', qty: 1, desc: 'Full emergency recovery aerosol.' },
        null,
        null
      ]
    },
    {
      id: 'george',
      shortName: 'George',
      fullName: 'George Hamilton',
      role: 'Surgeon',
      bio: 'Calm under crisis, George synthesizes herbal extracts into portable recovery and anti-virus capsules for the whole squad.',
      abilities: ['Dodge Tackle', 'Capsule Synthesis'],
      personalItem: 'Medical Set',
      slots: 4,
      accent: 'rgba(52, 211, 153, 0.28)',
      fileHint: 'george.png',
      starterItems: [
        { id: 'medset', name: 'Medical Set', icon: 'pill', type: 'antivirus', qty: 3, desc: 'Personal item: synthesizes anti-virus & recovery pills on the move.' },
        { id: 'hg_9mm', name: '9mm Handgun', icon: 'gun', type: 'weapon', qty: 11, maxClip: 15, equipped: true, desc: 'Standard 9mm handgun.' },
        { id: 'herb_g', name: 'Green Herb', icon: 'herb_g', type: 'heal', qty: 1, combinesWith: 'herb_r', desc: 'Combine with Red Herb or pass to injured teammates.' },
        { id: 'herb_r', name: 'Red Herb', icon: 'herb_r', type: 'herb_mod', qty: 1, combinesWith: 'herb_g', desc: 'Combine with Green Herb for full squad triage.' }
      ]
    },
    {
      id: 'jim',
      shortName: 'Jim',
      fullName: 'Jim Chapman',
      role: 'Subway Worker',
      bio: 'Quick-footed and sharp-eyed at spotting hidden supplies. Jim can play dead to break enemy aggro and flip his lucky coin to boost critical odds.',
      abilities: ['Play Dead', 'Coin Flip (Crit Boost)'],
      personalItem: 'Lucky Coin',
      slots: 4,
      accent: 'rgba(251, 191, 36, 0.28)',
      fileHint: 'jim.png',
      starterItems: [
        { id: 'coin', name: 'Lucky Coin', icon: 'key', type: 'tool', qty: 1, desc: 'Personal item: heads increases critical hit rate by +15%.' },
        { id: 'hg_9mm', name: '9mm Handgun', icon: 'gun', type: 'weapon', qty: 9, maxClip: 15, equipped: true, desc: 'Standard 9mm handgun.' },
        { id: 'ammo_9mm', name: '9mm Ammo', icon: 'ammo', type: 'ammo', qty: 15, combinesWith: 'hg_9mm', desc: 'Combine with Handgun to reload.' },
        { id: 'herb_g', name: 'Green Herb', icon: 'herb_g', type: 'heal', qty: 1, combinesWith: 'herb_r', desc: 'Restores health.' }
      ]
    },
    {
      id: 'cindy',
      shortName: 'Cindy',
      fullName: 'Cindy Lennox',
      role: 'J\'s Bar Waitress',
      bio: 'Warm-hearted and agile, Cindy knows J\'s Bar inside out. Her dedicated Herb Case stores extra botanicals for instant squad healing.',
      abilities: ['Duck Evade', 'Field Triage Assist'],
      personalItem: 'Herb Case (3× Herbs)',
      slots: 4,
      accent: 'rgba(74, 222, 128, 0.28)',
      fileHint: 'cindy.png',
      starterItems: [
        { id: 'herb_case', name: 'Herb Case (Green ×3)', icon: 'herb_g', type: 'heal', qty: 3, desc: 'Personal item: apply healing herbs to yourself or nearby teammates.' },
        { id: 'hg_9mm', name: '9mm Handgun', icon: 'gun', type: 'weapon', qty: 12, maxClip: 15, equipped: true, desc: 'Standard 9mm handgun.' },
        { id: 'herb_r', name: 'Red Herb', icon: 'herb_r', type: 'herb_mod', qty: 1, combinesWith: 'herb_g', desc: 'Boosts healing strength when combined.' },
        { id: 'spray', name: 'First Aid Spray', icon: 'spray', type: 'heal_full', qty: 1, desc: 'Emergency aerosol recovery.' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     DATA: 10 SCENARIOS (FILE #1 & FILE #2)
     Chapters 1 & 3 are featured Playable HUD Previews ready for Rick's scenes!
     ------------------------------------------------------------------------ */
  const SCENARIOS = [
    {
      id: 'outbreak',
      file: 1,
      chapter: 'Chapter 1',
      title: 'Outbreak',
      location: 'J\'s Bar · Downtown Raccoon City',
      date: 'September 24, 1998',
      blurb: '"It was a typical night at J\'s bar. Some uninvited guests crashed the party. Our race for survival was just beginning."',
      featured: true,
      sceneClass: 'scene-jsbar',
      fileHint: 'js_bar.jpg',
      glow: 'rgba(245, 158, 11, 0.28)',
      files: [
        {
          title: 'J\'s Bar Staff Memo',
          date: 'September 24, 1998',
          pages: [
            'Will stepped out into the alley behind J\'s Bar to check on the commotion and never came back inside. Whatever is moving down Main Street isn\'t stopping for the barricades.',
            'I locked the rooftop access key inside the 2F Staff Room before the power flickered out. If the front glass gives way, get everyone up the rear stairwell and head for the roof.',
            'Do not separate in the corridor. Pass spare herbs and ammunition across the squad before breaching the east exit.'
          ]
        },
        {
          title: 'R.P.D. Dispatch #409',
          date: 'September 24, 1998 · 22:14',
          pages: [
            'All units near Main Street: establish a defensive perimeter at the intersection outside J\'s Bar. Civilians are advised to evacuate east via rooftop access.',
            'Standard crowd-control measures have failed. Conserve .45 and 9mm rounds and watch for viral exposure symptoms.'
          ]
        }
      ]
    },
    {
      id: 'bfp',
      file: 1,
      chapter: 'Chapter 2',
      title: 'Below Freezing Point',
      location: 'Umbrella Underground Lab',
      date: 'September 25, 1998',
      blurb: '"Beneath the sewers lies a sub-zero research complex locked in quarantine. Restore auxiliary thaw power before the blast doors seal forever."',
      featured: false,
      sceneClass: 'scene-generic',
      fileHint: 'optional_ch2.jpg',
      glow: 'rgba(56, 189, 248, 0.26)',
      files: [
        { title: 'Lab Cooling Log', date: 'Sep 25, 1998', body: 'Cryo valves jammed at B6F. Two survivors are required to cycle the turntable lift simultaneously.' }
      ]
    },
    {
      id: 'hive',
      file: 1,
      chapter: 'Chapter 3',
      title: 'The Hive',
      location: 'Raccoon General Hospital',
      date: 'September 26, 1998',
      blurb: '"Seeking shelter inside Raccoon General Hospital, the survivors uncover something far worse nesting inside the dark ventilation shafts."',
      featured: true,
      sceneClass: 'scene-hospital',
      fileHint: 'raccoon_hospital.jpg',
      glow: 'rgba(45, 212, 191, 0.28)',
      files: [
        {
          title: 'Nurse Station Report',
          date: 'September 26, 1998',
          pages: [
            'Auxiliary power failed across the 2F Ward and B1F Morgue just after midnight. The elevator card key was left inside Room 202 before the east corridor was sealed.',
            'Something is traveling through the air ducts between the Sickroom and Nurses\' Station. Keep track of unsearched rooms on the floorplan—medical supplies remain in the red zones.',
            'If a squadmate begins bleeding, administer a mixed herb or pass a First Aid Spray immediately before the viral gauge climbs.'
          ]
        },
        {
          title: 'Dr. Hersh\'s Blood Pack Note',
          date: 'September 26, 1998',
          pages: [
            'Cold storage blood packs from B1F can draw the Leech Man away from the elevator lobby long enough for four survivors to reach the river dock exit.',
            'Coordinate who carries the keycard and who holds medical triage—no single survivor can carry everything alone.'
          ]
        }
      ]
    },
    {
      id: 'hellfire',
      file: 1,
      chapter: 'Chapter 4',
      title: 'Hellfire',
      location: 'Apple Inn Hotel',
      date: 'September 27, 1998',
      blurb: '"Flames engulf the Apple Inn as boiler pressure climbs toward detonation. Navigate smoke-choked hallways and coordinate door breaches."',
      featured: false,
      sceneClass: 'scene-generic',
      fileHint: 'optional_ch4.jpg',
      glow: 'rgba(239, 68, 68, 0.30)',
      files: [
        { title: 'Boiler Room Maintenance', date: 'Sep 27, 1998', body: 'Emergency relief valve locked. Locate the security room passcode on 2F.' }
      ]
    },
    {
      id: 'decisions',
      file: 1,
      chapter: 'Chapter 5',
      title: 'Decisions, Decisions',
      location: 'Raccoon University',
      date: 'September 30, 1998',
      blurb: '"Daylight is running out before the sterilization strike. Synthesize the Daylight vaccine inside the university lab and reach the courtyard chopper."',
      featured: false,
      sceneClass: 'scene-generic',
      fileHint: 'optional_ch5.jpg',
      glow: 'rgba(168, 85, 247, 0.26)',
      files: [
        { title: 'Daylight Synthesis Formula', date: 'Sep 30, 1998', body: 'Combine T-Blood, P-Base, and V-Poison in the 2F Reagent Room to neutralize infection.' }
      ]
    },
    {
      id: 'wildthings',
      file: 2,
      chapter: 'Chapter 6',
      title: 'Wild Things',
      location: 'Raccoon City Zoo',
      date: 'September 25, 1998',
      blurb: '"Cutting through the city zoo seems like the fastest path to the evacuation tram—until the enclosures fail."',
      featured: false,
      sceneClass: 'scene-generic',
      fileHint: 'optional_ch6.jpg',
      glow: 'rgba(34, 197, 94, 0.24)',
      files: [{ title: 'Zookeeper Gate Notice', date: 'Sep 25, 1998', body: 'Front gate crests required to override the main plaza lock.' }]
    },
    {
      id: 'underbelly',
      file: 2,
      chapter: 'Chapter 7',
      title: 'Underbelly',
      location: 'Kite Bros. Railway Subway',
      date: 'September 26, 1998',
      blurb: '"Deep beneath the streets, a stalled evacuation train offers one last ride out of town—if the breaker room holds."',
      featured: false,
      sceneClass: 'scene-generic',
      fileHint: 'optional_ch7.jpg',
      glow: 'rgba(251, 146, 60, 0.24)',
      files: [{ title: 'Subway Dispatch', date: 'Sep 26, 1998', body: 'Restore track power on B2F Platform before boarding.' }]
    },
    {
      id: 'flashback',
      file: 2,
      chapter: 'Chapter 8',
      title: 'Flashback',
      location: 'Arklay Mountains Hospital',
      date: 'September 28, 1998',
      blurb: '"An abandoned mountain clinic overgrown with toxic flora hides a forgotten memory—and an axe-wielding stalker."',
      featured: false,
      sceneClass: 'scene-generic',
      fileHint: 'optional_ch8.jpg',
      glow: 'rgba(16, 185, 129, 0.24)',
      files: [{ title: 'Clinic Intake Ledger', date: 'Sep 28, 1998', body: 'Suspension bridge cables severed. Alternate trail through the north ward.' }]
    },
    {
      id: 'desperate',
      file: 2,
      chapter: 'Chapter 9',
      title: 'Desperate Times',
      location: 'R.P.D. Precinct',
      date: 'September 29, 1998',
      blurb: '"Hold the R.P.D. main hall until the evac van arrives. Collect all five precinct plates while keeping the front barricades intact."',
      featured: false,
      sceneClass: 'scene-generic',
      fileHint: 'optional_ch9.jpg',
      glow: 'rgba(59, 130, 246, 0.26)',
      files: [{ title: 'Marvin\'s Precinct Note', date: 'Sep 29, 1998', body: 'Keep the front desk sightline clear while trading ammo across the squad.' }]
    },
    {
      id: 'endofroad',
      file: 2,
      chapter: 'Chapter 10',
      title: 'End of the Road',
      location: 'Umbrella R&D Facility',
      date: 'October 1, 1998',
      blurb: '"Dawn breaks over a doomed city. Escape the collapsing Umbrella complex before the final countdown hits zero."',
      featured: false,
      sceneClass: 'scene-generic',
      fileHint: 'optional_ch10.jpg',
      glow: 'rgba(220, 38, 38, 0.30)',
      files: [{ title: 'Evacuation Countdown', date: 'Oct 1, 1998', body: 'Proceed to highway overpass extraction point immediately.' }]
    }
  ];

  /* ------------------------------------------------------------------------
     CRISP VECTOR ITEM ICONS (Zero external image dependencies)
     ------------------------------------------------------------------------ */
  function getItemSvg(icon) {
    switch (icon) {
      case 'gun':
        return '<svg viewBox="0 0 48 48" fill="none"><path d="M8 17H37L40 21V24H26L23 29H17L19 24H12L9 34H5L8 17Z" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.8" stroke-linejoin="round"/><rect x="14" y="19" width="16" height="2.6" rx="1" fill="#475569"/></svg>';
      case 'ammo':
        return '<svg viewBox="0 0 48 48" fill="none"><rect x="10" y="14" width="28" height="22" rx="3" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.8"/><path d="M16 20H32M16 26H28" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="30" r="2.2" fill="#fde047"/></svg>';
      case 'herb_g':
        return '<svg viewBox="0 0 48 48" fill="none"><path d="M24 38C24 27 16 20 11 16C18 14 23 18 24 24C25 17 31 12 37 14C34 21 29 27 24 38Z" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.8" stroke-linejoin="round"/><path d="M24 38V14" stroke="#dcfce7" stroke-width="1.6" stroke-linecap="round"/></svg>';
      case 'herb_r':
        return '<svg viewBox="0 0 48 48" fill="none"><path d="M24 38C24 27 16 20 11 16C18 14 23 18 24 24C25 17 31 12 37 14C34 21 29 27 24 38Z" fill="#ef4444" stroke="#fecaca" stroke-width="1.8" stroke-linejoin="round"/><path d="M24 38V14" stroke="#fee2e2" stroke-width="1.6" stroke-linecap="round"/></svg>';
      case 'herb_mix':
        return '<svg viewBox="0 0 48 48" fill="none"><path d="M18 13H30L33 21V36C33 38 31 39 29 39H19C17 39 15 38 15 36V21L18 13Z" fill="#15803d" stroke="#bbf7d0" stroke-width="1.8"/><path d="M15 26H33V35C33 37 31 39 29 39H19C17 39 15 37 15 35V26Z" fill="#dc2626" opacity="0.85"/><path d="M24 19V33M19 26H29" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>';
      case 'spray':
        return '<svg viewBox="0 0 48 48" fill="none"><rect x="16" y="15" width="16" height="24" rx="3" fill="#e2e8f0" stroke="#ffffff" stroke-width="1.6"/><rect x="19" y="9" width="10" height="6" rx="1.5" fill="#94a3b8"/><path d="M24 22V32M19 27H29" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round"/></svg>';
      case 'pill':
        return '<svg viewBox="0 0 48 48" fill="none"><rect x="11" y="17" width="26" height="14" rx="7" transform="rotate(-32 24 24)" fill="#7c3aed" stroke="#ddd6fe" stroke-width="1.8"/><path d="M20 20L28 28" stroke="#ffffff" stroke-width="2"/></svg>';
      case 'tool':
        return '<svg viewBox="0 0 48 48" fill="none"><rect x="10" y="16" width="28" height="20" rx="3" fill="#b45309" stroke="#fde68a" stroke-width="1.8"/><path d="M18 16V12H30V16M10 24H38" stroke="#fef3c7" stroke-width="2"/></svg>';
      default:
        return '<svg viewBox="0 0 48 48" fill="none"><circle cx="18" cy="24" r="7" stroke="#facc15" stroke-width="2.4"/><path d="M25 24H39M33 24V30M38 24V28" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/></svg>';
    }
  }

  /* ------------------------------------------------------------------------
     STYLIZED SILHOUETTE PLACEHOLDER FOR CHARACTER PORTRAITS
     ------------------------------------------------------------------------ */
  function getPortraitPlaceholderSvg(char) {
    return (
      '<svg class="ob-portrait-silhouette" viewBox="0 0 240 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="silGrad_' + char.id + '" x1="120" y1="20" x2="120" y2="295" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#475569" stop-opacity="0.88"/>' +
            '<stop offset="55%" stop-color="#1e293b" stop-opacity="0.92"/>' +
            '<stop offset="100%" stop-color="#09090b" stop-opacity="0.98"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<circle cx="120" cy="84" r="42" fill="url(#silGrad_' + char.id + ')" stroke="rgba(248,250,252,0.22)" stroke-width="1.5"/>' +
        '<path d="M40 296C42 214 68 158 120 158C172 158 198 214 200 296H40Z" fill="url(#silGrad_' + char.id + ')" stroke="rgba(248,250,252,0.18)" stroke-width="1.5"/>' +
        '<path d="M98 158L120 198L142 158" stroke="rgba(248,113,113,0.55)" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------------
     STYLIZED ARCHITECTURAL PLACEHOLDER SCENES (J's Bar & Raccoon Hospital)
     ------------------------------------------------------------------------ */
  function getScenePlaceholderSvg(scenario) {
    if (scenario.id === 'outbreak') {
      // J's Bar warm neon & bottle shelves silhouette
      return (
        '<svg class="ob-scene-svg" viewBox="0 0 720 420" fill="none" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' +
          '<rect x="290" y="64" width="380" height="190" rx="4" stroke="rgba(251,191,36,0.28)" stroke-width="2" fill="rgba(24,14,8,0.45)"/>' +
          '<line x1="290" y1="128" x2="670" y2="128" stroke="rgba(251,191,36,0.35)" stroke-width="2"/>' +
          '<line x1="290" y1="188" x2="670" y2="188" stroke="rgba(251,191,36,0.35)" stroke-width="2"/>' +
          '<g fill="rgba(245,158,11,0.38)">' +
            '<rect x="315" y="96" width="12" height="32" rx="2"/><rect x="336" y="88" width="14" height="40" rx="2"/><rect x="360" y="100" width="11" height="28" rx="2"/>' +
            '<rect x="410" y="90" width="13" height="38" rx="2"/><rect x="435" y="96" width="12" height="32" rx="2"/><rect x="462" y="86" width="15" height="42" rx="2"/>' +
            '<rect x="520" y="94" width="12" height="34" rx="2"/><rect x="545" y="88" width="14" height="40" rx="2"/><rect x="580" y="96" width="12" height="32" rx="2"/>' +
            '<rect x="330" y="152" width="14" height="36" rx="2"/><rect x="372" y="148" width="14" height="40" rx="2"/><rect x="448" y="154" width="13" height="34" rx="2"/>' +
            '<rect x="505" y="150" width="15" height="38" rx="2"/><rect x="560" y="156" width="12" height="32" rx="2"/><rect x="612" y="146" width="14" height="42" rx="2"/>' +
          '</g>' +
          '<path d="M180 315L720 278V420H180V315Z" fill="rgba(18,10,6,0.85)" stroke="rgba(251,191,36,0.28)" stroke-width="2"/>' +
          '<circle cx="485" cy="48" r="24" fill="rgba(251,191,36,0.16)" stroke="rgba(251,191,36,0.45)"/>' +
          '<text x="318" y="50" fill="rgba(253,224,71,0.45)" font-family="Space Grotesk, sans-serif" font-size="14" letter-spacing="4">J\'S BAR · RACCOON CITY</text>' +
        '</svg>'
      );
    }
    if (scenario.id === 'hive') {
      // Raccoon General Hospital perspective corridor
      return (
        '<svg class="ob-scene-svg" viewBox="0 0 720 420" fill="none" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' +
          '<polygon points="220,40 680,40 540,145 360,145" fill="rgba(45,212,191,0.08)" stroke="rgba(45,212,191,0.28)"/>' +
          '<polygon points="220,390 680,390 540,295 360,295" fill="rgba(15,118,110,0.12)" stroke="rgba(45,212,191,0.24)"/>' +
          '<rect x="360" y="145" width="180" height="150" fill="rgba(4,16,18,0.72)" stroke="rgba(45,212,191,0.34)" stroke-width="2"/>' +
          '<line x1="450" y1="145" x2="450" y2="295" stroke="rgba(45,212,191,0.32)" stroke-width="2"/>' +
          '<rect x="415" y="114" width="70" height="18" rx="2" fill="rgba(220,38,38,0.45)" stroke="rgba(248,113,113,0.8)"/>' +
          '<text x="429" y="127" fill="#fecaca" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700" letter-spacing="2">EXIT</text>' +
          '<rect x="405" y="64" width="90" height="7" rx="3" fill="rgba(153,246,228,0.55)"/>' +
          '<text x="312" y="48" fill="rgba(94,234,212,0.45)" font-family="Space Grotesk, sans-serif" font-size="13" letter-spacing="4">RACCOON GENERAL HOSPITAL · 2F WARD</text>' +
        '</svg>'
      );
    }
    return (
      '<svg class="ob-scene-svg" viewBox="0 0 720 420" fill="none" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' +
        '<path d="M220 380L380 120L540 240L690 95V380H220Z" fill="rgba(148,163,184,0.08)" stroke="rgba(148,163,184,0.2)"/>' +
        '<circle cx="520" cy="140" r="88" stroke="rgba(148,163,184,0.12)" stroke-dasharray="6 6"/>' +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------------
     AUTHENTIC RE-ENGINE ECG HEARTBEAT WAVEFORM STRIP
     Adapts the classic RE green/amber/red oscilloscope to player containers.
     ------------------------------------------------------------------------ */
  function getEcgStripHtml(status, isPlayer) {
    const cls = status.toLowerCase();
    // Distinct waveform shapes matching health severity:
    // FINE = calm rhythmic QRS spike, CAUTION = elevated double-pulse, BLEED = erratic rapid danger spikes
    let path = 'M0 20 H54 L62 15 L68 24 L76 4 L83 34 L90 16 L98 20 H156 L164 16 L170 23 L177 7 L184 32 L191 17 L198 20 H240';
    if (cls === 'caution') {
      path = 'M0 20 H26 L33 12 L40 28 L48 5 L55 34 L63 14 L70 20 H102 L110 11 L117 29 L125 6 L133 34 L141 15 L148 20 H182 L190 12 L198 30 L206 7 L214 32 L222 18 L240 20';
    } else if (cls === 'bleed') {
      path = 'M0 20 H14 L20 7 L26 35 L33 3 L40 37 L47 10 L54 26 L62 18 H84 L90 6 L96 36 L103 4 L110 36 L118 11 L126 24 H152 L159 5 L166 36 L173 4 L181 35 L189 12 L198 22 H240';
    }
    const extraCls = isPlayer ? ' is-player' : '';
    const titleAttr = isPlayer ? ' title="Click to preview FINE / CAUTION / BLEED container states"' : '';
    const dataAttr = isPlayer ? ' data-cycle-p1-status="1"' : '';
    return (
      '<div class="ob-ecg-bar ' + cls + extraCls + '"' + titleAttr + dataAttr + '>' +
        '<span class="ob-ecg-label">' + status + '</span>' +
        '<svg class="ob-ecg-svg" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true">' +
          '<path class="ob-ecg-trace" d="' + path + '" />' +
        '</svg>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     REPRESENTATIVE STACKED PAPER DOCUMENT SVG (RE-Engine Files Aesthetic)
     ------------------------------------------------------------------------ */
  function getDocumentPaperSvg() {
    return (
      '<svg viewBox="0 0 320 390" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<!-- Back angled sheet -->' +
        '<g transform="rotate(9 160 195)">' +
          '<rect x="52" y="42" width="218" height="304" rx="2" fill="#73716b" opacity="0.65"/>' +
        '</g>' +
        '<!-- Middle notebook sheet with spiral perforations -->' +
        '<g transform="rotate(-2 160 195)">' +
          '<rect x="44" y="34" width="222" height="314" rx="2" fill="#8b8880" opacity="0.82"/>' +
        '</g>' +
        '<!-- Front clipped dossier sheet -->' +
        '<g transform="rotate(4.5 160 195)">' +
          '<rect x="48" y="28" width="222" height="318" rx="2" fill="#9c9990"/>' +
          '<rect x="48" y="28" width="222" height="318" rx="2" fill="url(#obPaperShade)"/>' +
          '<!-- Spiral notebook hole punches along left margin -->' +
          '<g fill="#2b2d30" opacity="0.55">' +
            '<circle cx="58" cy="52" r="3.2"/><circle cx="58" cy="70" r="3.2"/><circle cx="58" cy="88" r="3.2"/>' +
            '<circle cx="58" cy="106" r="3.2"/><circle cx="58" cy="124" r="3.2"/><circle cx="58" cy="142" r="3.2"/>' +
            '<circle cx="58" cy="160" r="3.2"/><circle cx="58" cy="178" r="3.2"/><circle cx="58" cy="196" r="3.2"/>' +
            '<circle cx="58" cy="214" r="3.2"/><circle cx="58" cy="232" r="3.2"/><circle cx="58" cy="250" r="3.2"/>' +
            '<circle cx="58" cy="268" r="3.2"/><circle cx="58" cy="286" r="3.2"/><circle cx="58" cy="304" r="3.2"/>' +
          '</g>' +
          '<!-- Faint vintage typed document lines in background -->' +
          '<g fill="#2a2926" opacity="0.28">' +
            '<rect x="82" y="64" width="110" height="7" rx="1"/>' +
            '<rect x="82" y="84" width="154" height="4" rx="1"/><rect x="82" y="95" width="146" height="4" rx="1"/>' +
            '<rect x="82" y="106" width="160" height="4" rx="1"/><rect x="82" y="117" width="128" height="4" rx="1"/>' +
            '<rect x="82" y="140" width="90" height="6" rx="1"/>' +
            '<rect x="82" y="158" width="158" height="4" rx="1"/><rect x="82" y="169" width="150" height="4" rx="1"/>' +
            '<rect x="82" y="180" width="162" height="4" rx="1"/><rect x="82" y="191" width="142" height="4" rx="1"/>' +
            '<rect x="82" y="216" width="102" height="6" rx="1"/>' +
            '<rect x="82" y="234" width="156" height="4" rx="1"/><rect x="82" y="245" width="148" height="4" rx="1"/>' +
            '<rect x="82" y="256" width="136" height="4" rx="1"/><rect x="82" y="267" width="152" height="4" rx="1"/>' +
          '</g>' +
          '<!-- Metallic paperclip at top right -->' +
          '<path d="M236 22L224 44C221 49 224 54 229 53C233 52 236 47 239 42L248 26C250 22 248 18 244 19C241 20 238 24 236 28L228 42" stroke="#3f4247" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
        '</g>' +
        '<defs>' +
          '<linearGradient id="obPaperShade" x1="48" y1="28" x2="270" y2="346" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#000" stop-opacity="0.18"/>' +
            '<stop offset="50%" stop-color="#000" stop-opacity="0.46"/>' +
            '<stop offset="100%" stop-color="#000" stop-opacity="0.62"/>' +
          '</linearGradient>' +
        '</defs>' +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------------
     RE-ENGINE BLUEPRINT FLOORPLAN SVG (Search Complete Teal / Searching Red)
     Supports 2F & 1F for both Raccoon General Hospital and J's Bar!
     ------------------------------------------------------------------------ */
  function getMapSvg(scenarioId, floor) {
    // Background architectural grid lines shared across all blueprints
    let grid = '<g stroke="rgba(148, 163, 184, 0.16)" stroke-width="0.9">';
    for (let x = 20; x <= 540; x += 40) grid += '<line x1="' + x + '" y1="10" x2="' + x + '" y2="310"/>';
    for (let y = 20; y <= 300; y += 40) grid += '<line x1="10" y1="' + y + '" x2="550" y2="' + y + '"/>';
    grid += '</g>';

    // Center crosshair lines & reticle (RE-Engine Map signature)
    const crosshair =
      '<g stroke="rgba(226, 232, 240, 0.32)" stroke-width="0.9">' +
        '<line x1="298" y1="10" x2="298" y2="310"/>' +
        '<line x1="10" y1="162" x2="550" y2="162"/>' +
        '<circle cx="298" cy="162" r="5" fill="rgba(15,23,42,0.85)" stroke="#f8fafc" stroke-width="1.4"/>' +
        '<circle cx="298" cy="162" r="1.6" fill="#f8fafc"/>' +
      '</g>';

    // Raccoon General Hospital (matches RE3 Hospital map reference closely!)
    if (scenarioId === 'hive') {
      if (floor === '1F') {
        return (
          '<svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            grid +
            // Search Complete (Teal)
            '<rect x="112" y="110" width="168" height="84" fill="rgba(46, 84, 96, 0.78)" stroke="#8cb5c2" stroke-width="1.3"/>' +
            '<text x="196" y="156" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="DM Sans, sans-serif">Main Lobby</text>' +
            '<rect x="280" y="64" width="92" height="72" fill="rgba(46, 84, 96, 0.78)" stroke="#8cb5c2" stroke-width="1.3"/>' +
            '<text x="326" y="104" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="DM Sans, sans-serif">Reception</text>' +
            // Currently Searching (Crimson)
            '<rect x="280" y="136" width="112" height="92" fill="rgba(102, 26, 30, 0.84)" stroke="#d17a7f" stroke-width="1.3"/>' +
            '<text x="336" y="186" text-anchor="middle" fill="#f8fafc" font-size="11" font-family="DM Sans, sans-serif">Lab Reception</text>' +
            '<polygon points="336,222 343,228 336,234 329,228" fill="#f8fafc"/><text x="336" y="231" text-anchor="middle" fill="#111" font-size="8" font-weight="700">!</text>' +
            // Unvisited outlines
            '<rect x="392" y="88" width="96" height="106" fill="rgba(15, 20, 26, 0.48)" stroke="#76828e" stroke-width="1.1"/>' +
            '<text x="440" y="144" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="DM Sans, sans-serif">Operating Room</text>' +
            '<rect x="64" y="194" width="112" height="70" fill="rgba(15, 20, 26, 0.48)" stroke="#76828e" stroke-width="1.1"/>' +
            '<text x="120" y="232" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="DM Sans, sans-serif">Emergency Ent.</text>' +
            // Squad markers on 1F
            '<circle cx="176" cy="140" r="4" fill="#fbbf24"/><text x="184" y="143" fill="#fde68a" font-size="9">P3</text>' +
            crosshair +
          '</svg>'
        );
      }
      // Hospital 2F (direct visual homage to Rick's RE3 Hospital 2F reference!)
      return (
        '<svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          grid +
          // Roof & Upper Corridor (Search Complete Teal)
          '<path d="M118 58H210V94H118V58Z" fill="rgba(46, 84, 96, 0.78)" stroke="#8cb5c2" stroke-width="1.2"/>' +
          '<text x="164" y="80" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="DM Sans, sans-serif">Roof</text>' +
          '<path d="M72 94H276V198H126V158H72V94Z" fill="rgba(46, 84, 96, 0.78)" stroke="#8cb5c2" stroke-width="1.2"/>' +
          // Courtyard voids
          '<rect x="138" y="114" width="48" height="44" fill="rgba(10, 14, 18, 0.85)" stroke="#64748b" stroke-width="1"/>' +
          '<rect x="206" y="114" width="48" height="44" fill="rgba(10, 14, 18, 0.85)" stroke="#64748b" stroke-width="1"/>' +
          // Records Room (Search Complete Teal)
          '<rect x="260" y="24" width="52" height="70" fill="rgba(46, 84, 96, 0.78)" stroke="#8cb5c2" stroke-width="1.2"/>' +
          '<text x="286" y="62" text-anchor="middle" fill="#e2e8f0" font-size="9.5" font-family="DM Sans, sans-serif">Records</text>' +
          // Nurses' Station + Sickroom (Currently Searching Crimson)
          '<rect x="186" y="200" width="76" height="74" fill="rgba(102, 26, 30, 0.86)" stroke="#d17a7f" stroke-width="1.3"/>' +
          '<text x="224" y="240" text-anchor="middle" fill="#f8fafc" font-size="10" font-family="DM Sans, sans-serif">Nurses\' Station</text>' +
          '<polygon points="244,268 251,274 244,280 237,274" fill="#f8fafc"/><text x="244" y="277" text-anchor="middle" fill="#111" font-size="8" font-weight="700">!</text>' +
          '<rect x="265" y="200" width="56" height="74" fill="rgba(102, 26, 30, 0.86)" stroke="#d17a7f" stroke-width="1.3"/>' +
          '<text x="293" y="240" text-anchor="middle" fill="#f8fafc" font-size="10" font-family="DM Sans, sans-serif">Sickroom</text>' +
          // Unvisited rooms (Linen Room, Treatment Room, Staff Room)
          '<rect x="64" y="158" width="60" height="50" fill="rgba(15, 20, 26, 0.46)" stroke="#76828e" stroke-width="1.1"/>' +
          '<text x="94" y="186" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="DM Sans, sans-serif">Linen Room</text>' +
          '<rect x="86" y="210" width="96" height="58" fill="rgba(15, 20, 26, 0.46)" stroke="#76828e" stroke-width="1.1"/>' +
          '<text x="134" y="242" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="DM Sans, sans-serif">Treatment Room</text>' +
          '<rect x="336" y="70" width="76" height="90" fill="rgba(15, 20, 26, 0.46)" stroke="#76828e" stroke-width="1.1"/>' +
          '<text x="374" y="118" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="DM Sans, sans-serif">Staff Room</text>' +
          // Locked red door bar
          '<line x1="186" y1="258" x2="186" y2="270" stroke="#ef4444" stroke-width="3"/>' +
          // P1 Vision Cone + Co-op Teammate Dots
          '<path d="M276 106L294 114L286 126Z" fill="rgba(56, 189, 248, 0.45)"/>' +
          '<circle cx="276" cy="106" r="4" fill="#38bdf8" stroke="#f8fafc" stroke-width="1.2"/>' +
          '<circle cx="152" cy="176" r="3.6" fill="#34d399"/><text x="160" y="179" fill="#a7f3d0" font-size="8.5">P2</text>' +
          '<circle cx="240" cy="178" r="3.6" fill="#c084fc"/><text x="248" y="181" fill="#e9d5ff" font-size="8.5">P4</text>' +
          crosshair +
        '</svg>'
      );
    }

    // J's Bar (Chapter 1: Outbreak) — 2F Roof / Staff vs 1F Bar Floor
    if (floor === '2F') {
      return (
        '<svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          grid +
          '<rect x="108" y="96" width="128" height="92" fill="rgba(102, 26, 30, 0.86)" stroke="#d17a7f" stroke-width="1.3"/>' +
          '<text x="172" y="144" text-anchor="middle" fill="#f8fafc" font-size="11" font-family="DM Sans, sans-serif">Staff Room</text>' +
          '<polygon points="172,182 179,188 172,194 165,188" fill="#f8fafc"/><text x="172" y="191" text-anchor="middle" fill="#111" font-size="8" font-weight="700">!</text>' +
          '<rect x="236" y="72" width="68" height="144" fill="rgba(46, 84, 96, 0.78)" stroke="#8cb5c2" stroke-width="1.3"/>' +
          '<text x="270" y="146" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="DM Sans, sans-serif">Stairwell</text>' +
          '<rect x="304" y="72" width="142" height="110" fill="rgba(15, 20, 26, 0.48)" stroke="#76828e" stroke-width="1.1"/>' +
          '<text x="375" y="128" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="DM Sans, sans-serif">Rooftop Access</text>' +
          '<line x1="304" y1="116" x2="304" y2="134" stroke="#ef4444" stroke-width="3"/>' +
          '<circle cx="268" cy="112" r="3.6" fill="#fbbf24"/><text x="276" y="115" fill="#fde68a" font-size="8.5">P3</text>' +
          crosshair +
        '</svg>'
      );
    }

    return (
      '<svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        grid +
        // J's Bar Main Floor (Search Complete Teal)
        '<rect x="92" y="128" width="186" height="110" fill="rgba(46, 84, 96, 0.78)" stroke="#8cb5c2" stroke-width="1.3"/>' +
        '<text x="185" y="186" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="DM Sans, sans-serif">J\'s Bar · Main Floor</text>' +
        // Liquor Storage (Currently Searching Crimson)
        '<rect x="92" y="54" width="114" height="72" fill="rgba(102, 26, 30, 0.86)" stroke="#d17a7f" stroke-width="1.3"/>' +
        '<text x="149" y="94" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-family="DM Sans, sans-serif">Liquor Room</text>' +
        '<polygon points="149,120 156,126 149,132 142,126" fill="#f8fafc"/><text x="149" y="129" text-anchor="middle" fill="#111" font-size="8" font-weight="700">!</text>' +
        // Rear Stairwell (Search Complete Teal)
        '<rect x="278" y="64" width="68" height="174" fill="rgba(46, 84, 96, 0.78)" stroke="#8cb5c2" stroke-width="1.3"/>' +
        '<text x="312" y="152" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="DM Sans, sans-serif">Stairwell</text>' +
        // Alleyway (Unvisited outline)
        '<rect x="346" y="148" width="116" height="90" fill="rgba(15, 20, 26, 0.48)" stroke="#76828e" stroke-width="1.1"/>' +
        '<text x="404" y="196" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="DM Sans, sans-serif">Main St. Alley</text>' +
        '<line x1="346" y1="184" x2="346" y2="202" stroke="#ef4444" stroke-width="3"/>' +
        // P1 Vision Cone + Co-op Squad
        '<path d="M168 164L188 156L184 174Z" fill="rgba(56, 189, 248, 0.45)"/>' +
        '<circle cx="168" cy="164" r="4" fill="#38bdf8" stroke="#f8fafc" stroke-width="1.2"/>' +
        '<circle cx="226" cy="162" r="3.6" fill="#34d399"/><text x="234" y="165" fill="#a7f3d0" font-size="8.5">P2</text>' +
        '<circle cx="308" cy="186" r="3.6" fill="#c084fc"/><text x="316" y="189" fill="#e9d5ff" font-size="8.5">P4</text>' +
        crosshair +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------------
     PROCEDURAL WEB AUDIO API SOUND ENGINE (RE-Engine tactile UI SFX)
     ------------------------------------------------------------------------ */
  const SoundEngine = {
    ctx: null,
    enabled: true,
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    play(type) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'move') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(115, now + 0.045);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.055);
      } else if (type === 'confirm') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.08);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (type === 'back') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.11);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (type === 'combine') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(330, now);
        osc.frequency.exponentialRampToValueAtTime(580, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      }
    }
  };

  /* ------------------------------------------------------------------------
     PROCEDURAL CRIMSON BIO-CELL + BLUE T-VIRUS SPORES CANVAS
     ------------------------------------------------------------------------ */
  function startBioCanvas(canvas, isVisibleFn) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cells = Array.from({ length: 14 }, (_, i) => ({
      x: 0.45 + ((i * 0.17) % 0.62),
      y: ((i * 0.29) % 1.05) - 0.05,
      r: 0.11 + ((i * 0.037) % 0.13),
      vx: (i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 4) * 0.00005),
      vy: (i % 3 === 0 ? 1 : -1) * (0.00015 + (i % 3) * 0.00004),
      phase: i * 1.1
    }));

    const spores = [
      { x: 0.81, y: 0.63, r: 0.022, phase: 0.2, speed: 0.0012 },
      { x: 0.74, y: 0.81, r: 0.020, phase: 2.1, speed: 0.0015 },
      { x: 0.88, y: 0.26, r: 0.011, phase: 4.0, speed: 0.0010 }
    ];

    let rafId = null;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(180, Math.floor(rect.height * dpr));
    }

    resize();
    window.addEventListener('resize', resize);

    function frame(t) {
      rafId = requestAnimationFrame(frame);
      if (!isVisibleFn()) return;

      const w = canvas.width;
      const h = canvas.height;

      // Deep bio-crimson base
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, w, h);

      const baseGrad = ctx.createRadialGradient(w * 0.84, h * 0.48, w * 0.05, w * 0.74, h * 0.5, w * 0.65);
      baseGrad.addColorStop(0, 'rgba(153, 27, 27, 0.72)');
      baseGrad.addColorStop(0.45, 'rgba(92, 12, 16, 0.55)');
      baseGrad.addColorStop(0.78, 'rgba(20, 6, 8, 0.4)');
      baseGrad.addColorStop(1, 'rgba(9, 9, 11, 1)');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, w, h);

      // Organic pulsing cellular ridges
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        c.x += c.vx;
        c.y += c.vy;
        if (c.x < 0.35 || c.x > 1.06) c.vx *= -1;
        if (c.y < -0.1 || c.y > 1.1) c.vy *= -1;

        const pulse = 1 + Math.sin(t * 0.0012 + c.phase) * 0.08;
        const cx = c.x * w;
        const cy = c.y * h;
        const cr = c.r * w * pulse;

        const g = ctx.createRadialGradient(cx - cr * 0.25, cy - cr * 0.25, cr * 0.08, cx, cy, cr);
        g.addColorStop(0, 'rgba(220, 38, 38, 0.36)');
        g.addColorStop(0.55, 'rgba(127, 29, 29, 0.22)');
        g.addColorStop(1, 'rgba(10, 4, 6, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Luminous blue T-Virus spheres (direct nod to Rick's 2023 start-up art)
      for (let i = 0; i < spores.length; i++) {
        const s = spores[i];
        const sx = (s.x + Math.sin(t * s.speed + s.phase) * 0.012) * w;
        const sy = (s.y + Math.cos(t * s.speed * 0.9 + s.phase) * 0.016) * h;
        const sr = s.r * w * (0.94 + Math.sin(t * 0.002 + s.phase) * 0.08);

        const halo = ctx.createRadialGradient(sx, sy, sr * 0.1, sx, sy, sr * 2.2);
        halo.addColorStop(0, 'rgba(147, 197, 253, 0.95)');
        halo.addColorStop(0.32, 'rgba(59, 130, 246, 0.72)');
        halo.addColorStop(0.62, 'rgba(29, 78, 216, 0.22)');
        halo.addColorStop(1, 'rgba(29, 78, 216, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(sx, sy, sr * 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(224, 242, 254, 0.92)';
        ctx.beginPath();
        ctx.arc(sx - sr * 0.2, sy - sr * 0.2, sr * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }

  /* ------------------------------------------------------------------------
     LIVE MICROBIAL BACTERIA SIMULATION INSIDE STATIONARY PETRI DISH
     Colonies bud, drift, wriggle, and expand organically as infection rises.
     ------------------------------------------------------------------------ */
  function startBacteriaCanvas(canvas, getInfectionFn, isActiveFn) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const SIZE = 220;
    canvas.width = SIZE;
    canvas.height = SIZE;
    const CX = SIZE / 2;
    const CY = SIZE / 2;

    // 48 seeded bacterial plaque colonies with deterministic organic positions
    const colonies = Array.from({ length: 48 }, (_, i) => {
      const goldenAngle = i * 2.3999632;
      const dist = Math.sqrt((i + 0.5) / 48) * (SIZE * 0.43);
      return {
        bx: CX + Math.cos(goldenAngle) * dist,
        by: CY + Math.sin(goldenAngle) * dist,
        threshold: (i / 48) * 88, // infection % at which this colony starts blooming
        maxR: 4.5 + ((i * 7) % 11),
        phase: i * 1.37,
        speed: 0.0012 + (i % 5) * 0.00035,
        driftR: 1.8 + (i % 4) * 1.1,
        satellites: (i % 3) + 1
      };
    });

    // 26 tiny motile rod-like bacilli swimming gently through the agar
    const bacilli = Array.from({ length: 26 }, (_, i) => {
      const ang = (i / 26) * Math.PI * 2;
      const r = 16 + ((i * 19) % 72);
      return {
        x: CX + Math.cos(ang) * r,
        y: CY + Math.sin(ang) * r,
        angle: ang + 1.2,
        vx: Math.cos(ang + 1.2) * (0.14 + (i % 4) * 0.05),
        vy: Math.sin(ang + 1.2) * (0.14 + (i % 4) * 0.05),
        len: 3.5 + (i % 4) * 1.2,
        wigglePhase: i * 0.9,
        threshold: (i / 26) * 75
      };
    });

    function frame(t) {
      requestAnimationFrame(frame);
      if (!isActiveFn()) return;

      const pct = Math.max(0, Math.min(100, getInfectionFn()));
      ctx.clearRect(0, 0, SIZE, SIZE);

      // 1. Expanding & organically budding bacterial plaque colonies
      for (let i = 0; i < colonies.length; i++) {
        const c = colonies[i];
        if (pct < c.threshold) continue;

        const growth = Math.min(1, (pct - c.threshold) / 24);
        const organicBreath = 0.88 + Math.sin(t * c.speed + c.phase) * 0.12;
        const r = c.maxR * growth * organicBreath;
        if (r < 0.8) continue;

        const x = c.bx + Math.cos(t * c.speed * 0.65 + c.phase) * c.driftR;
        const y = c.by + Math.sin(t * c.speed * 0.55 + c.phase * 1.3) * c.driftR;

        // Soft irregular plaque colony body (matches purple plate white-lavender spots)
        const g = ctx.createRadialGradient(x, y, r * 0.12, x, y, r);
        g.addColorStop(0, 'rgba(233, 213, 255, ' + (0.68 * growth).toFixed(2) + ')');
        g.addColorStop(0.58, 'rgba(167, 139, 250, ' + (0.42 * growth).toFixed(2) + ')');
        g.addColorStop(1, 'rgba(109, 40, 217, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        // Daughter budding spores around maturing colonies
        if (growth > 0.45) {
          for (let s = 0; s < c.satellites; s++) {
            const sa = c.phase + s * 2.1 + t * c.speed * 0.25;
            const sx = x + Math.cos(sa) * (r * 0.72);
            const sy = y + Math.sin(sa) * (r * 0.72);
            const sr = r * 0.34;
            ctx.fillStyle = 'rgba(243, 232, 255, ' + (0.34 * growth).toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 2. Motile wriggling rod bacteria swimming across the dish
      const speedBoost = 0.7 + (pct / 100) * 1.4;
      ctx.lineCap = 'round';
      for (let i = 0; i < bacilli.length; i++) {
        const b = bacilli[i];
        if (pct < b.threshold) continue;

        const alpha = Math.min(0.75, (pct - b.threshold) / 22);
        const turn = Math.sin(t * 0.0028 + b.wigglePhase) * 0.035;
        b.angle += turn;
        b.x += Math.cos(b.angle) * 0.22 * speedBoost;
        b.y += Math.sin(b.angle) * 0.22 * speedBoost;

        // Keep gently inside the circular agar dish
        const dx = b.x - CX;
        const dy = b.y - CY;
        if (dx * dx + dy * dy > (SIZE * 0.44) * (SIZE * 0.44)) {
          b.angle = Math.atan2(CY - b.y, CX - b.x) + (Math.sin(b.wigglePhase) * 0.4);
        }

        const wiggle = Math.sin(t * 0.012 + b.wigglePhase) * 0.35;
        const ex = b.x + Math.cos(b.angle + wiggle) * b.len;
        const ey = b.y + Math.sin(b.angle + wiggle) * b.len;

        ctx.strokeStyle = 'rgba(221, 214, 254, ' + alpha.toFixed(2) + ')';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }
    }

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     MAIN INTERACTIVE CONTROLLER
     ------------------------------------------------------------------------ */
  function initOutbreakDemo() {
    const root = document.getElementById('outbreak-demo-root');
    if (!root) return;

    const state = {
      screen: 'startup', // startup | mainmenu | character | scenario | hud
      promptStyle: 'xbox', // xbox | ps | key
      wcag2026: false,
      safezone: false,
      sfx: true,
      settingsOpen: false,

      // Main menu state
      menuFocus: 0,
      startExpanded: true,
      playMode: 'Host Game',

      // Character Select
      charIndex: 2, // Kevin Ryman default (matching Rick's 2023 showcase!)

      // Scenario Select
      scenarioIndex: 0, // Outbreak (Chapter 1 — J's Bar) default

      // Live Co-Op HUD
      hudTab: 'inventory', // map | inventory | files
      selectedSlot: 0,
      combineSourceSlot: null,
      passModeSlot: null,
      activeFileIdx: 0,
      activeFilePage: 0,
      mapFloor: '2F',
      inventory: [],
      squad: [],
      playerStatus: 'FINE',
      infection: 34.2,
      playSeconds: 2560, // 00:42:40 (nod to Rick's 2023 screenshot!)
      radioText: '',
      radioTimer: null
    };

    const stage = root.querySelector('#ob-stage');
    const viewportShell = root.querySelector('#ob-viewport-shell');
    const bioCanvas = root.querySelector('#ob-bio-canvas');
    const bioPhoto = root.querySelector('#ob-bio-photo');

    if (ASSET_MANIFEST.ui && ASSET_MANIFEST.ui.biocellBg && bioPhoto) {
      bioPhoto.style.backgroundImage = 'url("' + ASSET_MANIFEST.ui.biocellBg + '")';
      if (bioCanvas) bioCanvas.style.display = 'none';
    } else {
      startBioCanvas(bioCanvas, () => state.screen === 'startup' || state.screen === 'mainmenu');
    }

    // Deep-clone starter inventory & populate 3 other teammates
    function setupHudSession() {
      const char = CHARACTERS[state.charIndex];
      const inv = [];
      for (let i = 0; i < char.slots; i++) {
        const item = char.starterItems[i];
        inv.push(item ? Object.assign({}, item) : null);
      }
      state.inventory = inv;
      state.selectedSlot = 0;
      state.combineSourceSlot = null;
      state.passModeSlot = null;
      state.hudTab = 'inventory';
      state.activeFileIdx = 0;
      state.activeFilePage = 0;
      state.mapFloor = SCENARIOS[state.scenarioIndex].id === 'hive' ? '2F' : '1F';
      state.playerStatus = 'FINE';
      state.infection = 34.2;

      // Pick 3 other survivors as P2, P3, P4 (preferring Kevin/David/Jim like Rick's slide when available)
      const preferredOrder = ['kevin', 'david', 'jim', 'cindy', 'mark', 'yoko', 'alyssa', 'george'];
      const mates = preferredOrder
        .filter((id) => id !== char.id)
        .slice(0, 3)
        .map((id, idx) => {
          const c = CHARACTERS.find((x) => x.id === id);
          const statuses = ['FINE', 'CAUTION', 'BLEED'];
          return {
            playerNum: idx + 2,
            char: c,
            status: statuses[idx],
            slots: [
              Object.assign({}, c.starterItems[0]),
              idx === 0 ? { id: 'herb_g', name: 'Green Herb', icon: 'herb_g', type: 'heal', qty: 1 } : null,
              null,
              null
            ]
          };
        });
      state.squad = mates;
    }

    setupHudSession();

    /* ---- RE-Engine Authentic Vector Prompt Glyphs ---- */
    function svgFaceDisc(fill, label) {
      return (
        '<span class="ob-glyph" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<circle cx="12" cy="12" r="10.2" fill="' + fill + '" stroke="#d8dce0" stroke-width="1.5"/>' +
            '<circle cx="12" cy="12" r="9.1" stroke="rgba(0,0,0,0.38)" stroke-width="0.9"/>' +
            '<text x="12" y="16.1" text-anchor="middle" fill="#f8fafc" font-family="DM Sans, Arial, sans-serif" font-size="12.2" font-weight="600">' + label + '</text>' +
          '</svg>' +
        '</span>'
      );
    }

    function svgPsDisc(symbolSvg) {
      return (
        '<span class="ob-glyph" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<circle cx="12" cy="12" r="10.2" fill="#23272f" stroke="#d8dce0" stroke-width="1.5"/>' +
            '<circle cx="12" cy="12" r="9.1" stroke="rgba(0,0,0,0.45)" stroke-width="0.9"/>' +
            symbolSvg +
          '</svg>' +
        '</span>'
      );
    }

    function svgBumper(side, label) {
      // Exact RE-Engine contoured shoulder bumper silhouette (sloped top outer corner)
      const path = side === 'left'
        ? 'M3 10.5C3 6.2 6.8 3.2 12.2 3.2H27.5C28.9 3.2 30 4.3 30 5.7V16.8C30 18.2 28.9 19.3 27.5 19.3H5.5C4.1 19.3 3 18.2 3 16.8V10.5Z'
        : 'M2 5.7C2 4.3 3.1 3.2 4.5 3.2H19.8C25.2 3.2 29 6.2 29 10.5V16.8C29 18.2 27.9 19.3 26.5 19.3H4.5C3.1 19.3 2 18.2 2 16.8V5.7Z';
      return (
        '<span class="ob-glyph is-bumper" aria-hidden="true">' +
          '<svg viewBox="0 0 32 22" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="' + path + '" fill="rgba(22, 25, 30, 0.88)" stroke="#d8dce0" stroke-width="1.5"/>' +
            '<text x="16" y="14.9" text-anchor="middle" fill="#eceff4" font-family="DM Sans, Arial, sans-serif" font-size="9.6" font-weight="600" letter-spacing="0.03em">' + label + '</text>' +
          '</svg>' +
        '</span>'
      );
    }

    function svgDpad() {
      return (
        '<span class="ob-glyph" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="M9.5 3.5H14.5V9.5H20.5V14.5H14.5V20.5H9.5V14.5H3.5V9.5H9.5V3.5Z" fill="rgba(22, 25, 30, 0.85)" stroke="#d8dce0" stroke-width="1.5" stroke-linejoin="round"/>' +
          '</svg>' +
        '</span>'
      );
    }

    function glyph(kind) {
      if (kind === 'dpad') {
        return state.promptStyle === 'key' ? '<span class="ob-glyph-key">← / →</span>' : svgDpad();
      }
      if (kind === 'dpad_v') {
        return state.promptStyle === 'key' ? '<span class="ob-glyph-key">↑ / ↓</span>' : svgDpad();
      }
      if (state.promptStyle === 'ps') {
        if (kind === 'confirm') return svgPsDisc('<path d="M8.4 8.4L15.6 15.6M15.6 8.4L8.4 15.6" stroke="#7ea8e6" stroke-width="1.9" stroke-linecap="round"/>');
        if (kind === 'cancel') return svgPsDisc('<circle cx="12" cy="12" r="4.8" stroke="#d97575" stroke-width="1.9"/>');
        if (kind === 'x') return svgPsDisc('<rect x="7.8" y="7.8" width="8.4" height="8.4" rx="0.6" stroke="#d48fb6" stroke-width="1.8"/>');
        if (kind === 'y') return svgPsDisc('<path d="M12 7.2L16.8 15.5H7.2L12 7.2Z" stroke="#6ec4a6" stroke-width="1.8" stroke-linejoin="round"/>');
        if (kind === 'lb') return svgBumper('left', 'L1');
        if (kind === 'rb') return svgBumper('right', 'R1');
      } else if (state.promptStyle === 'key') {
        if (kind === 'confirm') return '<span class="ob-glyph-key">Enter</span>';
        if (kind === 'cancel') return '<span class="ob-glyph-key">Esc</span>';
        if (kind === 'x') return '<span class="ob-glyph-key">C</span>';
        if (kind === 'y') return '<span class="ob-glyph-key">P</span>';
        if (kind === 'lb') return '<span class="ob-glyph-key">Q</span>';
        if (kind === 'rb') return '<span class="ob-glyph-key">E</span>';
      } else {
        // Exact muted matte RE-Engine Xbox palette from reference:
        // A (#597a54), B (#923c3c), X (#3d6896), Y (#b08a38) + #d8dce0 bezel
        if (kind === 'confirm') return svgFaceDisc('#597a54', 'A');
        if (kind === 'cancel') return svgFaceDisc('#923c3c', 'B');
        if (kind === 'x') return svgFaceDisc('#3d6896', 'X');
        if (kind === 'y') return svgFaceDisc('#b08a38', 'Y');
        if (kind === 'lb') return svgBumper('left', 'LB');
        if (kind === 'rb') return svgBumper('right', 'RB');
      }
      return '';
    }

    function showRadio(msg) {
      state.radioText = msg;
      const el = root.querySelector('#ob-radio-toast');
      if (el) {
        el.textContent = msg;
        el.classList.add('visible');
      }
      clearTimeout(state.radioTimer);
      state.radioTimer = setTimeout(() => {
        const toast = root.querySelector('#ob-radio-toast');
        if (toast) toast.classList.remove('visible');
      }, 3400);
    }

    function goToScreen(nextScreen) {
      state.screen = nextScreen;
      state.settingsOpen = false;
      if (nextScreen === 'hud') {
        setupHudSession();
      }
      render();
      if (nextScreen === 'hud') {
        const sc = SCENARIOS[state.scenarioIndex];
        showRadio('Squad synced in ' + sc.location + ' — real-time world active.');
      }
    }

    /* ---- Main Menu Items (dynamic based on Start Game expansion) ---- */
    function getMainMenuItems() {
      const items = [{ id: 'start', label: 'Start Game', isSub: false, desc: 'Launch an online co-op lobby or solo survival session across File #1 & File #2.' }];
      if (state.startExpanded) {
        items.push(
          { id: 'host', label: 'Host Game', isSub: true, desc: 'Create a 4-player Raccoon City co-op lobby with custom scenario rules.' },
          { id: 'join', label: 'Join Game', isSub: true, desc: 'Matchmake into an active survivor lobby in progress.' },
          { id: 'single', label: 'Single Player', isSub: true, desc: 'Play offline with three AI-controlled co-op squadmates.' }
        );
      }
      items.push(
        { id: 'customize', label: 'Customize', isSub: false, desc: 'Preview alternate survivor costumes and classic 2003 HUD color themes.' },
        { id: 'store', label: 'Store', isSub: false, desc: 'Spend scenario completion points on bonus gallery art and soundtracks.' },
        { id: 'settings', label: 'Settings', isSub: false, desc: 'Configure controller button prompts, 2026 WCAG 10-foot accessibility, and UI SFX.' },
        { id: 'gallery', label: 'Gallery', isSub: false, desc: 'Inspect the 2003 PS2 vs. 2023 Remake before-and-after breakdown below.' }
      );
      return items;
    }

    function activateMainMenuItem(item) {
      if (!item) return;
      SoundEngine.play('confirm');
      if (item.id === 'start') {
        state.startExpanded = !state.startExpanded;
        render();
      } else if (item.id === 'host' || item.id === 'join' || item.id === 'single') {
        state.playMode = item.label;
        goToScreen('character');
      } else if (item.id === 'settings') {
        state.settingsOpen = true;
        render();
      } else if (item.id === 'gallery') {
        const target = document.querySelector('[data-switcher]');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Customize / Store quick feedback
        const card = root.querySelector('#ob-menu-status-v');
        if (card) {
          card.textContent = item.label + ' — Prototype preview locked to core flow (Start Game → Character → Scenario → Live Co-Op HUD).';
        }
      }
    }

    /* ---- Inventory Actions ---- */
    function handleItemAction(action) {
      const idx = state.selectedSlot;
      const item = state.inventory[idx];
      if (!item) return;

      if (action === 'equip') {
        state.inventory.forEach((it, i) => {
          if (it && it.type === 'weapon') it.equipped = i === idx;
        });
        SoundEngine.play('confirm');
        showRadio('Equipped ' + item.name + '.');
        renderHud();
      } else if (action === 'use') {
        if (item.type === 'heal' || item.type === 'heal_full') {
          state.playerStatus = 'FINE';
          state.infection = Math.max(5.0, state.infection - (item.type === 'heal_full' ? 6.5 : 2.5));
          item.qty -= 1;
          if (item.qty <= 0) state.inventory[idx] = null;
          SoundEngine.play('combine');
          showRadio('Used ' + item.name + ' — condition restored to FINE.');
        } else if (item.type === 'antivirus') {
          state.infection = Math.max(4.0, state.infection - 12.0);
          item.qty -= 1;
          if (item.qty <= 0) state.inventory[idx] = null;
          SoundEngine.play('combine');
          showRadio('Anti-Virus active — viral progression reduced.');
        } else {
          SoundEngine.play('move');
          showRadio(item.name + ' ready for context interaction in the world.');
        }
        renderHud();
      } else if (action === 'combine') {
        state.combineSourceSlot = idx;
        state.passModeSlot = null;
        SoundEngine.play('move');
        showRadio('Select a compatible item slot to combine with ' + item.name + '.');
        renderHud();
      } else if (action === 'pass') {
        state.passModeSlot = idx;
        state.combineSourceSlot = null;
        SoundEngine.play('move');
        showRadio('Click a highlighted teammate card on the left to hand off ' + item.name + '.');
        renderHud();
      } else if (action === 'discard') {
        const name = item.name;
        state.inventory[idx] = null;
        state.combineSourceSlot = null;
        state.passModeSlot = null;
        SoundEngine.play('back');
        showRadio('Discarded ' + name + ' to the floor.');
        renderHud();
      }
    }

    function tryCombine(srcIdx, dstIdx) {
      const a = state.inventory[srcIdx];
      const b = state.inventory[dstIdx];
      if (!a || !b || srcIdx === dstIdx) {
        state.combineSourceSlot = null;
        renderHud();
        return;
      }

      // Herb G + Herb R => Mixed Herb (G+R)
      if ((a.id === 'herb_g' && b.id === 'herb_r') || (a.id === 'herb_r' && b.id === 'herb_g')) {
        state.inventory[srcIdx] = {
          id: 'herb_mix',
          name: 'Mixed Herb (G+R)',
          icon: 'herb_mix',
          type: 'heal_full',
          qty: 1,
          desc: 'Fully restores vitality and steadies infection spikes.'
        };
        state.inventory[dstIdx] = null;
        state.combineSourceSlot = null;
        state.selectedSlot = srcIdx;
        SoundEngine.play('combine');
        showRadio('Combined Green + Red Herb → Mixed Herb (G+R)!');
        renderHud();
        return;
      }

      // Weapon + Ammo => Reload
      if ((a.type === 'weapon' && b.type === 'ammo' && b.combinesWith === a.id) ||
          (b.type === 'weapon' && a.type === 'ammo' && a.combinesWith === b.id)) {
        const weaponIdx = a.type === 'weapon' ? srcIdx : dstIdx;
        const ammoIdx = a.type === 'ammo' ? srcIdx : dstIdx;
        const weapon = state.inventory[weaponIdx];
        const ammo = state.inventory[ammoIdx];
        const needed = Math.max(0, (weapon.maxClip || 15) - weapon.qty);
        const loaded = Math.min(needed || ammo.qty, ammo.qty);
        weapon.qty += loaded;
        ammo.qty -= loaded;
        if (ammo.qty <= 0) state.inventory[ammoIdx] = null;
        state.combineSourceSlot = null;
        state.selectedSlot = weaponIdx;
        SoundEngine.play('combine');
        showRadio('Reloaded ' + weapon.name + ' (+' + loaded + ' rounds).');
        renderHud();
        return;
      }

      SoundEngine.play('back');
      showRadio('Those two items cannot be combined.');
      state.combineSourceSlot = null;
      renderHud();
    }

    function passItemToTeammate(mateIdx) {
      const slotIdx = state.passModeSlot;
      if (slotIdx === null) return;
      const item = state.inventory[slotIdx];
      const mate = state.squad[mateIdx];
      if (!item || !mate) return;

      const openIdx = mate.slots.findIndex((s) => s === null);
      if (openIdx === -1) {
        SoundEngine.play('back');
        showRadio(mate.char.shortName + '\'s 4-slot inventory is full!');
        return;
      }

      mate.slots[openIdx] = Object.assign({}, item, { equipped: false });
      if (item.type === 'heal' || item.type === 'heal_full') {
        mate.status = 'FINE';
      }
      state.inventory[slotIdx] = null;
      state.passModeSlot = null;
      SoundEngine.play('combine');
      showRadio(mate.char.shortName + ' (P' + mate.playerNum + '): "Got the ' + item.name + '! Thanks, covering you!"');
      renderHud();
    }

    /* ------------------------------------------------------------------------
       RENDERERS
       ------------------------------------------------------------------------ */
    function render() {
      // Sync stage visual modes
      stage.classList.toggle('wcag-2026', state.wcag2026);
      stage.classList.toggle('show-safezone', state.safezone);
      const showBio = (state.screen === 'startup' || state.screen === 'mainmenu');
      if (bioCanvas) bioCanvas.style.opacity = showBio ? '1' : '0';
      if (bioPhoto) bioPhoto.style.opacity = showBio ? '1' : '0';

      // Sync toolbar step pills & toggles
      root.querySelectorAll('.ob-step-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.jump === state.screen);
      });
      const wcagBtn = root.querySelector('#ob-btn-wcag');
      if (wcagBtn) wcagBtn.setAttribute('aria-pressed', String(state.wcag2026));
      const safeBtn = root.querySelector('#ob-btn-safezone');
      if (safeBtn) safeBtn.setAttribute('aria-pressed', String(state.safezone));
      const sfxBtn = root.querySelector('#ob-btn-sfx');
      if (sfxBtn) {
        sfxBtn.setAttribute('aria-pressed', String(state.sfx));
        sfxBtn.textContent = state.sfx ? 'SFX: On' : 'SFX: Muted';
      }
      const promptBtn = root.querySelector('#ob-btn-prompts');
      if (promptBtn) {
        const labels = { xbox: 'Prompts: Xbox (A/B)', ps: 'Prompts: PS (✕/○)', key: 'Prompts: Keyboard' };
        promptBtn.textContent = labels[state.promptStyle];
      }

      // Toggle screen visibility
      root.querySelectorAll('.ob-screen').forEach((el) => {
        el.classList.toggle('active', el.dataset.screen === state.screen);
      });

      // Settings modal inside TV
      const modal = root.querySelector('#ob-settings-modal');
      if (modal) modal.classList.toggle('open', state.settingsOpen);

      // Update active screen content
      renderStartup();
      renderMainMenu();
      renderCharacter();
      renderScenario();
      if (state.screen === 'hud') renderHud();
    }

    function renderStartup() {
      const promptEl = root.querySelector('#ob-startup-prompt');
      if (promptEl) {
        // Pure RE2 / RE3 Remake title continuity: clean floating START GAME
        promptEl.textContent = 'START GAME';
      }
    }

    function renderMainMenu() {
      const listEl = root.querySelector('#ob-main-menu-list');
      const items = getMainMenuItems();
      if (state.menuFocus >= items.length) state.menuFocus = items.length - 1;
      if (state.menuFocus < 0) state.menuFocus = 0;

      let html = '';
      items.forEach((it, idx) => {
        const cls = 'ob-menu-item' + (it.isSub ? ' is-sub' : '') + (idx === state.menuFocus ? ' focused' : '');
        html += '<button type="button" class="' + cls + '" data-menu-idx="' + idx + '">' + it.label + '</button>';
      });
      listEl.innerHTML = html;

      const active = items[state.menuFocus] || items[0];
      const kEl = root.querySelector('#ob-menu-status-k');
      const vEl = root.querySelector('#ob-menu-status-v');
      if (kEl) kEl.textContent = active.label;
      if (vEl) vEl.textContent = active.desc;

      const footer = root.querySelector('#ob-mainmenu-footer');
      if (footer) {
        footer.innerHTML =
          '<span class="ob-prompt-group">' +
            '<span class="ob-prompt-item" data-act="confirm">' + glyph('confirm') + ' Confirm</span>' +
            '<span class="ob-prompt-item" data-act="back">' + glyph('cancel') + ' Return</span>' +
          '</span>';
      }
    }

    function renderCharacter() {
      const rosterEl = root.querySelector('#ob-char-roster');
      const char = CHARACTERS[state.charIndex];

      rosterEl.innerHTML = CHARACTERS.map((c, idx) => {
        const focused = idx === state.charIndex ? ' focused' : '';
        return (
          '<button type="button" class="ob-roster-item' + focused + '" data-char-idx="' + idx + '">' +
            '<span>' + c.fullName + '</span>' +
          '</button>'
        );
      }).join('');

      root.querySelector('#ob-char-role').textContent = char.role;
      root.querySelector('#ob-char-name').textContent = char.fullName;
      root.querySelector('#ob-char-bio').textContent = char.bio;
      root.querySelector('#ob-char-abilities').innerHTML =
        '<div><strong>Unique Ability:</strong> ' + char.abilities[0] + '</div>' +
        '<div><strong>Unique Ability:</strong> ' + char.abilities[1] + '</div>' +
        '<div><strong>Personal Item:</strong> ' + char.personalItem + '</div>';

      // Slot capacity preview pips
      let pips = '';
      for (let i = 0; i < char.slots; i++) {
        pips += '<span class="ob-mini-slot' + (char.starterItems[i] ? ' filled' : '') + '"></span>';
      }
      root.querySelector('#ob-char-slots-preview').innerHTML =
        pips + '<span class="ob-slot-caption">' + char.slots + '-Slot Real-Time Inventory</span>';

      // Portrait slot: real image if configured in ASSET_MANIFEST, else stylized placeholder
      const portraitStage = root.querySelector('#ob-char-portrait-stage');
      const assetUrl = ASSET_MANIFEST.portraits[char.id];
      if (assetUrl) {
        portraitStage.innerHTML = '<img class="ob-portrait-img" src="' + assetUrl + '" alt="' + char.fullName + ' character portrait" />';
      } else {
        portraitStage.innerHTML =
          '<div class="ob-portrait-placeholder" style="--char-accent:' + char.accent + ';">' +
            '<span class="ob-placeholder-chip">Portrait Slot · ' + char.fileHint + '</span>' +
            getPortraitPlaceholderSvg(char) +
            '<div class="ob-portrait-badge">' +
              '<span>' + char.fullName + '</span>' +
              '<span style="color:#f87171;">READY FOR ASSET</span>' +
            '</div>' +
          '</div>';
      }

      const charFooter = root.querySelector('#ob-char-footer');
      charFooter.innerHTML =
        '<span class="ob-prompt-group">' +
          '<span class="ob-prompt-item" data-act="confirm">' + glyph('confirm') + ' Confirm</span>' +
          '<span class="ob-prompt-item" data-act="back">' + glyph('cancel') + ' Return</span>' +
        '</span>' +
        '<span class="ob-mode-pill"><span class="ob-mode-prefix">Mode</span><span>' + state.playMode + '</span></span>';
    }

    function renderScenario() {
      const sc = SCENARIOS[state.scenarioIndex];
      const listEl = root.querySelector('#ob-scenario-list');

      let html = '<div class="ob-file-group-label">File #1</div>';
      SCENARIOS.forEach((s, idx) => {
        if (idx === 5) html += '<div class="ob-file-group-label">File #2</div>';
        const focused = idx === state.scenarioIndex ? ' focused' : '';
        html +=
          '<button type="button" class="ob-scenario-item' + focused + '" data-sc-idx="' + idx + '">' +
            '<span>' + s.title + ' (' + s.chapter + ')</span>' +
          '</button>';
      });
      listEl.innerHTML = html;

      // Backdrop: real image if provided, else architectural atmospheric placeholder
      const bgWrap = root.querySelector('#ob-scenario-bg-wrap');
      const assetUrl = ASSET_MANIFEST.scenes[sc.id];
      if (assetUrl) {
        bgWrap.innerHTML = '<div class="ob-scenario-bg" style="background-image:url(\'' + assetUrl + '\');"></div>';
      } else {
        bgWrap.innerHTML =
          '<div class="ob-scene-art ' + sc.sceneClass + '" style="--scene-glow:' + sc.glow + ';">' +
            getScenePlaceholderSvg(sc) +
          '</div>' +
          '<div class="ob-scenario-bg"></div>';
      }

      const chipEl = root.querySelector('#ob-scenario-asset-chip');
      if (chipEl) {
        if (assetUrl) {
          chipEl.style.display = 'none';
        } else {
          chipEl.style.display = 'inline-block';
          chipEl.textContent = sc.featured
            ? 'Scene Slot · Drop ' + sc.fileHint
            : 'Placeholder Mood · ' + sc.location;
        }
      }

      root.querySelector('#ob-scenario-title').textContent = sc.title;
      root.querySelector('#ob-scenario-date').textContent = sc.date;
      root.querySelector('#ob-scenario-blurb').textContent = sc.blurb;

      const scModeCorner = root.querySelector('#ob-sc-mode-corner');
      if (scModeCorner) {
        scModeCorner.innerHTML = '<span class="ob-mode-prefix">Mode</span><span>' + state.playMode + '</span>';
      }

      const scFooter = root.querySelector('#ob-scenario-footer');
      scFooter.innerHTML =
        '<span class="ob-prompt-group">' +
          '<span class="ob-prompt-item" data-act="confirm">' + glyph('confirm') + ' Confirm</span>' +
          '<span class="ob-prompt-item" data-act="back">' + glyph('cancel') + ' Return</span>' +
        '</span>';
    }

    function renderHud() {
      const sc = SCENARIOS[state.scenarioIndex];
      const char = CHARACTERS[state.charIndex];

      // World backdrop behind HUD
      const worldEl = root.querySelector('#ob-hud-world-inner');
      const worldImg = ASSET_MANIFEST.hudWorld[sc.id] || ASSET_MANIFEST.scenes[sc.id];
      if (worldImg) {
        worldEl.style.backgroundImage = 'url("' + worldImg + '")';
        worldEl.innerHTML = '';
      } else {
        worldEl.style.backgroundImage = '';
        worldEl.innerHTML = '<div class="ob-scene-art ' + sc.sceneClass + '" style="--scene-glow:' + sc.glow + ';">' + getScenePlaceholderSvg(sc) + '</div>';
      }

      root.querySelector('#ob-hud-chapter').textContent = sc.title + ' (' + sc.chapter + ') · ' + sc.location;

      // Top RE-Engine 3-slot bumper carousel + pagination dots (exact reference match)
      const order = ['map', 'inventory', 'files'];
      const labels = { map: 'MAP', inventory: 'INVENTORY', files: 'FILES' };
      const curIdx = order.indexOf(state.hudTab);
      const prevTab = order[(curIdx + order.length - 1) % order.length];
      const nextTab = order[(curIdx + 1) % order.length];

      root.querySelector('#ob-hud-tabs').innerHTML =
        '<button type="button" class="ob-hud-carousel-btn" data-hud-tab="' + prevTab + '">' +
          glyph('lb') +
          '<span>' + labels[prevTab] + '</span>' +
        '</button>' +
        '<div class="ob-hud-carousel-center">' +
          '<div class="ob-hud-carousel-title">' + labels[state.hudTab] + '</div>' +
          '<div class="ob-hud-dots">' +
            order.map((t) => '<span class="ob-hud-dot' + (t === state.hudTab ? ' active' : '') + '" data-hud-tab="' + t + '" title="' + labels[t] + '"></span>').join('') +
          '</div>' +
        '</div>' +
        '<button type="button" class="ob-hud-carousel-btn" data-hud-tab="' + nextTab + '">' +
          glyph('rb') +
          '<span>' + labels[nextTab] + '</span>' +
        '</button>';

      const bodyEl = root.querySelector('#ob-hud-body');

      if (state.hudTab === 'map') {
        const areaTitle = sc.id === 'hive' ? 'Hospital' : sc.location.split('·')[0].trim();
        const objMain = sc.id === 'hive' ? 'Escape Raccoon Hospital' : 'Escape J\'s Bar';
        const objSub = sc.id === 'hive' ? 'Locate the Elevator Card Key in the 2F Ward' : 'Find the Rooftop Key in the 2F Staff Room';

        bodyEl.innerHTML =
          '<div class="ob-map-stage">' +
            '<div class="ob-map-objective">' +
              '<div class="ob-map-obj-main"><span>⌄</span><span>' + objMain + '</span></div>' +
              '<div class="ob-map-obj-sub">' + objSub + '</div>' +
            '</div>' +
            '<div class="ob-map-center">' +
              '<div class="ob-map-area-label">' + areaTitle + '</div>' +
              '<div class="ob-map-svg-wrap">' + getMapSvg(sc.id, state.mapFloor) + '</div>' +
            '</div>' +
            '<div class="ob-floor-pager" aria-label="Change Map Floor">' +
              '<button type="button" class="ob-floor-arrow" data-floor-set="2F" aria-label="Floor 2F">⌃</button>' +
              '<button type="button" class="ob-floor-btn' + (state.mapFloor === '2F' ? ' active' : '') + '" data-floor-set="2F">2F</button>' +
              '<button type="button" class="ob-floor-btn' + (state.mapFloor === '1F' ? ' active' : '') + '" data-floor-set="1F">1F</button>' +
              '<button type="button" class="ob-floor-arrow" data-floor-set="1F" aria-label="Floor 1F">⌄</button>' +
            '</div>' +
            '<div class="ob-map-legend">' +
              '<span class="ob-map-legend-row"><span class="ob-swatch complete"></span>Search Complete</span>' +
              '<span class="ob-map-legend-row"><span class="ob-swatch searching"></span>Currently Searching</span>' +
            '</div>' +
          '</div>';
      } else if (state.hudTab === 'files') {
        const files = sc.files || [];
        const activeFile = files[state.activeFileIdx] || files[0];
        const pages = activeFile.pages || [activeFile.body];
        if (state.activeFilePage >= pages.length) state.activeFilePage = 0;
        const pageText = pages[state.activeFilePage];
        const hasPrev = state.activeFilePage > 0;
        const hasNext = state.activeFilePage < pages.length - 1;

        bodyEl.innerHTML =
          '<div class="ob-files-stage">' +
            (files.length > 1
              ? '<div class="ob-file-title-pill">' +
                  files.map((f, idx) =>
                    '<button type="button" class="ob-file-switch-btn' + (idx === state.activeFileIdx ? ' active' : '') + '" data-file-idx="' + idx + '">' + f.title + '</button>'
                  ).join('') +
                '</div>'
              : '') +
            '<button type="button" class="ob-file-nav-arrow prev' + (hasPrev ? '' : ' disabled') + '" data-file-page="-1" aria-label="Previous page">‹</button>' +
            '<div class="ob-file-doc-wrap">' +
              '<div class="ob-file-paper-art">' + getDocumentPaperSvg() + '</div>' +
              '<div class="ob-file-text-layer">' +
                '<div class="ob-file-doc-date">' + activeFile.date + '</div>' +
                '<p class="ob-file-doc-body">' + pageText + '</p>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="ob-file-nav-arrow next' + (hasNext ? '' : ' disabled') + '" data-file-page="1" aria-label="Next page">›</button>' +
            '<div class="ob-file-pager">' + (state.activeFilePage + 1) + ' / ' + pages.length + '</div>' +
          '</div>';
      } else {
        // INVENTORY VIEW (3 squadmates left, clear gameplay sightline center, player grid + actions right)
        const squadHtml = state.squad.map((m, idx) => {
          const statusCls = m.status.toLowerCase();
          const targetCls = state.passModeSlot !== null ? ' is-targetable' : '';
          const matePortrait = ASSET_MANIFEST.portraits[m.char.id]
            ? '<img src="' + ASSET_MANIFEST.portraits[m.char.id] + '" alt="' + m.char.shortName + '" />'
            : '<span style="font-size:clamp(0.6rem,0.95cqw,0.78rem);font-weight:700;color:#94a3b8;">' + m.char.shortName.slice(0, 2).toUpperCase() + '</span>';

          return (
            '<div class="ob-mate-card ob-status-' + statusCls + targetCls + '" data-mate-idx="' + idx + '">' +
              '<div class="ob-mate-head">' +
                '<span class="ob-mate-name">' + m.char.shortName + ' (P' + m.playerNum + ')</span>' +
              '</div>' +
              '<div class="ob-mate-portrait-row">' +
                '<div class="ob-mate-avatar">' + matePortrait + '</div>' +
                '<div class="ob-mate-slots">' +
                  m.slots.map((sl) => '<div class="ob-mate-slot" title="' + (sl ? sl.name : 'Empty') + '">' + (sl ? getItemSvg(sl.icon) : '') + '</div>').join('') +
                '</div>' +
              '</div>' +
              getEcgStripHtml(m.status, false) +
            '</div>'
          );
        }).join('');

        const slotsHtml = state.inventory.map((it, idx) => {
          const isFocused = idx === state.selectedSlot;
          const isSrc = idx === state.combineSourceSlot;
          let isValidTarget = false;
          if (state.combineSourceSlot !== null && it && idx !== state.combineSourceSlot) {
            const src = state.inventory[state.combineSourceSlot];
            if (src && (src.combinesWith === it.id || it.combinesWith === src.id)) {
              isValidTarget = true;
            }
          }
          const cls = 'ob-inv-slot' + (isFocused ? ' focused' : '') + (isSrc ? ' is-combine-source' : '') + (isValidTarget ? ' is-combine-valid' : '');
          return (
            '<button type="button" class="' + cls + '" data-slot-idx="' + idx + '" aria-label="' + (it ? it.name : 'Empty slot') + '">' +
              (it ? getItemSvg(it.icon) : '') +
              (it && it.equipped ? '<span class="ob-slot-equipped">E</span>' : '') +
              (it && it.qty > 1 ? '<span class="ob-slot-qty">' + it.qty + '</span>' : '') +
            '</button>'
          );
        }).join('');

        const selItem = state.inventory[state.selectedSlot];
        let inspectorHtml = '';
        if (state.combineSourceSlot !== null) {
          inspectorHtml =
            '<div class="ob-item-card">' +
              '<div class="ob-item-title">Combine Mode Active</div>' +
              '<p class="ob-item-desc">Click another glowing slot (e.g., Green + Red Herb, or Handgun + Ammo) to combine.</p>' +
              '<div class="ob-item-actions"><button type="button" class="ob-act-btn cancel" data-inv-act="cancel-mode">Cancel</button></div>' +
            '</div>';
        } else if (state.passModeSlot !== null) {
          inspectorHtml =
            '<div class="ob-item-card">' +
              '<div class="ob-item-title">Pass Item to Squadmate</div>' +
              '<p class="ob-item-desc">Click any highlighted P2 / P3 / P4 card on the left to hand off this item in real time.</p>' +
              '<div class="ob-item-actions"><button type="button" class="ob-act-btn cancel" data-inv-act="cancel-mode">Cancel</button></div>' +
            '</div>';
        } else if (selItem) {
          const canEquip = selItem.type === 'weapon' && !selItem.equipped;
          const canCombine = Boolean(selItem.combinesWith) || selItem.type === 'weapon';
          let weaponAmmoHtml = '';
          if (selItem.type === 'weapon') {
            const matchingReserve = state.inventory
              .filter((it) => it && it.type === 'ammo' && it.combinesWith === selItem.id)
              .reduce((sum, it) => sum + it.qty, 0);
            weaponAmmoHtml =
              '<div class="ob-item-ammo-line">' +
                '<span>AMMO</span> ' + selItem.qty + ' / ' + (selItem.maxClip || selItem.qty) +
                ' &nbsp;·&nbsp; <span>RESERVE</span> ' + matchingReserve +
              '</div>';
          }
          inspectorHtml =
            '<div class="ob-item-card">' +
              '<div class="ob-item-title">' + selItem.name + (selItem.type !== 'weapon' && selItem.qty > 1 ? ' ×' + selItem.qty : '') + '</div>' +
              weaponAmmoHtml +
              '<p class="ob-item-desc">' + selItem.desc + '</p>' +
              '<div class="ob-item-actions">' +
                (canEquip ? '<button type="button" class="ob-act-btn primary" data-inv-act="equip">Equip</button>' : '') +
                (selItem.type !== 'weapon' && selItem.type !== 'ammo' ? '<button type="button" class="ob-act-btn primary" data-inv-act="use">Use</button>' : '') +
                (canCombine ? '<button type="button" class="ob-act-btn" data-inv-act="combine">Combine</button>' : '') +
                '<button type="button" class="ob-act-btn" data-inv-act="pass">Pass to Teammate</button>' +
                '<button type="button" class="ob-act-btn cancel" data-inv-act="discard">Discard</button>' +
              '</div>' +
            '</div>';
        } else {
          inspectorHtml =
            '<div class="ob-item-card">' +
              '<div class="ob-item-title">Empty Slot</div>' +
              '<p class="ob-item-desc">Select an occupied slot to Equip, Use, Combine, or Pass items to teammates.</p>' +
            '</div>';
        }

        const p1StatusCls = state.playerStatus.toLowerCase();
        bodyEl.innerHTML =
          '<div class="ob-squad-grid">' + squadHtml + '</div>' +
          '<div class="ob-center-sightline">' +
            '<span class="ob-live-world-pill"><span class="ob-live-dot"></span>Live Non-Pausing World</span>' +
            '<div id="ob-radio-toast" class="ob-radio-toast' + (state.radioText ? ' visible' : '') + '">' + state.radioText + '</div>' +
          '</div>' +
          '<div class="ob-player-panel">' +
            '<div class="ob-player-header">' +
              '<span><strong>' + char.shortName + ' (P1)</strong> · ' + char.slots + ' Slots</span>' +
              '<span style="font-size:0.86em;color:#94a3b8;">Click ECG to test states</span>' +
            '</div>' +
            '<div class="ob-player-grid ob-status-' + p1StatusCls + '">' + slotsHtml + '</div>' +
            getEcgStripHtml(state.playerStatus, true) +
            inspectorHtml +
          '</div>';
      }

      const vitalsEl = root.querySelector('#ob-hud-vitals');
      if (vitalsEl) {
        vitalsEl.style.display = state.hudTab === 'inventory' ? 'flex' : 'none';
      }
      updateVirusGaugeVisual();

      if (state.hudTab === 'files') {
        root.querySelector('#ob-hud-footer').style.marginLeft = 'auto';
        root.querySelector('#ob-hud-footer').innerHTML =
          '<span class="ob-prompt-group">' +
            '<span class="ob-prompt-item" data-act="right">' + glyph('dpad') + ' Flip Pages</span>' +
            '<span class="ob-prompt-item" data-act="confirm">' + glyph('confirm') + ' Next</span>' +
            '<span class="ob-prompt-item" data-act="back">' + glyph('cancel') + ' Close</span>' +
          '</span>';
      } else if (state.hudTab === 'map') {
        root.querySelector('#ob-hud-footer').style.marginLeft = 'auto';
        root.querySelector('#ob-hud-footer').innerHTML =
          '<span class="ob-prompt-group">' +
            '<span class="ob-prompt-item" data-act="up">' + glyph('dpad_v') + ' Change Floor</span>' +
            '<span class="ob-prompt-item" data-act="x">' + glyph('x') + ' Reset</span>' +
            '<span class="ob-prompt-item" data-act="back">' + glyph('cancel') + ' Close</span>' +
          '</span>';
      } else {
        root.querySelector('#ob-hud-footer').style.marginLeft = '0';
        root.querySelector('#ob-hud-footer').innerHTML =
          '<span class="ob-prompt-group">' +
            '<span class="ob-prompt-item" data-act="confirm">' + glyph('confirm') + ' Use / Equip</span>' +
            '<span class="ob-prompt-item" data-act="x">' + glyph('x') + ' Combine</span>' +
            '<span class="ob-prompt-item" data-act="y">' + glyph('y') + ' Pass</span>' +
            '<span class="ob-prompt-item" data-act="back">' + glyph('cancel') + ' Return</span>' +
          '</span>';
      }
    }

    // Initialize 3 bacterial plaque layer textures + live animated bacteria canvas inside stationary dish
    const vLowEl = root.querySelector('#ob-virus-layer-low');
    const vMidEl = root.querySelector('#ob-virus-layer-mid');
    const vHighEl = root.querySelector('#ob-virus-layer-high');
    const vBacteriaCanvas = root.querySelector('#ob-virus-bacteria-canvas');
    if (ASSET_MANIFEST.ui) {
      if (vLowEl) vLowEl.style.backgroundImage = 'url("' + ASSET_MANIFEST.ui.virusLow + '")';
      if (vMidEl) vMidEl.style.backgroundImage = 'url("' + ASSET_MANIFEST.ui.virusMid + '")';
      if (vHighEl) vHighEl.style.backgroundImage = 'url("' + ASSET_MANIFEST.ui.virusHigh + '")';
    }
    startBacteriaCanvas(
      vBacteriaCanvas,
      () => state.infection,
      () => state.screen === 'hud' && state.hudTab === 'inventory'
    );

    function updateVirusGaugeVisual() {
      const pct = Math.max(0, Math.min(99.9, state.infection));
      const virusEl = root.querySelector('#ob-virus-pct');
      const vitalsWrap = root.querySelector('#ob-hud-vitals');

      if (virusEl) {
        virusEl.textContent = pct.toFixed(1) + '%';
      }

      // Smoothly crossfade bacterial colony growth across infection 0% -> 100%
      const midOpacity = Math.max(0, Math.min(1, (pct - 12) / 38));
      const highOpacity = Math.max(0, Math.min(1, (pct - 48) / 36));
      if (vMidEl) vMidEl.style.opacity = midOpacity.toFixed(3);
      if (vHighEl) vHighEl.style.opacity = highOpacity.toFixed(3);

      if (vitalsWrap) {
        vitalsWrap.classList.remove('stage-low', 'stage-mid', 'stage-high');
        if (pct >= 65) vitalsWrap.classList.add('stage-high');
        else if (pct >= 32) vitalsWrap.classList.add('stage-mid');
        else vitalsWrap.classList.add('stage-low');
      }
    }

    /* ---- Live Clock & Infection Tick (while HUD is active) ---- */
    setInterval(() => {
      if (state.screen !== 'hud') return;
      state.playSeconds += 1;
      state.infection = Math.min(99.9, state.infection + 0.12);

      const hrs = String(Math.floor(state.playSeconds / 3600)).padStart(2, '0');
      const mins = String(Math.floor((state.playSeconds % 3600) / 60)).padStart(2, '0');
      const secs = String(state.playSeconds % 60).padStart(2, '0');

      const timeEl = root.querySelector('#ob-hud-playtime');
      if (timeEl) timeEl.textContent = 'PLAY TIME  ' + hrs + ':' + mins + ':' + secs;
      updateVirusGaugeVisual();
    }, 1000);

    /* ------------------------------------------------------------------------
       UNIFIED NAVIGATION ACTIONS (Used by Keyboard, Click, and Gamepad!)
       ------------------------------------------------------------------------ */
    function nav(dir) {
      if (state.settingsOpen) {
        if (dir === 'back' || dir === 'confirm') {
          state.settingsOpen = false;
          SoundEngine.play('back');
          render();
        }
        return;
      }

      if (state.screen === 'startup') {
        if (dir === 'confirm') {
          SoundEngine.play('confirm');
          goToScreen('mainmenu');
        }
        return;
      }

      if (state.screen === 'mainmenu') {
        const items = getMainMenuItems();
        if (dir === 'down') {
          state.menuFocus = (state.menuFocus + 1) % items.length;
          SoundEngine.play('move');
          renderMainMenu();
        } else if (dir === 'up') {
          state.menuFocus = (state.menuFocus - 1 + items.length) % items.length;
          SoundEngine.play('move');
          renderMainMenu();
        } else if (dir === 'confirm') {
          activateMainMenuItem(items[state.menuFocus]);
        } else if (dir === 'back') {
          SoundEngine.play('back');
          goToScreen('startup');
        }
        return;
      }

      if (state.screen === 'character') {
        if (dir === 'down' || dir === 'right') {
          state.charIndex = (state.charIndex + 1) % CHARACTERS.length;
          SoundEngine.play('move');
          renderCharacter();
        } else if (dir === 'up' || dir === 'left') {
          state.charIndex = (state.charIndex - 1 + CHARACTERS.length) % CHARACTERS.length;
          SoundEngine.play('move');
          renderCharacter();
        } else if (dir === 'confirm') {
          SoundEngine.play('confirm');
          goToScreen('scenario');
        } else if (dir === 'back') {
          SoundEngine.play('back');
          goToScreen('mainmenu');
        }
        return;
      }

      if (state.screen === 'scenario') {
        if (dir === 'down') {
          state.scenarioIndex = (state.scenarioIndex + 1) % SCENARIOS.length;
          SoundEngine.play('move');
          renderScenario();
        } else if (dir === 'up') {
          state.scenarioIndex = (state.scenarioIndex - 1 + SCENARIOS.length) % SCENARIOS.length;
          SoundEngine.play('move');
          renderScenario();
        } else if (dir === 'confirm') {
          SoundEngine.play('confirm');
          goToScreen('hud');
        } else if (dir === 'back') {
          SoundEngine.play('back');
          goToScreen('character');
        }
        return;
      }

      if (state.screen === 'hud') {
        const tabs = ['map', 'inventory', 'files'];
        if (dir === 'lb') {
          const i = (tabs.indexOf(state.hudTab) - 1 + tabs.length) % tabs.length;
          state.hudTab = tabs[i];
          SoundEngine.play('move');
          renderHud();
        } else if (dir === 'rb') {
          const i = (tabs.indexOf(state.hudTab) + 1) % tabs.length;
          state.hudTab = tabs[i];
          SoundEngine.play('move');
          renderHud();
        } else if (dir === 'back') {
          if (state.combineSourceSlot !== null || state.passModeSlot !== null) {
            state.combineSourceSlot = null;
            state.passModeSlot = null;
            SoundEngine.play('back');
            renderHud();
          } else {
            SoundEngine.play('back');
            goToScreen('scenario');
          }
        } else if (state.hudTab === 'inventory') {
          const len = state.inventory.length;
          if (dir === 'right') {
            state.selectedSlot = (state.selectedSlot + 1) % len;
            SoundEngine.play('move');
            renderHud();
          } else if (dir === 'left') {
            state.selectedSlot = (state.selectedSlot - 1 + len) % len;
            SoundEngine.play('move');
            renderHud();
          } else if (dir === 'down' && len > 4) {
            state.selectedSlot = (state.selectedSlot + 4) % len;
            SoundEngine.play('move');
            renderHud();
          } else if (dir === 'up' && len > 4) {
            state.selectedSlot = (state.selectedSlot - 4 + len) % len;
            SoundEngine.play('move');
            renderHud();
          } else if (dir === 'confirm') {
            if (state.combineSourceSlot !== null) {
              tryCombine(state.combineSourceSlot, state.selectedSlot);
            } else {
              const it = state.inventory[state.selectedSlot];
              if (it) handleItemAction(it.type === 'weapon' ? 'equip' : 'use');
            }
          } else if (dir === 'x') {
            handleItemAction('combine');
          } else if (dir === 'y') {
            handleItemAction('pass');
          }
        } else if (state.hudTab === 'files') {
          const files = SCENARIOS[state.scenarioIndex].files || [];
          const activeFile = files[state.activeFileIdx] || files[0];
          const pages = activeFile.pages || [activeFile.body];
          if (dir === 'right' || dir === 'confirm') {
            state.activeFilePage = (state.activeFilePage + 1) % pages.length;
            SoundEngine.play('move');
            renderHud();
          } else if (dir === 'left') {
            state.activeFilePage = (state.activeFilePage - 1 + pages.length) % pages.length;
            SoundEngine.play('move');
            renderHud();
          } else if (dir === 'down' && files.length > 1) {
            state.activeFileIdx = (state.activeFileIdx + 1) % files.length;
            state.activeFilePage = 0;
            SoundEngine.play('move');
            renderHud();
          } else if (dir === 'up' && files.length > 1) {
            state.activeFileIdx = (state.activeFileIdx - 1 + files.length) % files.length;
            state.activeFilePage = 0;
            SoundEngine.play('move');
            renderHud();
          }
        } else if (state.hudTab === 'map') {
          if (dir === 'up' || dir === 'down') {
            state.mapFloor = state.mapFloor === '2F' ? '1F' : '2F';
            SoundEngine.play('move');
            renderHud();
          } else if (dir === 'x') {
            state.mapFloor = SCENARIOS[state.scenarioIndex].id === 'hive' ? '2F' : '1F';
            SoundEngine.play('confirm');
            renderHud();
          }
        }
      }
    }

    /* ------------------------------------------------------------------------
       DOM EVENT BINDINGS
       ------------------------------------------------------------------------ */
    root.addEventListener('click', (e) => {
      // Toolbar step jump
      const jumpBtn = e.target.closest('.ob-step-pill');
      if (jumpBtn) {
        SoundEngine.play('confirm');
        goToScreen(jumpBtn.dataset.jump);
        return;
      }

      // UX Inspector controls
      if (e.target.closest('#ob-btn-wcag')) {
        state.wcag2026 = !state.wcag2026;
        SoundEngine.play('move');
        render();
        return;
      }
      if (e.target.closest('#ob-btn-safezone')) {
        state.safezone = !state.safezone;
        SoundEngine.play('move');
        render();
        return;
      }
      if (e.target.closest('#ob-btn-sfx')) {
        state.sfx = !state.sfx;
        SoundEngine.enabled = state.sfx;
        if (state.sfx) SoundEngine.play('move');
        render();
        return;
      }
      if (e.target.closest('#ob-btn-prompts')) {
        const order = ['xbox', 'ps', 'key'];
        state.promptStyle = order[(order.indexOf(state.promptStyle) + 1) % order.length];
        SoundEngine.play('move');
        render();
        return;
      }
      if (e.target.closest('#ob-btn-fullscreen')) {
        if (!document.fullscreenElement) {
          viewportShell.requestFullscreen && viewportShell.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen && document.exitFullscreen().catch(() => {});
        }
        return;
      }

      // Settings modal buttons
      if (e.target.closest('#ob-close-settings')) {
        state.settingsOpen = false;
        SoundEngine.play('back');
        render();
        return;
      }

      // Startup click anywhere
      if (e.target.closest('[data-screen="startup"]')) {
        nav('confirm');
        return;
      }

      // Footer prompt clicks
      const promptAct = e.target.closest('[data-act]');
      if (promptAct) {
        nav(promptAct.dataset.act);
        return;
      }

      // Main menu click
      const menuBtn = e.target.closest('[data-menu-idx]');
      if (menuBtn) {
        state.menuFocus = Number(menuBtn.dataset.menuIdx);
        activateMainMenuItem(getMainMenuItems()[state.menuFocus]);
        return;
      }

      // Character select click
      const charBtn = e.target.closest('[data-char-idx]');
      if (charBtn) {
        const idx = Number(charBtn.dataset.charIdx);
        if (idx === state.charIndex) {
          nav('confirm');
        } else {
          state.charIndex = idx;
          SoundEngine.play('move');
          renderCharacter();
        }
        return;
      }

      // Scenario select click
      const scBtn = e.target.closest('[data-sc-idx]');
      if (scBtn) {
        const idx = Number(scBtn.dataset.scIdx);
        if (idx === state.scenarioIndex) {
          nav('confirm');
        } else {
          state.scenarioIndex = idx;
          SoundEngine.play('move');
          renderScenario();
        }
        return;
      }

      // HUD Tabs
      const tabBtn = e.target.closest('[data-hud-tab]');
      if (tabBtn) {
        state.hudTab = tabBtn.dataset.hudTab;
        SoundEngine.play('move');
        renderHud();
        return;
      }

      // HUD Files list & page flip arrows
      const fileBtn = e.target.closest('[data-file-idx]');
      if (fileBtn) {
        state.activeFileIdx = Number(fileBtn.dataset.fileIdx);
        state.activeFilePage = 0;
        SoundEngine.play('move');
        renderHud();
        return;
      }

      const filePageBtn = e.target.closest('[data-file-page]');
      if (filePageBtn) {
        const delta = Number(filePageBtn.dataset.filePage);
        const files = SCENARIOS[state.scenarioIndex].files || [];
        const activeFile = files[state.activeFileIdx] || files[0];
        const pages = activeFile.pages || [activeFile.body];
        state.activeFilePage = Math.max(0, Math.min(pages.length - 1, state.activeFilePage + delta));
        SoundEngine.play('move');
        renderHud();
        return;
      }

      // HUD Map Floor Switcher (2F / 1F)
      const floorBtn = e.target.closest('[data-floor-set]');
      if (floorBtn) {
        state.mapFloor = floorBtn.dataset.floorSet;
        SoundEngine.play('move');
        renderHud();
        return;
      }

      // HUD Inventory slot
      const slotBtn = e.target.closest('[data-slot-idx]');
      if (slotBtn) {
        const idx = Number(slotBtn.dataset.slotIdx);
        if (state.combineSourceSlot !== null) {
          tryCombine(state.combineSourceSlot, idx);
        } else {
          state.selectedSlot = idx;
          state.passModeSlot = null;
          SoundEngine.play('move');
          renderHud();
        }
        return;
      }

      // HUD Item action button
      const actBtn = e.target.closest('[data-inv-act]');
      if (actBtn) {
        const act = actBtn.dataset.invAct;
        if (act === 'cancel-mode') {
          state.combineSourceSlot = null;
          state.passModeSlot = null;
          SoundEngine.play('back');
          renderHud();
        } else {
          handleItemAction(act);
        }
        return;
      }

      // Cycle viral infection stages (16% Low -> 48% Mid -> 84% High) when clicking dish OR percentage
      if (e.target.closest('#ob-virus-gauge') || e.target.closest('#ob-virus-readout-wrap')) {
        if (state.infection < 32) state.infection = 48.5;
        else if (state.infection < 65) state.infection = 84.2;
        else state.infection = 16.4;
        SoundEngine.play('move');
        updateVirusGaugeVisual();
        showRadio('Viral gauge preview: ' + state.infection.toFixed(1) + '% — watch the plaque colonies bloom.');
        return;
      }

      // Cycle P1 ECG status preview (FINE -> CAUTION -> BLEED) on click
      if (e.target.closest('[data-cycle-p1-status]')) {
        const states = ['FINE', 'CAUTION', 'BLEED'];
        state.playerStatus = states[(states.indexOf(state.playerStatus) + 1) % states.length];
        SoundEngine.play('move');
        showRadio('P1 Condition preview: ' + state.playerStatus + ' (use a Herb or Spray to restore FINE).');
        renderHud();
        return;
      }

      // HUD Teammate pass target
      const mateCard = e.target.closest('[data-mate-idx]');
      if (mateCard && state.passModeSlot !== null) {
        passItemToTeammate(Number(mateCard.dataset.mateIdx));
      }
    });

    /* ---- Keyboard Listener (active when console stage is focused or clicked) ---- */
    let stageActive = true;
    stage.addEventListener('pointerdown', () => {
      stageActive = true;
      stage.focus({ preventScroll: true });
    });

    document.addEventListener('keydown', (e) => {
      // Ignore if lightbox is open or user is typing in an input
      const lb = document.getElementById('lightbox');
      if (lb && lb.classList.contains('open')) return;
      if (!stageActive && !document.fullscreenElement) return;
      // Only intercept arrows when stage is reasonably in viewport
      const rect = stage.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const key = e.key;
      if (key === 'ArrowDown' || key === 's' || key === 'S') {
        e.preventDefault();
        nav('down');
      } else if (key === 'ArrowUp' || key === 'w' || key === 'W') {
        e.preventDefault();
        nav('up');
      } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        e.preventDefault();
        nav('left');
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        e.preventDefault();
        nav('right');
      } else if (key === 'Enter' || key === ' ') {
        if (document.activeElement && document.activeElement.tagName === 'A') return;
        e.preventDefault();
        nav('confirm');
      } else if (key === 'Escape' || key === 'Backspace') {
        if (!document.fullscreenElement) {
          e.preventDefault();
          nav('back');
        }
      } else if (key === 'q' || key === 'Q') {
        nav('lb');
      } else if (key === 'e' || key === 'E') {
        nav('rb');
      } else if (key === 'c' || key === 'C') {
        nav('x');
      } else if (key === 'p' || key === 'P') {
        nav('y');
      }
    });

    /* ---- Native Browser Gamepad API Polling (Xbox / DualSense / USB) ---- */
    const gpBadge = root.querySelector('#ob-gamepad-badge');
    const gpLabel = root.querySelector('#ob-gamepad-label');
    let lastPadTime = 0;

    function pollGamepad() {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      let pad = null;
      for (let i = 0; i < pads.length; i++) {
        if (pads[i]) { pad = pads[i]; break; }
      }

      if (pad) {
        if (gpBadge && !gpBadge.classList.contains('connected')) {
          gpBadge.classList.add('connected');
          if (gpLabel) gpLabel.textContent = 'Gamepad Connected';
        }
        const now = performance.now();
        if (now - lastPadTime > 190) {
          const b = pad.buttons;
          const ax = pad.axes[0] || 0;
          const ay = pad.axes[1] || 0;
          if (b[0]?.pressed) { nav('confirm'); lastPadTime = now; }
          else if (b[1]?.pressed) { nav('back'); lastPadTime = now; }
          else if (b[2]?.pressed) { nav('x'); lastPadTime = now; }
          else if (b[3]?.pressed) { nav('y'); lastPadTime = now; }
          else if (b[4]?.pressed) { nav('lb'); lastPadTime = now; }
          else if (b[5]?.pressed) { nav('rb'); lastPadTime = now; }
          else if (b[12]?.pressed || ay < -0.55) { nav('up'); lastPadTime = now; }
          else if (b[13]?.pressed || ay > 0.55) { nav('down'); lastPadTime = now; }
          else if (b[14]?.pressed || ax < -0.55) { nav('left'); lastPadTime = now; }
          else if (b[15]?.pressed || ax > 0.55) { nav('right'); lastPadTime = now; }
        }
      } else if (gpBadge && gpBadge.classList.contains('connected')) {
        gpBadge.classList.remove('connected');
        if (gpLabel) gpLabel.textContent = 'Gamepad Ready';
      }

      requestAnimationFrame(pollGamepad);
    }
    requestAnimationFrame(pollGamepad);

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOutbreakDemo);
  } else {
    initOutbreakDemo();
  }
})();
