/**
 * AGORA Demlik - 18 Ülke / 4 Kıta Etkileşimli Dünya Haritam Bileşeni
 * Gündüz ve 16.00+ Akşam modlarında aktif harman ülkelerini ve keşfedilmiş pasaport ülkelerini gösterir.
 */

import { CONFIG, TEAS, COUNTRIES_BY_CODE } from "./store.js?v=3";

const ORIGIN_COORDS = [
  { code: "EC", px: 154, py: 194, bx: 100, by: 185 },
  { code: "AR", px: 180, py: 278, bx: 210, by: 278 },
  { code: "MA", px: 318, py: 132, bx: 264, by: 119 },
  { code: "GR", px: 370, py: 115, bx: 334, by: 75 },
  { code: "TR", px: 394, py: 115, bx: 383, by: 75 },
  { code: "EG", px: 386, py: 142, bx: 330, by: 140 },
  { code: "SD", px: 388, py: 166, bx: 332, by: 162 },
  { code: "ET", px: 412, py: 176, bx: 442, by: 163 },
  { code: "KE", px: 410, py: 196, bx: 442, by: 190 },
  { code: "ZA", px: 382, py: 278, bx: 412, by: 276 },
  { code: "IR", px: 442, py: 132, bx: 435, by: 87 },
  { code: "IN", px: 506, py: 154, bx: 472, by: 115 },
  { code: "LK", px: 514, py: 186, bx: 503, by: 210 },
  { code: "TH", px: 566, py: 168, bx: 551, by: 206 },
  { code: "CN", px: 582, py: 126, bx: 557, by: 79 },
  { code: "TW", px: 622, py: 148, bx: 652, by: 148 },
  { code: "KR", px: 636, py: 118, bx: 621, by: 71 },
  { code: "JP", px: 668, py: 118, bx: 698, by: 103 }
];

function formatCountAccusativeTr(n) {
  const suffixes = {
    0: "ını", 1: "ini", 2: "sini", 3: "ünü", 4: "ünü",
    5: "ini", 6: "sını", 7: "sini", 8: "ini", 9: "unu",
    10: "unu", 11: "ini", 12: "sini", 13: "ünü", 14: "ünü",
    15: "ini", 16: "sını", 17: "sini", 18: "ini"
  };
  return `${n}'${suffixes[n] || "ini"}`;
}

