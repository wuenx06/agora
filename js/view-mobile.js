/**
 * AGORA Demlik - "/" Mobil QR Deneyimi (Sinematik Çay Atölyesi Sürümü)
 * - Açılışta temanın özgün hero görseli (hero-day.webp / hero-evening.webp), 07 Kavşak seçili ve Başla görünür.
 * - 07 Kavşak / 13 Günü Kapat / 10 Masa Dağılmasın (ve 08 Mor Yuzu) geçişlerinde DOM yıkımı olmadan yumuşak cross-fade.
 * - Diğer sekmeler (Kendi Demin, Kütüphane, Kod) hero'suz, çerçevesiz, ferah editoryal düzende.
 */

import {
  CONFIG,
  TEAS,
  BLENDS,
  GATES,
  TEAS_BY_ID,
  BLENDS_BY_CODE,
  COUNTRIES_BY_CODE,
  enrichPresetBlend,
  buildCustomRecipe,
  resolveCode,
  getDiscoveredCountries,
  markCountriesDiscovered,
  resetDiscoveredCountries,
  saveCustomBlendMeta,
  formatMinutesTr
} from "./store.js";
import { renderPassportMapHTML } from "./passport-widget.js";

const VISUAL_BY_CODE = {
  "01": "./assets/visuals/01.webp",
  "02": "./assets/visuals/02.webp",
  "03": "./assets/visuals/03.webp",
  "04": "./assets/visuals/04.webp",
  "05": "./assets/visuals/05.webp",
  "06": "./assets/visuals/06.webp",
  "07": "./assets/visuals/07.webp",
  "08": "./assets/visuals/08.webp",
  "09": "./assets/visuals/09.webp",
  "10": "./assets/visuals/10.webp",
  "11": "./assets/visuals/11.webp",
  "12": "./assets/visuals/12.webp",
  "13": "./assets/visuals/13.webp",
  "14": "./assets/visuals/14.webp",
  "15": "./assets/visuals/15.webp"
};

// 30 tekli kökenin fincandaki gerçek dem rengi (herbarium arşivi & özel harman spektrumu için)
const TEA_LIQUOR_COLOR = {
  "tea-01": "#7DA85B", // Japon Sencha - taze zümrüt yeşili
  "tea-02": "#E5D8A8", // Çin Bai Mu Dan - soluk şampanya
  "tea-03": "#D4B65E", // Tayvan Oolong - parlak altın yeşim
  "tea-04": "#8A3318", // Hint Assam - koyu bakır kestane
  "tea-05": "#945224", // Japon Hojicha - kavrulmuş kehribar
  "tea-06": "#6A3E82", // Kenya Mor Çayı - antosiyanin menekşe
  "tea-07": "#4B1E12", // Yunnan Shou Pu-erh - kadifemsi koyu maun
  "tea-08": "#C9853B", // Darjeeling Second Flush - kayısı altını
  "tea-09": "#B9B55C", // Japon Genmaicha - saman-yeşil altın
  "tea-10": "#8E9F4A", // Yerba Mate - bitkisel yeşil altın
  "tea-11": "#A6AF4F", // Amazon Guayusa - şafak altın yeşili
  "tea-12": "#9E302C", // Etiyopya Cascara - kuru vişne yakutu
  "tea-13": "#6D3B22", // Ekvador Kakao Kabuğu - sıcak kakao kahvesi
  "tea-14": "#D7B24B", // Anadolu Ihlamuru - çiçek balı altını
  "tea-15": "#D9B85B", // Uzak Doğu Zencefili - parlak sarı kehribar
  "tea-16": "#B32B2E", // Anadolu Kuşburnu - canlı kırmızı
  "tea-17": "#A63A1F", // Güney Afrika Rooibos - kızıl bakır
  "tea-18": "#E2C96E", // Mısır Papatyası - yumuşak papatya sarısı
  "tea-19": "#8CB46B", // Fas Nanesi - berrak nane yeşili
  "tea-20": "#A35224", // Seylan Tarçını - sıcak tarçın bakırı
  "tea-21": "#DC9134", // Anadolu Portakal Kabuğu - parlak narenciye
  "tea-22": "#E4BF44", // Güney Kore Yuzu - parlak altın narenciye
  "tea-23": "#C28B3E", // Japon Sobacha - kavrulmuş bisküvi altını
  "tea-24": "#A8B56C", // Hint Yeşil Kakulesi - soluk yeşil altın
  "tea-25": "#D3BA5A", // Yunan Olimpos Dağ Çayı - sıcak dağ altını
  "tea-26": "#E09A1F", // İran Horasan Safranı - yoğun krosin altını
  "tea-27": "#9E1932", // Sudan Hibiskusu - yakut karkadeh kırmızısı
  "tea-28": "#C8CC72", // Tayland Limon Otu - açık limon yeşili
  "tea-29": "#D99AA2", // Anadolu Şam Gülü - narin gül pembesi
  "tea-30": "#95A357"  // Hint Tulsi - aromatik yaprak yeşili
};

// Özel kombinasyonlarda (101-994 / Kendi Demin) baskın bileşene göre 15 harman görselinden atmosfer eşleşmesi
const TEA_ATMOSPHERE_CODE = {
  "tea-01": "02", "tea-02": "04", "tea-03": "05", "tea-04": "06", "tea-05": "07",
  "tea-06": "08", "tea-07": "09", "tea-08": "12", "tea-09": "14", "tea-10": "02",
  "tea-11": "15", "tea-12": "07", "tea-13": "07", "tea-14": "01", "tea-15": "01",
  "tea-16": "03", "tea-17": "13", "tea-18": "04", "tea-19": "05", "tea-20": "06",
  "tea-21": "06", "tea-22": "08", "tea-23": "13", "tea-24": "09", "tea-25": "10",
  "tea-26": "10", "tea-27": "11", "tea-28": "15", "tea-29": "12", "tea-30": "14"
};

const VITRIN_CODES = ["07", "13", "10"];

function getThemeHeroUrl(isEvening) {
  return isEvening ? "./assets/visuals/hero-evening.webp" : "./assets/visuals/hero-day.webp";
}

