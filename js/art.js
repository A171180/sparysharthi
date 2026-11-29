/* Illustrations as inline SVG (no image files): farmer, crops, field scene */
const ART = {};

ART.crops = {
  wheat: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 62V16" stroke="#9a7b1c" stroke-width="3" stroke-linecap="round"/><g fill="#e8b02d"><ellipse cx="32" cy="9" rx="4" ry="8"/><ellipse cx="25" cy="19" rx="4" ry="8" transform="rotate(-28 25 19)"/><ellipse cx="39" cy="19" rx="4" ry="8" transform="rotate(28 39 19)"/><ellipse cx="25" cy="31" rx="4" ry="8" transform="rotate(-28 25 31)"/><ellipse cx="39" cy="31" rx="4" ry="8" transform="rotate(28 39 31)"/></g><path d="M32 52c-8-2-13-8-14-14 7 1 13 6 14 14zM32 56c8-2 13-8 14-14-7 1-13 6-14 14z" fill="#6aa84f"/></svg>',
  rice: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 62C20 30 30 10 46 14" stroke="#7aa23a" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#f1d77a" stroke="#c9a93a" stroke-width=".8"><ellipse cx="46" cy="16" rx="3" ry="5" transform="rotate(20 46 16)"/><ellipse cx="50" cy="24" rx="3" ry="5" transform="rotate(10 50 24)"/><ellipse cx="46" cy="30" rx="3" ry="5"/><ellipse cx="40" cy="22" rx="3" ry="5" transform="rotate(-10 40 22)"/><ellipse cx="38" cy="32" rx="3" ry="5" transform="rotate(-10 38 32)"/></g><path d="M20 58C12 52 8 44 8 36c8 4 12 12 12 22zM22 58c8-4 14-4 20-2-6 4-14 6-20 2z" fill="#5f9f3a"/></svg>',
  cotton: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 62V30M32 44L16 30M32 40l16-12" stroke="#7a5a2b" stroke-width="3" stroke-linecap="round" fill="none"/><g fill="#fff" stroke="#c8c8c8" stroke-width="1"><circle cx="32" cy="20" r="7"/><circle cx="26" cy="23" r="6"/><circle cx="38" cy="23" r="6"/><circle cx="14" cy="26" r="6"/><circle cx="9" cy="29" r="4"/><circle cx="50" cy="24" r="6"/><circle cx="55" cy="27" r="4"/></g><g fill="#5f9f3a"><path d="M32 30l-7-5h14z"/><path d="M14 33l-6-4h12z"/><path d="M50 31l-6-4h12z"/></g></svg>',
  maize: '<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="30" rx="11" ry="22" fill="#f2c230" stroke="#c99a12" stroke-width="1.5"/><g fill="#d9a514"><circle cx="28" cy="16" r="2"/><circle cx="36" cy="16" r="2"/><circle cx="32" cy="20" r="2"/><circle cx="28" cy="24" r="2"/><circle cx="36" cy="24" r="2"/><circle cx="32" cy="28" r="2"/><circle cx="28" cy="32" r="2"/><circle cx="36" cy="32" r="2"/><circle cx="32" cy="36" r="2"/></g><path d="M32 62C14 56 12 34 22 26c2 12 6 20 10 36zM32 62c18-6 20-28 10-36-2 12-6 20-10 36z" fill="#62a844"/></svg>',
  mustard: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 62V20M32 40L18 26M32 36l14-12M32 28L22 14" stroke="#5f9f3a" stroke-width="3" stroke-linecap="round" fill="none"/><g fill="#f6d11f"><circle cx="32" cy="14" r="3.5"/><circle cx="27" cy="18" r="3.5"/><circle cx="37" cy="18" r="3.5"/><circle cx="18" cy="23" r="3.5"/><circle cx="14" cy="27" r="3"/><circle cx="46" cy="21" r="3.5"/><circle cx="50" cy="25" r="3"/><circle cx="22" cy="11" r="3"/><circle cx="26" cy="8" r="3"/></g></svg>',
  other: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 62V32" stroke="#5f9f3a" stroke-width="3" stroke-linecap="round"/><path d="M32 36C20 36 14 28 14 20c12 0 18 6 18 16zM32 30c0-10 6-16 18-16 0 8-6 16-18 16z" fill="#6aa84f"/></svg>'
};

/* Punjabi farmer in a turban. The mouth group is animated while the app speaks. */
ART.farmer = '<svg viewBox="0 0 120 150" aria-hidden="true">'
  + '<path d="M16 150c0-32 14-54 44-54s44 22 44 54z" fill="#f7f4ea" stroke="#d8d2bd"/>'
  + '<path d="M34 108c12 14 40 14 52 0l5 10c-14 16-48 16-62 0z" fill="#2e7d32"/>'
  + '<circle cx="60" cy="64" r="25" fill="#d9a066"/>'
  + '<path d="M36 68c2 24 12 32 24 32s22-8 24-32c-6 10-14 15-24 15s-18-5-24-15z" fill="#3b3b3b"/>'
  + '<path d="M33 54c0-24 13-35 27-35s27 11 27 35c-8-9-18-13-27-13s-19 4-27 13z" fill="#ef8a17"/>'
  + '<path d="M38 42c14-9 30-9 44 0M35 50c17-9 33-9 50 0" stroke="#c96d0a" fill="none" stroke-width="2"/>'
  + '<circle cx="50" cy="62" r="2.7" fill="#222"/><circle cx="70" cy="62" r="2.7" fill="#222"/>'
  + '<path d="M44 56q6-4 12 0M64 56q6-4 12 0" stroke="#222" stroke-width="2" fill="none"/>'
  + '<g class="mouth"><path d="M52 77q8 7 16 0" stroke="#fff" fill="none" stroke-width="3" stroke-linecap="round"/></g>'
  + '</svg>';

/* Field scene for the home banner; colours come from CSS variables (light/dark) */
ART.scene = (() => {
  let tufts = '';
  for (let i = 0; i < 15; i++) {
    const x = 14 + i * 27, y = 134 + (i % 3) * 11;
    tufts += '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0V-16" stroke="#9a7b1c" stroke-width="2"/><ellipse cx="0" cy="-20" rx="3" ry="6" fill="#e8b02d"/></g>';
  }
  return '<svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'
    + '<rect width="400" height="170" style="fill:var(--sky)"/>'
    + '<circle class="sun" cx="330" cy="38" r="20" fill="#ffd54a"/>'
    + '<path d="M0 110C60 80 120 90 180 105S320 90 400 100V170H0z" style="fill:var(--hill)"/>'
    + '<path d="M0 126h400v44H0z" style="fill:var(--field)"/>'
    + '<g stroke="#b08a1e" stroke-width="2" opacity=".5"><path d="M0 136h400M0 147h400M0 158h400"/></g>'
    + '<g class="sway">' + tufts + '</g></svg>';
})();