export function renderPassportMapHTML({
  currentCodes = [],
  discoveredCodes = [],
  selectedCountry = null
}) {
  const currentSet = new Set(currentCodes);
  const discoveredSet = new Set([...discoveredCodes, ...currentCodes]);

  // Aktif harmandaki ülkeler arasında zarif bağlantı yayı
  const activeNodes = ORIGIN_COORDS.filter((n) => currentSet.has(n.code));
  let routeLines = "";
  for (let i = 0; i < activeNodes.length - 1; i++) {
    const a = activeNodes[i];
    const b = activeNodes[i + 1];
    const mx = ((a.px + b.px) / 2).toFixed(1);
    const my = (Math.min(a.py, b.py) - 22).toFixed(1);
    routeLines += `<path d="M${a.px},${a.py} Q${mx},${my} ${b.px},${b.py}" fill="none" stroke="var(--cta)" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  }

  const pinsSvg = ORIGIN_COORDS.map((node) => {
    const isCurrent = currentSet.has(node.code);
    const isDiscovered = discoveredSet.has(node.code);
    const cx = node.bx + 11;
    const cy = node.by + 8.5;

    const dotFill = isCurrent ? "var(--cta)" : isDiscovered ? "var(--green)" : "var(--border)";
    const dotR = isCurrent ? "4.6" : isDiscovered ? "3.8" : "3.0";
    const boxFill = isCurrent ? "var(--cta)" : isDiscovered ? "var(--surface)" : "var(--bg)";
    const boxStroke = isCurrent ? "var(--cta)" : isDiscovered ? "var(--green)" : "var(--border)";
    const textFill = isCurrent ? "var(--cta-text)" : isDiscovered ? "var(--text)" : "var(--text-muted)";

    return `
      <g class="map-origin-node" data-country-pick="${node.code}" style="cursor:pointer" role="button" tabindex="0" aria-label="${COUNTRIES_BY_CODE[node.code]?.name_tr || node.code}">
        <line x1="${node.px}" y1="${node.py}" x2="${cx}" y2="${cy}" stroke="${boxStroke}" stroke-width="0.85"/>
        <circle cx="${node.px}" cy="${node.py}" r="${dotR}" fill="${dotFill}" stroke="var(--bg)" stroke-width="1.1"/>
        <rect x="${node.bx}" y="${node.by}" width="22" height="17" rx="2" fill="${boxFill}" stroke="${boxStroke}" stroke-width="1.1"/>
        <text x="${cx}" y="${cy + 0.5}" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="600" fill="${textFill}" text-anchor="middle" dominant-baseline="central">${node.code}</text>
      </g>
    `;
  }).join("");

  const stampsHtml = CONFIG.countries
    .map((c) => {
      const isCurrent = currentSet.has(c.code);
      const isDiscovered = discoveredSet.has(c.code);
      const cls = isCurrent
        ? "country-stamp is-current"
        : isDiscovered
          ? "country-stamp is-discovered"
          : "country-stamp";
      return `<button type="button" class="${cls}" data-country-pick="${c.code}" title="${c.name_tr} (${c.continent})">${c.code} · ${c.name_tr}</button>`;
    })
    .join("");

  let drawerHtml = "";
  if (selectedCountry && COUNTRIES_BY_CODE[selectedCountry]) {
    const info = COUNTRIES_BY_CODE[selectedCountry];
    const countryTeas = TEAS.filter((t) => t.country_code === selectedCountry);
    drawerHtml = `
      <div class="country-drawer">
        <div class="mono" style="font-weight:600;margin-bottom:0.2rem;">${info.code} · ${info.name_tr} (${info.continent})</div>
        <div>${countryTeas.map((t) => `<strong>${t.name}</strong> <span class="mono">(${t.brew_temp_c} °C · ${String(t.brew_time_min).replace(".", ",")} dk)</span>`).join(" · ")}</div>
      </div>
    `;
  }

  return `
    <div class="passport-section">
      <div class="passport-header">
        <div>
          <span class="section-heading" style="font-size:1rem;">Dünya Haritam</span>
          <span class="mono" style="font-size:0.73rem;color:var(--cta);margin-left:0.45rem;font-weight:600;">18 ülkeden ${formatCountAccusativeTr(discoveredSet.size)} keşfettin</span>
        </div>
        <button type="button" class="link-btn" data-action="reset-passport">Pasaportu Sıfırla</button>
      </div>
      <div class="passport-svg-wrap">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 335" role="img" aria-label="18 Ülke Dünya Haritam">
          <line x1="16" y1="110" x2="744" y2="110" stroke="var(--map-grid)" stroke-width="0.75" stroke-dasharray="3 4"/>
          <line x1="16" y1="185" x2="744" y2="185" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="6 4"/>
          <line x1="16" y1="255" x2="744" y2="255" stroke="var(--map-grid)" stroke-width="0.75" stroke-dasharray="3 4"/>
          <g fill="var(--map-land)" stroke="var(--map-land-stroke)" stroke-width="1" stroke-linejoin="round">
            <path d="M58,52 L145,46 L186,68 L178,108 L150,132 L134,162 L116,158 L98,128 L72,96 Z"/>
            <path d="M148,172 L192,182 L224,214 L216,262 L188,314 L168,318 L156,274 L142,216 Z"/>
            <path d="M312,56 L382,48 L416,66 L412,102 L386,116 L364,122 L338,118 L314,104 L306,82 Z"/>
            <path d="M314,128 L374,126 L408,144 L428,182 L418,228 L398,284 L372,294 L354,256 L346,208 L312,186 L302,154 Z"/>
            <path d="M416,54 L568,46 L652,68 L664,108 L632,148 L596,184 L564,192 L532,168 L504,186 L482,156 L444,154 L414,128 L402,104 Z"/>
            <path d="M664,104 L678,112 L672,134 L658,128 Z"/>
            <path d="M578,198 L626,206 L638,222 L586,220 Z"/>
            <path d="M598,244 L668,242 L682,278 L652,302 L604,292 Z"/>
          </g>
          ${routeLines}
          ${pinsSvg}
        </svg>
      </div>
      <div class="passport-stamps">${stampsHtml}</div>
      ${drawerHtml}
    </div>
  `;
}