function getItemVisualUrl(item, isEvening) {
  if (!item) return getThemeHeroUrl(isEvening);
  if (!item.is_custom && item.code && VISUAL_BY_CODE[item.code]) {
    return VISUAL_BY_CODE[item.code];
  }
  if (item.color_change?.enabled) return VISUAL_BY_CODE["08"];
  if (Array.isArray(item.ingredients) && item.ingredients.length > 0) {
    const sorted = [...item.ingredients].sort((a, b) => (b.ratio_pct || 0) - (a.ratio_pct || 0));
    const dominantCode = TEA_ATMOSPHERE_CODE[sorted[0].tea_id];
    if (dominantCode && VISUAL_BY_CODE[dominantCode]) {
      return VISUAL_BY_CODE[dominantCode];
    }
  }
  return getThemeHeroUrl(isEvening);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let preloadedOnce = false;
function preloadVitrinVisuals() {
  if (preloadedOnce || typeof window === "undefined") return;
  preloadedOnce = true;
  // Yalnızca açılış teması ve 3 vitrin harmanı önyüklenir; kalan 12 harman lazy-load ile ihtiyaç anında gelir
  const run = () => {
    const urls = [
      "./assets/visuals/hero-day.webp",
      "./assets/visuals/hero-evening.webp",
      ...VITRIN_CODES.map((c) => VISUAL_BY_CODE[c])
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(run, { timeout: 1500 });
  } else {
    setTimeout(run, 350);
  }
}

export function createMobileController(rootEl, appApi) {
  const state = {
    tab: "kapilar", // "kapilar" | "kendi-demin" | "kutuphane" | "kod-gir"
    featuredCode: "07", // Açılışta 07 Kavşak seçili
    heroUsesBlendVisual: false, // Açılışta temanın kendi hero fotoğrafı görünür
    activeHeroLayer: "a",
    currentHeroSrc: "",
    selectedGateId: null,
    activeFilter: "all", // "all" | "after16" | "sifir" | "dusuk" | "orta" | "yuksek" | "pregnancy"
    nightShowAll: false,
    activeItem: null,
    selectedPassportCountry: null,
    expandedTeaId: null,
    rubyShifted: false,
    timer: {
      running: false,
      fastDemo: true,
      elapsedSec: 0,
      totalSec: 180,
      finished: false,
      intervalId: null
    },
    builder: {
      teaIds: ["tea-09", "tea-29"],
      customRatios: null,
      customTitle: "",
      categoryFilter: "all"
    },
    library: {
      category: "all",
      onlyAfter16: false
    },
    lookupInput: "",
    lookupError: ""
  };

  function stopTimerInterval() {
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.running = false;
  }

  function resetTimerForItem(item) {
    stopTimerInterval();
    const totalSec = Math.max(30, Math.round((Number(item?.brew_time_min) || 3) * 60));
    state.timer.elapsedSec = 0;
    state.timer.totalSec = totalSec;
    state.timer.finished = false;
  }

  function openItemCard(item, pushCodeUrl = true) {
    if (!item) return;
    state.activeItem = item;
    state.rubyShifted = false;
    resetTimerForItem(item);
    if (Array.isArray(item.country_codes) && item.country_codes.length > 0) {
      markCountriesDiscovered(item.country_codes);
    }
    if (pushCodeUrl && item.code) {
      appApi.syncHashForItem(item.code);
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startOrPauseTimer() {
    if (!state.activeItem) return;
    if (state.timer.running) {
      stopTimerInterval();
      renderTimerOnly();
      return;
    }
    if (state.timer.finished) {
      state.timer.elapsedSec = 0;
      state.timer.finished = false;
    }
    state.timer.running = true;
    state.timer.intervalId = setInterval(() => {
      const stepSec = state.timer.fastDemo ? 3 : 0.2;
      state.timer.elapsedSec = Math.min(state.timer.totalSec, state.timer.elapsedSec + stepSec);
      if (state.timer.elapsedSec >= state.timer.totalSec) {
        state.timer.finished = true;
        stopTimerInterval();
        if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          try { navigator.vibrate([80, 50, 80]); } catch { /* ignore */ }
        }
      }
      renderTimerOnly();
    }, 200);
    renderTimerOnly();
  }

  function formatClock(sec) {
    const clean = Math.max(0, Math.ceil(sec));
    const m = Math.floor(clean / 60);
    const s = clean % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getActiveBrewStepNote(item) {
    const steps = item?.brew_steps || [];
    if (steps.length <= 1) {
      return steps[0]?.note || `${item.brew_temp_c} °C suda ${formatMinutesTr(item.brew_time_min)} demlenir.`;
    }
    const progress = state.timer.totalSec > 0 ? state.timer.elapsedSec / state.timer.totalSec : 0;
    const totalStepMin = steps.reduce((a, st) => a + (Number(st.time_min) || 1), 0);
    let acc = 0;
    for (let i = 0; i < steps.length; i++) {
      acc += (Number(steps[i].time_min) || 1) / totalStepMin;
      if (progress <= acc || i === steps.length - 1) {
        const typeLabel = CONFIG.labels_tr.brew_step_types[steps[i].type] || "Demleme";
        return `Adım ${steps[i].step}/${steps.length} · ${typeLabel} (${steps[i].temp_c} °C): ${steps[i].note}`;
      }
    }
    return steps[0].note;
  }

  function renderTimerOnly() {
    const clockEl = rootEl.querySelector("#live-timer-clock");
    const fillEl = rootEl.querySelector("#live-timer-fill");
    const stepEl = rootEl.querySelector("#live-timer-step");
    const btnStartEl = rootEl.querySelector("#btn-timer-toggle");
    if (!clockEl || !state.activeItem) {
      render();
      return;
    }
    const rem = state.timer.totalSec - state.timer.elapsedSec;
    const pct = state.timer.totalSec > 0 ? Math.min(100, (state.timer.elapsedSec / state.timer.totalSec) * 100) : 0;
    clockEl.textContent = state.timer.finished ? "HAZIR" : formatClock(rem);
    if (fillEl) fillEl.style.width = `${pct.toFixed(1)}%`;
    if (stepEl) {
      stepEl.textContent = state.timer.finished
        ? "Demin hazır. Yaprakları süzüp ilk yudumu alabilirsin."
        : getActiveBrewStepNote(state.activeItem);
    }
    if (btnStartEl) {
      btnStartEl.textContent = state.timer.running
        ? "Duraklat"
        : state.timer.finished
          ? "Yeniden Demle"
          : "Demlemeyi Başlat";
    }
  }

  function getDesiredHeroSrc() {
    const isEvening = appApi.isEveningMode();
    if (state.heroUsesBlendVisual && VISUAL_BY_CODE[state.featuredCode]) {
      return VISUAL_BY_CODE[state.featuredCode];
    }
    return getThemeHeroUrl(isEvening);
  }

  function getDesiredHeroWhisper() {
    const isEvening = appApi.isEveningMode();
    if (state.heroUsesBlendVisual && BLENDS_BY_CODE[state.featuredCode]) {
      const b = BLENDS_BY_CODE[state.featuredCode];
      return {
        left: b.display_code,
        right: `${b.brew_temp_c} °C · ${formatMinutesTr(b.brew_time_min)}`
      };
    }
    return {
      left: isEvening ? "AKŞAM MEYDANI · 16.00+" : "AGORA ATÖLYE · 18 ÜLKE",
      right: "30 KÖKEN · 15 HARMAN"
    };
  }

  /**
   * DOM'u yıkmadan çift katmanlı sinematik cross-fade ile hero fotoğrafını ve vitrin seçimini günceller.
   */
  function crossFadeHeroTo(targetSrc, whisper) {
    const layerA = rootEl.querySelector("#hero-layer-a");
    const layerB = rootEl.querySelector("#hero-layer-b");
    const leftEl = rootEl.querySelector("#hero-whisper-left");
    const rightEl = rootEl.querySelector("#hero-whisper-right");

    if (leftEl && whisper) leftEl.textContent = whisper.left;
    if (rightEl && whisper) rightEl.textContent = whisper.right;

    if (!layerA || !layerB || !targetSrc || state.currentHeroSrc === targetSrc) return;

    const incoming = state.activeHeroLayer === "a" ? layerB : layerA;
    const outgoing = state.activeHeroLayer === "a" ? layerA : layerB;

    const reveal = () => {
      incoming.classList.add("is-visible");
      outgoing.classList.remove("is-visible");
      state.activeHeroLayer = state.activeHeroLayer === "a" ? "b" : "a";
      state.currentHeroSrc = targetSrc;
    };

    incoming.alt = whisper ? `${whisper.left} · AGORA Demlik` : "AGORA Demlik";
    if (incoming.getAttribute("src") === targetSrc && incoming.complete) {
      reveal();
    } else {
      incoming.onload = () => {
        incoming.onload = null;
        reveal();
      };
      incoming.src = targetSrc;
      if (incoming.complete) {
        incoming.onload = null;
        reveal();
      }
    }
  }

  function selectVitrinBlend(code) {
    const b = BLENDS_BY_CODE[code];
    if (!b) return;
    const alreadyVisualizedSame = state.featuredCode === code && state.heroUsesBlendVisual;
    if (alreadyVisualizedSame) {
      openItemCard(enrichPresetBlend(b), true);
      return;
    }

    state.featuredCode = code;
    state.heroUsesBlendVisual = Boolean(VISUAL_BY_CODE[code]);

    rootEl.querySelectorAll("[data-vitrin-code]").forEach((row) => {
      const active = row.getAttribute("data-vitrin-code") === code;
      row.classList.toggle("is-active", active);
      row.setAttribute("aria-pressed", String(active));
    });

    const ctaSub = rootEl.querySelector("#btn-start-sub");
    if (ctaSub) ctaSub.textContent = `${b.code} · ${b.signature_name}`;

    crossFadeHeroTo(getDesiredHeroSrc(), getDesiredHeroWhisper());
  }

  function getFilteredBlends() {
    const isEvening = appApi.isEveningMode();
    let list = BLENDS.map((b) => enrichPresetBlend(b));

    if (state.selectedGateId) {
      const gate = GATES.find((g) => g.id === state.selectedGateId);
      if (gate) {
        const set = new Set(gate.blend_ids);
        list = list.filter((b) => set.has(b.id));
      }
    }

    if (state.activeFilter === "after16") {
      list = list.filter((b) => b.filters.after_16_friendly);
    } else if (state.activeFilter === "pregnancy") {
      list = list.filter((b) => b.filters.pregnancy_friendly);
    } else if (["sifir", "dusuk", "orta", "yuksek"].includes(state.activeFilter)) {
      list = list.filter((b) => b.caffeine_level === state.activeFilter);
    }

    if (isEvening && !state.nightShowAll) {
      list.sort((a, b) => {
        if (a.filters.after_16_friendly !== b.filters.after_16_friendly) {
          return a.filters.after_16_friendly ? -1 : 1;
        }
        return Number(a.code) - Number(b.code);
      });
    } else {
      list.sort((a, b) => Number(a.code) - Number(b.code));
    }

    return list;
  }

  function renderPips(score) {
    let html = `<span class="pips" aria-label="${score}/5">`;
    for (let i = 1; i <= 5; i++) {
      html += `<span class="pip${i <= score ? " is-on" : ""}"></span>`;
    }
    html += "</span>";
    return html;
  }

  /* ========================================================================
     1) DEM KARTI (/07/, /13/, /10/, /08/ ve özel reçeteler)
     ======================================================================== */
  function renderDemCardView(item) {
    const isEvening = appApi.isEveningMode();
    const heroUrl = getItemVisualUrl(item, isEvening);
    const cafLabel = CONFIG.labels_tr.caffeine_level[item.caffeine_level] || item.caffeine_level;
    const cafRange = item.caffeine_mg_max === 0 ? "0 mg" : `${item.caffeine_mg_min}-${item.caffeine_mg_max} mg`;
    const serveText = (item.serve_modes || ["sicak"])
      .map((m) => CONFIG.labels_tr.serve_modes[m] || m)
      .join(" / ");

    const ingredientsHtml = item.ingredients
      .map((ing) => {
        const tea = TEAS_BY_ID[ing.tea_id];
        const country = tea ? COUNTRIES_BY_CODE[tea.country_code]?.name_tr || tea.country_code : "";
        return `
          <li class="ing-row">
            <span>${escapeHtml(tea ? tea.name : ing.tea_id)} <span class="mono" style="font-size:0.71rem;color:var(--text-muted);">${escapeHtml(country)}</span></span>
            <span class="ing-pct">%${ing.ratio_pct}</span>
          </li>
        `;
      })
      .join("");

    const axes = [
      ["govde", CONFIG.labels_tr.taste_axes.govde],
      ["ferahlik", CONFIG.labels_tr.taste_axes.ferahlik],
      ["tatlilik", CONFIG.labels_tr.taste_axes.tatlilik],
      ["asidite_baharat", CONFIG.labels_tr.taste_axes.asidite_baharat]
    ];
    const tasteHtml = axes
      .map(
        ([k, label]) => `
        <div class="taste-row">
          <span>${escapeHtml(label)}</span>
          ${renderPips(item.taste_scores?.[k] || 3)}
        </div>
      `
      )
      .join("");

    const remSec = state.timer.totalSec - state.timer.elapsedSec;
    const pct = state.timer.totalSec > 0 ? Math.min(100, (state.timer.elapsedSec / state.timer.totalSec) * 100) : 0;

    const colorShiftHtml = item.color_change?.enabled
      ? `
        <section class="card-section">
          <h2 class="sec-kicker">DOĞAL pH RENK DÖNÜŞÜMÜ</h2>
          <div class="ruby-row">
            <div style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(item.color_change.note)}</div>
            <button type="button" data-action="toggle-ruby" style="display:inline-flex;align-items:center;gap:0.65rem;flex-shrink:0;cursor:pointer;">
              <span class="ruby-orb${state.rubyShifted ? " is-ruby" : ""}"></span>
              <span class="mono" style="font-size:0.72rem;color:var(--cta);text-decoration:underline;text-underline-offset:3px;">${state.rubyShifted ? "Yakut Pembesi" : "Yuzu Ekle"}</span>
            </button>
          </div>
        </section>
      `
      : "";

    const localNoticeHtml = item.is_local_only
      ? `<div class="notice-line">${escapeHtml(item.local_only_notice)}</div>`
      : "";

    const matchedPresetHtml =
      item.is_custom && item.matched_preset
        ? `<div class="notice-line">Bu kökenler hazır menüdeki <strong>${escapeHtml(item.matched_preset.display_code)} · ${escapeHtml(item.matched_preset.signature_name)}</strong> ile aynıdır. Otomatta <strong>${escapeHtml(item.matched_preset.code)}</strong> veya özel kodunu tuşlayabilirsin.</div>`
        : "";

    const customSpectrumHtml = item.is_custom
      ? `
        <div class="custom-spectrum-band" aria-label="Özel Harman Dem Rengi Spektrumu">
          <div class="spectrum-bar">
            ${item.ingredients
              .map(
                (ing) =>
                  `<span class="spectrum-seg" style="width:${ing.ratio_pct}%;background-color:${TEA_LIQUOR_COLOR[ing.tea_id] || "var(--cta)"};" title="${escapeHtml(TEAS_BY_ID[ing.tea_id]?.name || ing.tea_id)} (%${ing.ratio_pct})"></span>`
              )
              .join("")}
          </div>
          <div class="spectrum-caption">
            <span>AGORALI ÖZEL HARMAN FİŞİ</span>
            <span>${item.ingredients.map((ing) => `%${ing.ratio_pct} ${TEAS_BY_ID[ing.tea_id]?.country_code || ""}`).join(" · ")}</span>
          </div>
        </div>
      `
      : "";

    return `
      <div class="mobile-page">
        <section class="hero-stage hero-stage--card">
          <img class="hero-layer is-visible" src="${heroUrl}" alt="${escapeHtml(item.signature_name)}" fetchpriority="high" decoding="async">
          <div class="hero-fade"></div>
          <div class="card-floating-back">
            <button type="button" class="back-whisper" data-action="close-card">← Vitrin</button>
          </div>
        </section>

        <article class="editorial-col" aria-label="Dem Kartı">
          <header class="card-head">
            <div>
              <div class="card-story-kicker">${escapeHtml((item.story_title || "AGORA DEM KARTI").toLocaleUpperCase("tr-TR"))}</div>
              <h1 class="card-title">${escapeHtml(item.signature_name)}</h1>
              <p class="card-subtitle">${escapeHtml(item.mood)}</p>
            </div>
            <div class="card-code-stamp">
              <span class="card-code-label">${item.code ? "OTOMAT KODU" : "YEREL"}</span>
              <span class="card-code-num">${escapeHtml(item.code || "ÖZEL")}</span>
            </div>
          </header>

          ${customSpectrumHtml}
          ${localNoticeHtml}
          ${matchedPresetHtml}

          <div class="card-meta-strip">
            <span>${escapeHtml(item.display_code)}</span>
            <span>${item.brew_temp_c} °C · ${formatMinutesTr(item.brew_time_min)}</span>
            <span>${escapeHtml(cafLabel)} (${escapeHtml(cafRange)})</span>
            <span>${escapeHtml(serveText)}</span>
            ${item.filters?.after_16_friendly ? `<span class="meta-green">16.00+ Uygun</span>` : ""}
            ${item.filters?.pregnancy_friendly ? `<span class="meta-green">Hamilelik Dostu</span>` : ""}
            <span>${item.price_try} TL</span>
          </div>

          <section class="card-section">
            <div class="timer-header">
              <h2 class="sec-kicker" style="margin:0;">CANLI DEMLEME SAYACI</h2>
              <div class="timer-readout" id="live-timer-clock">${state.timer.finished ? "HAZIR" : formatClock(remSec)}</div>
            </div>
            <div class="timer-line"><div class="timer-line-fill" id="live-timer-fill" style="width:${pct.toFixed(1)}%"></div></div>
            <div class="timer-step-note" id="live-timer-step">${escapeHtml(getActiveBrewStepNote(item))}</div>
            <p class="timer-story-text">${escapeHtml(item.story_20s || item.short_story)}</p>
            <div class="timer-controls">
              <button type="button" class="btn-cta" id="btn-timer-toggle" data-action="timer-toggle" style="width:auto;padding:0 1.25rem;height:42px;">
                ${state.timer.running ? "Duraklat" : state.timer.finished ? "Yeniden Demle" : "Demlemeyi Başlat"}
              </button>
              <button type="button" class="text-link" data-action="timer-speed" style="color:var(--text-muted);">
                ${state.timer.fastDemo ? "Sunum Hızı: 15×" : "Gerçek Süre: 1×"}
              </button>
              ${
                item.code
                  ? `<a href="#/otomat?kod=${encodeURIComponent(item.code)}" class="text-link">Otomatta Tuşla (${escapeHtml(item.code)})</a>`
                  : ""
              }
            </div>
          </section>

          ${colorShiftHtml}

          <section class="card-section">
            <div class="split-2">
              <div>
                <h2 class="sec-kicker">KÖKEN VE ORAN</h2>
                <ul class="ing-rows">${ingredientsHtml}</ul>
              </div>
              <div>
                <h2 class="sec-kicker">TADIM DENGESİ</h2>
                <div class="taste-rows">${tasteHtml}</div>
              </div>
            </div>
          </section>

          ${renderPassportMapHTML({
            currentCodes: item.country_codes || [],
            discoveredCodes: getDiscoveredCountries(),
            selectedCountry: state.selectedPassportCountry
          })}

          <section class="card-section">
            <h2 class="sec-kicker">DUYUSAL VE BİLİMSEL NOT</h2>
            <div class="science-dl">
              <div><strong>Duyusal His:</strong> ${escapeHtml(item.sensory_feel)}</div>
              <div><strong>Aktif Bileşenler:</strong> ${escapeHtml(item.active_effect)}</div>
              <div><strong>Demleme Mühendisliği:</strong> ${escapeHtml(item.brew_tech_note)}</div>
            </div>
            <div class="caution-note">
              <strong>İçerik ve Uyarı:</strong> ${escapeHtml(item.filters?.caution_note || "Düzenli ilaç kullanımı veya gebelik durumunda hekim görüşü önerilir.")}
            </div>
          </section>
        </article>
      </div>
    `;
  }

  /* ========================================================================
     2) ANA VİTRİN + RUH HALİ KAPILARI ("Ruh Hali" Sekmesi)
     ======================================================================== */
  function renderHomeVitrinTab() {
    const isEvening = appApi.isEveningMode();
    const heroSrc = getDesiredHeroSrc();
    const whisper = getDesiredHeroWhisper();
    state.currentHeroSrc = heroSrc;
    state.activeHeroLayer = "a";

    const selectedBlend = BLENDS_BY_CODE[state.featuredCode] || BLENDS_BY_CODE["07"];

    const vitrinRowsHtml = VITRIN_CODES.map((code) => {
      const b = BLENDS_BY_CODE[code];
      const active = state.featuredCode === code;
      return `
        <button type="button" class="vitrin-row${active ? " is-active" : ""}" data-vitrin-code="${code}" aria-pressed="${active}">
          <span class="vitrin-code">${escapeHtml(b.code)}</span>
          <span class="vitrin-main">
            <span class="vitrin-name">${escapeHtml(b.signature_name)}</span>
            <span class="vitrin-mood">${escapeHtml(b.mood)}</span>
          </span>
          <span class="vitrin-spec">${b.brew_temp_c} °C · ${formatMinutesTr(b.brew_time_min)}</span>
        </button>
      `;
    }).join("");

    const eveningWhisperHtml = isEvening
      ? `
        <div class="evening-whisper">
          <span><span class="evening-whisper-dot" aria-hidden="true"></span>${
            state.nightShowAll
              ? "Akşam Meydanı: Tüm 15 harman açık"
              : "16.00 sonrası: uykunu bölmeyen 9 harman önde"
          }</span>
          <button type="button" class="text-link" data-action="toggle-night-all">
            ${state.nightShowAll ? "16.00+ süzgecine dön" : "Tümünü aç"}
          </button>
        </div>
      `
      : "";

    const gatesHtml = GATES.map((gate) => {
      const active = state.selectedGateId === gate.id;
      const dim = isEvening && !state.nightShowAll && gate.evening_behavior === "dim_group" && !active;
      return `
        <button type="button" class="gate-row${dim ? " is-dimmed" : ""}" data-gate-id="${gate.id}" aria-pressed="${active}">
          <span class="gate-kicker">
            <span>${escapeHtml(gate.label_ton_c.toLocaleUpperCase("tr-TR"))}</span>
            <span>${gate.blend_ids.length}</span>
          </span>
          <span class="gate-label">${escapeHtml(gate.label_ton_a)}</span>
          ${isEvening && gate.evening_behavior === "highlight" ? `<span class="gate-green-note">16.00+ tamamı uygun</span>` : ""}
        </button>
      `;
    }).join("");

    const filterItems = [
      ["all", "Tümü"],
      ["after16", "16.00+ Uygun", true],
      ["sifir", "Kafeinsiz"],
      ["dusuk", "Düşük"],
      ["orta", "Orta"],
      ["yuksek", "Yüksek"],
      ["pregnancy", "Hamilelik Dostu", true]
    ];

    const filtersHtml = filterItems
      .map(
        ([val, label, isGreen]) =>
          `<button type="button" class="filter-link${isGreen ? " filter-link--green" : ""}" data-filter="${val}" aria-pressed="${state.activeFilter === val}">${escapeHtml(label)}</button>`
      )
      .join("");

    const filtered = getFilteredBlends();
    const menuHtml =
      filtered.length === 0
        ? `<div class="empty-whisper">Bu süzgeçle eşleşen hazır harman yok. <button type="button" class="text-link" data-tab-jump="kendi-demin">Kendi Demini Kur</button> ekranında kişisel reçeteni oluşturabilirsin.</div>`
        : `<div class="menu-list">${filtered
            .map((b) => {
              const thumb = VISUAL_BY_CODE[b.code];
              return `
                <button type="button" class="menu-row" data-open-blend="${b.code}">
                  <span class="menu-row-lead">
                    ${thumb ? `<img class="menu-thumb" src="${thumb}" alt="" loading="lazy" decoding="async">` : `<span class="menu-num">${escapeHtml(b.code)}</span>`}
                  </span>
                  <div class="menu-info">
                    <div class="menu-name-line">
                      ${thumb ? `<span class="mono" style="font-size:0.74rem;color:var(--cta);font-weight:600;">${escapeHtml(b.code)}</span>` : ""}
                      <span class="menu-name">${escapeHtml(b.signature_name)}</span>
                    </div>
                    <div class="menu-mood">${escapeHtml(b.mood)} · ${escapeHtml(b.display_code)}</div>
                  </div>
                  <div class="menu-right">
                    <span class="menu-spec">${b.brew_temp_c} °C · ${formatMinutesTr(b.brew_time_min)}</span>
                    ${b.filters.after_16_friendly ? `<span class="menu-green-dot">16.00+</span>` : ""}
                  </div>
                </button>
              `;
            })
            .join("")}</div>`;

    return `
      <div class="mobile-page">
        <section class="hero-stage" aria-label="AGORA Demlik Atmosfer">
          <img id="hero-layer-a" class="hero-layer is-visible" src="${heroSrc}" alt="AGORA Demlik" fetchpriority="high" decoding="async">
          <img id="hero-layer-b" class="hero-layer" src="" alt="" decoding="async">
          <div class="hero-fade"></div>
          <div class="hero-meta-whisper">
            <span id="hero-whisper-left">${escapeHtml(whisper.left)}</span>
            <span id="hero-whisper-right">${escapeHtml(whisper.right)}</span>
          </div>
        </section>

        <div class="editorial-col">
          <section class="hero-intro">
            <h1 class="hero-headline">Demi sana göre.</h1>
          </section>

          <section class="vitrin-list" aria-label="Öne Çıkan 3 Vitrin Harmanı">
            ${vitrinRowsHtml}
          </section>

          <div class="primary-action-wrap">
            <button type="button" class="btn-cta" id="btn-start-featured" data-action="start-featured">
              <span>Başla</span>
              <span class="btn-cta-sub" id="btn-start-sub">${escapeHtml(selectedBlend.code)} · ${escapeHtml(selectedBlend.signature_name)}</span>
            </button>
          </div>

          ${eveningWhisperHtml}

          <section class="discover-block" aria-label="Ruh Hali Kapıları ve Tüm Harmanlar">
            <div class="block-head">
              <h2 class="block-title">Ruh haline göre keşfet</h2>
              ${
                state.selectedGateId
                  ? `<button type="button" class="text-link" data-action="clear-gate">Tüm 15 harman</button>`
                  : `<span class="block-meta">4 kapı · 15 harman</span>`
              }
            </div>

            <div class="gates-index">${gatesHtml}</div>
            <div class="filter-bar" aria-label="Harman Süzgeci">${filtersHtml}</div>
            ${menuHtml}

            ${renderPassportMapHTML({
              currentCodes: [],
              discoveredCodes: getDiscoveredCountries(),
              selectedCountry: state.selectedPassportCountry
            })}

            <footer class="site-footnote">
              AGORA Demlik Cafe · Demlik Nokta · Demlik Market · Çay ve bitki infüzyonları tıbbi tedavi aracı olarak sunulmaz.
            </footer>
          </section>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     3) KENDİ DEMİNİ KUR (Hero'suz, Ferah, Çerçevesiz)
     ======================================================================== */
  function renderBuilderTab() {
    const selectedSet = new Set(state.builder.teaIds);
    const compatSet = new Set();
    state.builder.teaIds.forEach((id) => {
      const t = TEAS_BY_ID[id];
      (t?.compatible_with || []).forEach((cid) => {
        if (!selectedSet.has(cid)) compatSet.add(cid);
      });
    });

    let pool = [...TEAS];
    if (state.builder.categoryFilter !== "all") {
      pool = pool.filter((t) => t.category === state.builder.categoryFilter);
    }

    pool.sort((a, b) => {
      const aSel = selectedSet.has(a.id) ? 1 : 0;
      const bSel = selectedSet.has(b.id) ? 1 : 0;
      if (aSel !== bSel) return bSel - aSel;
      const aRec = compatSet.has(a.id) ? 1 : 0;
      const bRec = compatSet.has(b.id) ? 1 : 0;
      if (aRec !== bRec) return bRec - aRec;
      return Number(a.id.split("-")[1]) - Number(b.id.split("-")[1]);
    });

    const preview = buildCustomRecipe(
      state.builder.teaIds,
      state.builder.customRatios,
      state.builder.customTitle
    );

    const summaryHtml = preview
      ? `
        <div class="builder-summary">
          <div class="builder-summary-top">
            <div>
              <div class="mono" style="font-size:0.65rem;color:var(--text-muted);">${preview.code ? "OTOMAT KODU" : "YEREL ÖZEL REÇETE"}</div>
              <div class="builder-code-big">${escapeHtml(preview.display_code)}</div>
              <div class="mono" style="font-size:0.71rem;color:var(--text-muted);">${preview.brew_temp_c} °C · ${formatMinutesTr(preview.brew_time_min)} · ${escapeHtml(CONFIG.labels_tr.caffeine_level[preview.caffeine_level])}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.35rem;">
              <button type="button" class="btn-cta" data-action="finalize-custom" style="width:auto;height:38px;padding:0 1rem;font-size:0.8rem;">Dem Kartını Aç</button>
              <button type="button" class="text-link" data-action="clear-builder" style="color:var(--text-muted);">Temizle</button>
            </div>
          </div>
          ${preview.is_local_only ? `<div style="margin-top:0.55rem;font-size:0.78rem;color:var(--cta);">${escapeHtml(preview.local_only_notice)}</div>` : ""}
        </div>
      `
      : `
        <div class="builder-summary">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.82rem;color:var(--text-muted);">2 veya 3 tekli köken seç (${state.builder.teaIds.length}/3)</span>
            ${state.builder.teaIds.length > 0 ? `<button type="button" class="text-link" data-action="clear-builder" style="color:var(--text-muted);">Temizle</button>` : ""}
          </div>
        </div>
      `;

    const controlsHtml = preview
      ? `
        <div class="builder-controls-panel">
          <div class="sec-kicker">ORAN VE İSİM</div>
          ${preview.ingredients
            .map((ing) => {
              const t = TEAS_BY_ID[ing.tea_id];
              return `
                <div class="ratio-line">
                  <span>${escapeHtml(t.name)} <span class="mono" style="font-size:0.7rem;color:var(--text-muted);">${escapeHtml(t.country_code)}</span></span>
                  <span style="display:inline-flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="ratio-step-btn" data-ratio-delta="${ing.tea_id}:-5" aria-label="Azalt">-5</button>
                    <span class="mono" style="min-width:2.6rem;text-align:center;font-weight:600;">%${ing.ratio_pct}</span>
                    <button type="button" class="ratio-step-btn" data-ratio-delta="${ing.tea_id}:5" aria-label="Artır">+5</button>
                  </span>
                </div>
              `;
            })
            .join("")}
          <div style="margin-top:0.75rem;">
            <input id="custom-blend-title" type="text" class="line-input" maxlength="36" placeholder="Harmanına bir isim ver (isteğe bağlı)" value="${escapeHtml(state.builder.customTitle)}">
          </div>
          ${
            preview.code
              ? `<div style="margin-top:0.75rem;"><button type="button" class="text-link" data-action="send-custom-otomat">Otomat ekranında ${escapeHtml(preview.code)} kodunu test et</button></div>`
              : ""
          }
        </div>
      `
      : "";

    const rowsHtml = pool
      .map((t) => {
        const isSel = selectedSet.has(t.id);
        const isRec = !isSel && compatSet.has(t.id);
        return `
          <button type="button" class="builder-row" data-pick-tea="${t.id}" aria-pressed="${isSel}">
            <div>
              <span class="builder-row-name">${escapeHtml(t.name)}</span>
              <span class="builder-row-meta">${escapeHtml(t.country_code)} · ${t.brew_temp_c} °C · ${escapeHtml(CONFIG.labels_tr.caffeine_level[t.caffeine_level])}</span>
            </div>
            ${
              isSel
                ? `<span class="builder-tag-picked">Seçili</span>`
                : isRec
                  ? `<span class="builder-tag-compat">● Uyumlu</span>`
                  : `<span class="mono" style="font-size:0.7rem;color:var(--text-muted);">+</span>`
            }
          </button>
        `;
      })
      .join("");

    return `
      <div class="mobile-page">
        <div class="editorial-col">
          <header class="subview-head">
            <h1 class="subview-title">Kendi Demini Kur</h1>
            <p class="subview-desc">30 tekli kökenden 2 veya 3 yaprak seç; ideal demleme sıcaklığı ve 101-994 otomat kodun anında hesaplansın.</p>
          </header>

          ${summaryHtml}
          ${controlsHtml}

          <div class="filter-bar">
            <button type="button" class="filter-link" data-bcat="all" aria-pressed="${state.builder.categoryFilter === "all"}">Tümü (30)</button>
            <button type="button" class="filter-link" data-bcat="gercek_cay" aria-pressed="${state.builder.categoryFilter === "gercek_cay"}">Gerçek Çay (9)</button>
            <button type="button" class="filter-link" data-bcat="kafeinli_botanik" aria-pressed="${state.builder.categoryFilter === "kafeinli_botanik"}">Botanik (4)</button>
            <button type="button" class="filter-link" data-bcat="tisane" aria-pressed="${state.builder.categoryFilter === "tisane"}">Tisane (17)</button>
          </div>

          <div class="builder-list">${rowsHtml}</div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     4) ÇAY KÜTÜPHANESİ (30 Tekli Köken — Çerçevesiz Editoryal Arşiv)
     ======================================================================== */
  function renderLibraryTab() {
    let list = [...TEAS];
    if (state.library.category !== "all") {
      list = list.filter((t) => t.category === state.library.category);
    }
    if (state.library.onlyAfter16) {
      list = list.filter((t) => t.after_16_friendly);
    }

    const itemsHtml = list
      .map((t) => {
        const inBuilder = state.builder.teaIds.includes(t.id);
        const expanded = state.expandedTeaId === t.id;
        const swatch = TEA_LIQUOR_COLOR[t.id] || "#C28B3E";
        return `
          <div class="lib-row">
            <div class="lib-row-top">
              <span class="lib-lead">
                <span class="liquor-dot" style="background-color:${swatch};" title="Doğal dem rengi"></span>
                <span class="lib-country">${escapeHtml(t.country_code)}</span>
              </span>
              <button type="button" data-toggle-tea="${t.id}" style="text-align:left;cursor:pointer;">
                <div class="lib-name">${escapeHtml(t.name)}</div>
                <div class="lib-notes">${t.brew_temp_c} °C · ${formatMinutesTr(t.brew_time_min)} · ${escapeHtml(t.taste_notes.slice(0, 3).join(", "))}</div>
              </button>
              <button type="button" class="text-link" data-lib-add="${t.id}" style="color:${inBuilder ? "var(--green)" : "var(--cta)"};text-decoration:none;">
                ${inBuilder ? "Tezgâhta" : "+ Ekle"}
              </button>
            </div>
            ${
              expanded
                ? `
                  <div class="lib-story">
                    <div>${escapeHtml(t.short_story)}</div>
                    <div style="margin-top:0.35rem;"><strong>Aktif bileşen:</strong> ${escapeHtml(t.active_effect)}</div>
                  </div>
                `
                : ""
            }
          </div>
        `;
      })
      .join("");

    return `
      <div class="mobile-page">
        <div class="editorial-col">
          <header class="subview-head">
            <h1 class="subview-title">Çay Kütüphanesi</h1>
            <p class="subview-desc">4 kıta, 18 ülke, ${list.length} tekli köken. Hikâyesini okumak için çaya dokun ya da kendi harmanına ekle.</p>
          </header>

          <div class="filter-bar">
            <button type="button" class="filter-link" data-lcat="all" aria-pressed="${state.library.category === "all"}">Tümü (30)</button>
            <button type="button" class="filter-link" data-lcat="gercek_cay" aria-pressed="${state.library.category === "gercek_cay"}">Gerçek Çay</button>
            <button type="button" class="filter-link" data-lcat="kafeinli_botanik" aria-pressed="${state.library.category === "kafeinli_botanik"}">Botanik</button>
            <button type="button" class="filter-link" data-lcat="tisane" aria-pressed="${state.library.category === "tisane"}">Bitki &amp; Meyve</button>
            <button type="button" class="filter-link filter-link--green" data-action="toggle-lib-16" aria-pressed="${state.library.onlyAfter16}">16.00+ Uygun</button>
          </div>

          <div>${itemsHtml}</div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     5) KOD GİRİŞİ (Heykelsi Sade Numara Girişi)
     ======================================================================== */
  function renderCodeLookupTab() {
    return `
      <div class="mobile-page">
        <div class="editorial-col">
          <header class="subview-head">
            <h1 class="subview-title">Dem Kodunu Gir</h1>
            <p class="subview-desc">Hazır menüden <strong>01-15</strong> veya kişisel Agoralı reçetenden <strong>101-994</strong> kodunu yaz.</p>
          </header>

          <form id="form-code-lookup" class="code-entry-box">
            <input id="input-code-lookup" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" class="code-entry-input" placeholder="07" value="${escapeHtml(state.lookupInput)}" aria-label="Dem Kodu">
            ${state.lookupError ? `<div style="margin-top:0.65rem;font-size:0.82rem;color:var(--cta);">${escapeHtml(state.lookupError)}</div>` : ""}
            <div style="margin-top:1.1rem;max-width:240px;">
              <button type="submit" class="btn-cta">Dem Kartını Aç</button>
            </div>
          </form>

          <section style="padding-top:1.25rem;">
            <div class="sec-kicker">HIZLI VİTRİN KODLARI</div>
            <div class="menu-list">
              ${["07", "13", "10", "08"]
                .map((c) => {
                  const b = BLENDS_BY_CODE[c];
                  return `
                    <button type="button" class="menu-row" data-open-blend="${c}">
                      <span class="menu-row-lead">
                        <img class="menu-thumb" src="${VISUAL_BY_CODE[c]}" alt="" loading="lazy" decoding="async">
                      </span>
                      <div class="menu-info">
                        <div class="menu-name-line">
                          <span class="mono" style="font-size:0.75rem;color:var(--cta);font-weight:600;">${c}</span>
                          <span class="menu-name">${escapeHtml(b.signature_name)}</span>
                        </div>
                        <div class="menu-mood">${escapeHtml(b.mood)}</div>
                      </div>
                      <span class="menu-spec">${b.brew_temp_c} °C · ${formatMinutesTr(b.brew_time_min)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function render() {
    const showingHeroBleed = Boolean(state.activeItem) || state.tab === "kapilar";
    appApi.setChromeState({
      heroBleed: showingHeroBleed,
      activeTab: state.tab,
      showBottomNav: true
    });

    if (state.activeItem) {
      rootEl.innerHTML = renderDemCardView(state.activeItem);
      bindEvents();
      return;
    }

    if (state.tab === "kapilar") rootEl.innerHTML = renderHomeVitrinTab();
    else if (state.tab === "kendi-demin") rootEl.innerHTML = renderBuilderTab();
    else if (state.tab === "kutuphane") rootEl.innerHTML = renderLibraryTab();
    else rootEl.innerHTML = renderCodeLookupTab();

    bindEvents();
    preloadVitrinVisuals();
  }

  function adjustBuilderRatio(teaId, delta) {
    const current = buildCustomRecipe(state.builder.teaIds, state.builder.customRatios, state.builder.customTitle);
    if (!current || current.ingredients.length < 2) return;
    const list = current.ingredients.map((ing) => ({ ...ing }));
    const targetIdx = list.findIndex((x) => x.tea_id === teaId);
    if (targetIdx === -1) return;
    const otherIdx = (targetIdx + 1) % list.length;

    const newTarget = list[targetIdx].ratio_pct + delta;
    const newOther = list[otherIdx].ratio_pct - delta;
    if (newTarget < 5 || newTarget > 90 || newOther < 5 || newOther > 90) return;

    list[targetIdx].ratio_pct = newTarget;
    list[otherIdx].ratio_pct = newOther;

    const map = Object.fromEntries(list.map((x) => [x.tea_id, x.ratio_pct]));
    state.builder.customRatios = state.builder.teaIds.map((id) => map[id]);
    render();
  }

  function bindEvents() {
    rootEl.querySelectorAll("[data-vitrin-code]").forEach((row) => {
      row.addEventListener("click", () => {
        selectVitrinBlend(row.getAttribute("data-vitrin-code"));
      });
    });

    rootEl.querySelectorAll("[data-tab-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.getAttribute("data-tab-jump");
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    rootEl.querySelectorAll("[data-gate-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gid = btn.getAttribute("data-gate-id");
        state.selectedGateId = state.selectedGateId === gid ? null : gid;
        render();
      });
    });

    rootEl.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.getAttribute("data-filter");
        render();
      });
    });

    rootEl.querySelectorAll("[data-open-blend]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-open-blend");
        const res = resolveCode(code);
        if (res.ok) openItemCard(res.item, true);
      });
    });

    rootEl.querySelectorAll("[data-country-pick]").forEach((el) => {
      el.addEventListener("click", () => {
        const code = el.getAttribute("data-country-pick");
        state.selectedPassportCountry = state.selectedPassportCountry === code ? null : code;
        render();
      });
    });

    rootEl.querySelectorAll("[data-pick-tea]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-pick-tea");
        const idx = state.builder.teaIds.indexOf(tid);
        if (idx >= 0) {
          state.builder.teaIds.splice(idx, 1);
        } else if (state.builder.teaIds.length < 3) {
          state.builder.teaIds.push(tid);
        } else {
          state.builder.teaIds[2] = tid;
        }
        state.builder.customRatios = null;
        render();
      });
    });

    rootEl.querySelectorAll("[data-bcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.builder.categoryFilter = btn.getAttribute("data-bcat");
        render();
      });
    });

    rootEl.querySelectorAll("[data-lcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.library.category = btn.getAttribute("data-lcat");
        render();
      });
    });

    rootEl.querySelectorAll("[data-toggle-tea]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-toggle-tea");
        state.expandedTeaId = state.expandedTeaId === tid ? null : tid;
        render();
      });
    });

    rootEl.querySelectorAll("[data-lib-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-lib-add");
        if (!state.builder.teaIds.includes(tid)) {
          if (state.builder.teaIds.length < 3) state.builder.teaIds.push(tid);
          else state.builder.teaIds[2] = tid;
          state.builder.customRatios = null;
        }
        state.tab = "kendi-demin";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    rootEl.querySelectorAll("[data-ratio-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [tid, dStr] = btn.getAttribute("data-ratio-delta").split(":");
        adjustBuilderRatio(tid, Number(dStr));
      });
    });

    const titleInput = rootEl.querySelector("#custom-blend-title");
    if (titleInput) {
      titleInput.addEventListener("input", (e) => {
        state.builder.customTitle = e.target.value;
      });
    }

    const lookupForm = rootEl.querySelector("#form-code-lookup");
    if (lookupForm) {
      const inp = rootEl.querySelector("#input-code-lookup");
      if (inp) {
        inp.addEventListener("input", (e) => {
          state.lookupInput = e.target.value.replace(/\D/g, "").slice(0, 3);
          e.target.value = state.lookupInput;
        });
      }
      lookupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const res = resolveCode(state.lookupInput);
        if (res.ok) {
          state.lookupError = "";
          openItemCard(res.item, true);
        } else {
          state.lookupError = res.message;
          render();
        }
      });
    }

    rootEl.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.getAttribute("data-action");
        if (act === "start-featured") {
          const b = BLENDS_BY_CODE[state.featuredCode] || BLENDS_BY_CODE["07"];
          if (b) openItemCard(enrichPresetBlend(b), true);
        } else if (act === "clear-gate") {
          state.selectedGateId = null;
          render();
        } else if (act === "toggle-night-all") {
          state.nightShowAll = !state.nightShowAll;
          render();
        } else if (act === "toggle-lib-16") {
          state.library.onlyAfter16 = !state.library.onlyAfter16;
          render();
        } else if (act === "close-card") {
          stopTimerInterval();
          state.activeItem = null;
          appApi.clearItemUrlToHome();
          render();
        } else if (act === "timer-toggle") {
          startOrPauseTimer();
        } else if (act === "timer-speed") {
          state.timer.fastDemo = !state.timer.fastDemo;
          render();
        } else if (act === "toggle-ruby") {
          state.rubyShifted = !state.rubyShifted;
          render();
        } else if (act === "reset-passport") {
          resetDiscoveredCountries();
          state.selectedPassportCountry = null;
          render();
        } else if (act === "clear-builder") {
          state.builder.teaIds = [];
          state.builder.customRatios = null;
          state.builder.customTitle = "";
          render();
        } else if (act === "finalize-custom") {
          const rec = buildCustomRecipe(state.builder.teaIds, state.builder.customRatios, state.builder.customTitle);
          if (rec) {
            if (rec.code) {
              saveCustomBlendMeta(
                rec.code,
                rec.ingredients.map((i) => i.tea_id),
                rec.ingredients.map((i) => i.ratio_pct),
                state.builder.customTitle
              );
            }
            openItemCard(rec, Boolean(rec.code));
          }
        } else if (act === "send-custom-otomat") {
          const rec = buildCustomRecipe(state.builder.teaIds, state.builder.customRatios, state.builder.customTitle);
          if (rec && rec.code) {
            saveCustomBlendMeta(
              rec.code,
              rec.ingredients.map((i) => i.tea_id),
              rec.ingredients.map((i) => i.ratio_pct),
              state.builder.customTitle
            );
            window.location.hash = `#/otomat?kod=${rec.code}`;
          }
        }
      });
    });
  }

  return {
    mount(initialCode = null) {
      stopTimerInterval();
      if (initialCode) {
        const res = resolveCode(initialCode);
        if (res.ok) {
          state.activeItem = res.item;
          state.rubyShifted = false;
          resetTimerForItem(res.item);
          markCountriesDiscovered(res.item.country_codes || []);
          render();
          return;
        }
      }
      state.activeItem = null;
      render();
    },
    switchTab(tabName) {
      stopTimerInterval();
      state.activeItem = null;
      state.tab = tabName || "kapilar";
      appApi.clearItemUrlToHome();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    resetToHomeVitrin() {
      stopTimerInterval();
      state.activeItem = null;
      state.tab = "kapilar";
      state.heroUsesBlendVisual = false;
      state.featuredCode = "07";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    onThemeChanged() {
      // Eğer ana vitrindeysek ve tema hero'su gösteriliyorsa cross-fade ile gündüz/akşam fotoğrafını değiştir
      if (!state.activeItem && state.tab === "kapilar") {
        render();
      } else {
        render();
      }
    },
    unmount() {
      stopTimerInterval();
    }
  };
}
