// Line icons used across the site.
//
// Each icon is drawn on a 24 × 24 grid with lines only; size and colour come
// from CSS (see .gm-icon in shared/page.css, colour = the text colour).
//
// Use an icon in a page:
//   <svg class="gm-icon" aria-hidden="true"><use href="#i-cart"></use></svg>
//
// Add an icon: add a line below with a new name and its SVG shapes.
(() => {
  const ICONS = {
    // Topics
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M2 3h3l2.6 11.2a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 1.9-1.4L21 7H6.2"/>',
    lantern: '<path d="M12 1v2M12 21v2"/><rect x="8" y="3" width="8" height="2.5" rx="1"/><rect x="8" y="18.5" width="8" height="2.5" rx="1"/><path d="M8.5 5.5C4.5 7 3 9.3 3 12s1.5 5 5.5 6.5M15.5 5.5C19.5 7 21 9.3 21 12s-1.5 5-5.5 6.5"/><path d="M12 5.5c-2 1.8-3 4-3 6.5s1 4.7 3 6.5c2-1.8 3-4 3-6.5s-1-4.7-3-6.5z"/>',
    metro: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14"/><path d="M9 13.5h.01M15 13.5h.01"/><path d="m8 21 2-4M16 21l-2-4"/>',
    scale: '<path d="M12 3v18"/><path d="M7 21h10"/><path d="M4 7h16"/><path d="M2 14l2.5-7L7 14a2.5 2.5 0 0 1-5 0z"/><path d="M17 14l2.5-7L22 14a2.5 2.5 0 0 1-5 0z"/>',
    passport: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/>',
    cap: '<path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 9v6"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/><path d="M10 20v-6h4v6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',

    // Journey stages
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12C12 8 9 5 4 5c0 4 3 7 8 7z"/><path d="M12 14c0-3 2.5-6 7-6 0 3.5-2.5 6-7 6z"/>',
    map: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
    sunrise: '<path d="M12 3v3"/><path d="m4.9 8.9 1.4 1.4M19.1 8.9l-1.4 1.4"/><path d="M2 17h2M20 17h2"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M2 21h20"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',

    // Daily shopping services
    riceball: '<path d="M12 3.5c-1.4 0-2.5.9-3.3 2.3L4.2 14.2C3 16.4 4.4 19 6.8 19h10.4c2.4 0 3.8-2.6 2.6-4.8l-4.5-8.4C14.5 4.4 13.4 3.5 12 3.5z"/><path d="M9 19v-4.5h6V19"/>',
    parcel: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/><path d="m7.5 5.5 9 5"/>',
    receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>',

    // City exploration
    bowl: '<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="m13 3-2.5 9M19 4l-6 8"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3v3M15.5 4.5h3"/>',

    // Offices, documents and services
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9z"/><path d="M9 12h6M9 16h4"/>',
    "clipboard-check": '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9z"/><path d="m9 14 2 2 4-4"/>',
    document: '<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="M9 13h6M9 17h6"/>',
    files: '<path d="M15 2H9a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7z"/><path d="M15 2v5h5"/><path d="M4 7v12a3 3 0 0 0 3 3h9"/>',
    upload: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    store: '<path d="M3 9 4.5 4h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9"/><path d="M10 21v-5h4v5"/>',
    phone: '<path d="M21 16.5v3a2 2 0 0 1-2.2 2A19 19 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7l.6 3a2 2 0 0 1-.6 1.8L8 11a15 15 0 0 0 5 5l1.5-1.5a2 2 0 0 1 1.8-.6l3 .6a2 2 0 0 1 1.7 2z"/>',
    "plus-circle": '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    "list-check": '<path d="M11 6h10M11 12h10M11 18h10"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
    spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15v4M17 17h4"/>',

    // Health and safety
    stethoscope: '<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1"/><path d="M9 14v2a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="11" r="2"/>',
    siren: '<path d="M6 18v-6a6 6 0 0 1 12 0v6"/><path d="M4 18h16v3H4z"/><path d="M12 2v2M3.5 6.5l1.4 1.4M20.5 6.5l-1.4 1.4"/><path d="M12 10v4"/>',
    shield: '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    "shield-plus": '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/><path d="M12 8v6M9 11h6"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    gavel: '<path d="m14 13-7.5 7.5a2.1 2.1 0 0 1-3-3L11 10"/><path d="m16 16 6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',

    // Study and work
    languages: '<path d="M3 5h10M8 3v2"/><path d="M5 5c1 3.5 3.5 6.5 7 8M11 5c-1 3.5-3.5 6.5-7 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>',
    pencil: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="m14.5 5.5 3 3"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2 0-1.5-1.5-2-1.5-3.5S13.6 13 15 13h2a4 4 0 0 0 4-4c0-3.3-4-6-9-6z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>',
    trophy: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
    "id-card": '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5 16a3.5 3.5 0 0 1 7 0"/><path d="M15 10h4M15 14h3"/>',
    infinity: '<path d="M12 12c-2-2.6-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.4 5.5-4zm0 0c2 2.6 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.4-5.5 4z"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',

    // Living
    wifi: '<path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M12 20h.01"/>',
    router: '<rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 17h.01M10 17h.01"/><path d="M15 13V9"/><path d="M11.5 7.5a5 5 0 0 1 7 0M9 5a8.5 8.5 0 0 1 12 0"/>',
    sim: '<path d="M15 2H8a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V5z"/><rect x="9" y="11" width="6" height="7" rx="1"/><path d="M12 11v7M9 14.5h6"/>',
    "house-check": '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/><path d="m9 14.5 2 2 4-4"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8"/><path d="m16 7 3 3M19 4l2 2"/>',
    suitcase: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3"/><path d="M9 11v5M15 11v5"/><path d="M7 20v2M17 20v2"/>',

    // Everyday rules
    walk: '<circle cx="13" cy="4" r="2"/><path d="M15 21l-2-5-3-2 1-5"/><path d="M7 21l3-7"/><path d="M6 11l2.5-3.5L13 8l2.5 3.5H19"/>',
    "trash-bag": '<path d="M8.5 2.5 12 6l3.5-3.5"/><path d="M9 6c-3.5 2-5 6-4.5 10 .4 3.5 3.5 5.5 7.5 5.5s7.1-2 7.5-5.5c.5-4-1-8-4.5-10z"/><path d="M7 13h10"/>',
    helmet: '<path d="M3 14A9 9 0 0 1 21 12.5V15h-8l-2 4H5a2 2 0 0 1-2-2z"/><path d="m13 15 .6-5H21"/>',
    "no-smoking": '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/><path d="M7 13h7M16.5 13h.5"/>',
    "no-food": '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/><path d="M10 6.5v4a2 2 0 0 0 4 0v-4M12 12.5v5"/>',
    glass: '<path d="M8 22h8M12 15v7"/><path d="M6 2h12l-1 7a5 5 0 0 1-10 0z"/><path d="M6.5 6h11"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M5 6l1.2 14a2 2 0 0 0 2 2h7.6a2 2 0 0 0 2-2L19 6"/><path d="M10 11v6M14 11v6"/>',
    recycle: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 21v-5h-5"/>',
    apple: '<path d="M12 7c-1-2-3-2.5-4.5-2-3 .8-4 4.5-3 8 1 3.8 3.5 7 6 7 .8 0 1-.3 1.5-.3s.7.3 1.5.3c2.5 0 5-3.2 6-7 1-3.5 0-7.2-3-8-1.5-.5-3.5 0-4.5 2z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
    battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="M7 10v4M5 12h4M13 12h3"/>',
    cup: '<path d="M5 8h14l-1.5 12.5a2 2 0 0 1-2 1.5h-7a2 2 0 0 1-2-1.5z"/><path d="M4 8h16"/><path d="M12 8l2-6"/>',
    mute: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/>',
    paw: '<circle cx="7" cy="9" r="1.8"/><circle cx="10.5" cy="5.5" r="1.8"/><circle cx="14.5" cy="5.5" r="1.8"/><circle cx="18" cy="9" r="1.8"/><path d="M12.5 11c-2.5 0-5.5 4-5.5 6.5 0 1.8 1.5 3 3 3 1 0 1.7-.5 2.5-.5s1.5.5 2.5.5c1.5 0 3-1.2 3-3 0-2.5-3-6.5-5.5-6.5z"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.2-6.1C9.5 14.4 12 13 13 12"/>',
    "tap-card": '<rect x="2" y="10" width="13" height="10" rx="2"/><path d="M2 14h13"/><path d="M17.5 8.5a4 4 0 0 1 0 5.5M20 6a7.5 7.5 0 0 1 0 10.5"/>',

    // Safety, travel and checklists
    typhoon: '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C12 5 15 3 19 3c-2 1-3 3-3 5"/><path d="M12 14.5c0 4.5-3 6.5-7 6.5 2-1 3-3 3-5"/><path d="M9.5 12C5 12 3 9 3 5c1 2 3 3 5 3"/><path d="M14.5 12c4.5 0 6.5 3 6.5 7-1-2-3-3-5-3"/>',
    quake: '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="m11 9-1.5 3 2.5 2-1.5 3"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16"/><path d="M8 3v8M16 3v8"/><path d="M7.5 14.5h.01M16.5 14.5h.01"/><path d="M7 18v3M17 18v3"/>',
    train: '<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14"/><path d="M8.5 13h.01M15.5 13h.01"/><path d="M7 21l2-5M17 21l-2-5"/><path d="M8 19h8"/>',
    taxi: '<path d="M9 3h6l1 3"/><path d="M5 11l2-5h10l2 5"/><rect x="3" y="11" width="18" height="6" rx="2"/><path d="M6 17v2M18 17v2"/><path d="M7 14h.01M17 14h.01"/>',
    mountain: '<path d="m2 20 7-12 4 6 3-4 6 10z"/><path d="m7.5 10.5 1.5 1 1.5-1"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18"/><path d="M8 2v4M16 2v4"/><path d="m9 15 2 2 4-4"/>',
  };

  const NS = "http://www.w3.org/2000/svg";
  const sprite = document.createElementNS(NS, "svg");
  sprite.setAttribute("aria-hidden", "true");
  sprite.style.display = "none";
  sprite.innerHTML = Object.entries(ICONS)
    .map(([name, shapes]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${shapes}</symbol>`)
    .join("");
  document.body.prepend(sprite);
})();
