/**
 * AGORA Demlik - "/" Mobil QR Deneyimi
 * 30-60 saniyelik kişiselleştirilmiş çay/harman keşfi, Kendi Demini Kur (101-999),
 * Canlı Demleme Sayacı (Peak-End) ve 18 Ülke Dünya Haritam (Sahiplik + Zeigarnik).
 */

import {
  CONFIG,
  TEAS,
  BLENDS,
  GATES,
  TEAS_BY_ID,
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

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function createMobileController(rootEl, appApi) {
  const state = {
    tab: "kapilar", // "kapilar" | "kendi-demin" | "kutuphane" | "kod-gir"
    selectedGateId: null,
    caffeineFilter: "all", // "all" | "sifir" | "dusuk" | "orta" | "yuksek"
    onlyAfter16: false,
    onlyPregnancy: false,
    nightShowAll: false,
    activeItem: null, // Açık olan Dem Kartı (hazır veya özel harman)
    selectedPassportCountry: null,
    rubyShifted: false,
    // Canlı Demleme Sayacı
    timer: {
      running: false,
      fastDemo: true, // 15x sunum hızı seçeneği
      elapsedSec: 0,
      totalSec: 180,
      finished: false,
      intervalId: null
    },
    // Kendi Demini Kur durumu
    builder: {
      teaIds: ["tea-09", "tea-29"], // Başlangıçta hızlı fikir veren 2 köken seçili veya temizlenebilir
      customRatios: null,
      customTitle: "",
      categoryFilter: "all"
    },
    // Çay Kütüphanesi durumu
    library: {
      category: "all",
      onlyAfter16: false
    },
    // Kodla Aç durumu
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
          try { navigator.vibrate([90, 60, 90]); } catch { /* ignore */ }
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
        return `Adım ${steps[i].step}/${steps.length} (${typeLabel} · ${steps[i].temp_c} °C): ${steps[i].note}`;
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
    clockEl.textContent = state.timer.finished ? "DEMİN HAZIR" : formatClock(rem);
    if (fillEl) fillEl.style.width = `${pct.toFixed(1)}%`;
    if (stepEl) {
      stepEl.textContent = state.timer.finished
        ? "Demleme tamamlandı. Yaprakları süzüp ilk yudumu alabilirsin."
        : getActiveBrewStepNote(state.activeItem);
    }
    if (btnStartEl) {
      btnStartEl.textContent = state.timer.running
        ? "Sayacı Duraklat"
        : state.timer.finished
          ? "Yeniden Demle"
          : "Canlı Demleme Sayacını Başlat";
    }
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

    if (state.caffeineFilter !== "all") {
      list = list.filter((b) => b.caffeine_level === state.caffeineFilter);
    }
    if (state.onlyAfter16) {
      list = list.filter((b) => b.filters.after_16_friendly);
    }
    if (state.onlyPregnancy) {
      list = list.filter((b) => b.filters.pregnancy_friendly);
    }

    // Saat 16.00 Modunda (Gece mesaisi override kapalıysa) 16.00 sonrası uygun harmanları en üste al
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

  function renderScalePips(score) {
    let html = '<span class="scale-pips" aria-label="' + score + '/5">';
    for (let i = 1; i <= 5; i++) {
      html += `<span class="scale-pip${i <= score ? " filled" : ""}"></span>`;
    }
    html += "</span>";
    return html;
  }

  function renderDemCardView(item) {
    const cafLabel = CONFIG.labels_tr.caffeine_level[item.caffeine_level] || item.caffeine_level;
    const cafRange = item.caffeine_mg_max === 0
      ? "0 mg kafein"
      : `${item.caffeine_mg_min}-${item.caffeine_mg_max} mg kafein`;
    const serveText = (item.serve_modes || ["sicak"])
      .map((m) => CONFIG.labels_tr.serve_modes[m] || m)
      .join(" / ");

    const ingredientsHtml = item.ingredients
      .map((ing) => {
        const tea = TEAS_BY_ID[ing.tea_id];
        const country = tea ? COUNTRIES_BY_CODE[tea.country_code]?.name_tr || tea.country_code : "";
        return `
          <li class="ingredient-item">
            <span><strong>${escapeHtml(tea ? tea.name : ing.tea_id)}</strong> <span class="mono" style="font-size:0.72rem;color:var(--text-muted);">(${escapeHtml(country)})</span></span>
            <span class="ingredient-pct">%${ing.ratio_pct}</span>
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
        ([key, label]) => `
        <div class="taste-scale-row">
          <span>${escapeHtml(label)}</span>
          ${renderScalePips(item.taste_scores?.[key] || 3)}
        </div>
      `
      )
      .join("");

    const remSec = state.timer.totalSec - state.timer.elapsedSec;
    const pct = state.timer.totalSec > 0 ? Math.min(100, (state.timer.elapsedSec / state.timer.totalSec) * 100) : 0;

    const colorShiftHtml = item.color_change?.enabled
      ? `
        <div class="color-shift-panel">
          <div>
            <div class="mono" style="font-size:0.7rem;font-weight:600;color:var(--cta);">pH DOĞAL RENK DÖNÜŞÜMÜ</div>
            <div style="font-size:0.8rem;margin-top:0.15rem;">${escapeHtml(item.color_change.note)}</div>
          </div>
          <button type="button" class="btn-secondary" data-action="toggle-ruby" style="display:inline-flex;align-items:center;gap:0.5rem;flex-shrink:0;">
            <span class="color-swatch-cup${state.rubyShifted ? " is-ruby" : ""}"></span>
            <span class="mono" style="font-size:0.72rem;">${state.rubyShifted ? "Yakut Pembesi" : "Yuzu Asidi Ekle"}</span>
          </button>
        </div>
      `
      : "";

    const localOnlyBanner = item.is_local_only
      ? `<div class="local-only-banner"><strong>Not:</strong> ${escapeHtml(item.local_only_notice)}</div>`
      : "";

    const matchedPresetBanner = item.is_custom && item.matched_preset
      ? `<div class="local-only-banner">Bu köken eşleşmesi menüdeki <strong>${escapeHtml(item.matched_preset.display_code)} · ${escapeHtml(item.matched_preset.signature_name)}</strong> harmanıyla aynı yaprakları taşır. Otomatta hızlıca <strong>${escapeHtml(item.matched_preset.code)}</strong> veya özel kodunu tuşlayabilirsin.</div>`
      : "";

    const discovered = getDiscoveredCountries();

    return `
      <section class="dem-ticket" aria-label="Kişisel Dem Kartı">
        <div class="ticket-back-bar">
          <button type="button" class="link-btn" data-action="close-card">← Listeye ve Kapılara Dön</button>
          ${
            item.code
              ? `<a href="#/otomat?kod=${encodeURIComponent(item.code)}" class="link-btn" style="color:var(--cta);">Otomat Ekranında Tuşla (${escapeHtml(item.code)})</a>`
              : `<span class="mono" style="font-size:0.72rem;color:var(--text-muted);">Ev / Kafe Demleme Fişi</span>`
          }
        </div>

        <div class="ticket-header">
          <div>
            <div class="ticket-story-title">${escapeHtml((item.story_title || "AGORA DEM KARTI").toLocaleUpperCase("tr-TR"))}</div>
            <h1 class="ticket-name">${escapeHtml(item.signature_name)}</h1>
            <p class="ticket-mood">${escapeHtml(item.mood)}: ${escapeHtml(item.card_summary)}</p>
          </div>
          <div class="machine-key-box" aria-label="Otomat Tuş Kodu">
            <span class="machine-key-caption">${item.code ? "OTOMAT KODU" : "YEREL REÇETE"}</span>
            <span class="machine-key-digits">${escapeHtml(item.code || "---")}</span>
          </div>
        </div>

        ${localOnlyBanner}
        ${matchedPresetBanner}

        <div class="ticket-chips-row">
          <span class="code-chip">${escapeHtml(item.display_code)}</span>
          <span class="code-chip">${item.brew_temp_c} °C · ${formatMinutesTr(item.brew_time_min)}</span>
          <span class="tag-inline">${escapeHtml(cafLabel)} (${escapeHtml(cafRange)})</span>
          <span class="tag-inline">${escapeHtml(serveText)}</span>
          ${item.filters?.after_16_friendly ? `<span class="tag-inline tag-green">16.00 Sonrası Uygun</span>` : ""}
          ${item.filters?.pregnancy_friendly ? `<span class="tag-inline tag-green">Hamilelik Dostu</span>` : ""}
          <span class="tag-inline">${item.price_try} TL</span>
        </div>

        <div class="ticket-grid-2">
          <div>
            <h2 class="sub-label">KÖKEN BİLEŞENLER VE ORAN</h2>
            <ul class="ingredient-list">${ingredientsHtml}</ul>
          </div>
          <div>
            <h2 class="sub-label">TADIM DENGESİ (1-5)</h2>
            <div class="taste-scale-list">${tasteHtml}</div>
          </div>
        </div>

        ${colorShiftHtml}

        <div class="brew-timer-box">
          <div class="timer-top">
            <div>
              <div class="sub-label" style="margin-bottom:0.1rem;">CANLI DEMLEME SAYACI</div>
              <div class="mono" style="font-size:0.72rem;color:var(--text-muted);" id="live-timer-step">${escapeHtml(getActiveBrewStepNote(item))}</div>
            </div>
            <div class="timer-clock" id="live-timer-clock">${state.timer.finished ? "DEMİN HAZIR" : formatClock(remSec)}</div>
          </div>
          <div class="timer-track"><div class="timer-fill" id="live-timer-fill" style="width:${pct.toFixed(1)}%"></div></div>
          <p class="timer-story">${escapeHtml(item.story_20s || item.short_story)}</p>
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btn-timer-toggle" data-action="timer-toggle">
              ${state.timer.running ? "Sayacı Duraklat" : state.timer.finished ? "Yeniden Demle" : "Canlı Demleme Sayacını Başlat"}
            </button>
            <button type="button" class="btn-secondary" data-action="timer-speed" aria-pressed="${state.timer.fastDemo}">
              ${state.timer.fastDemo ? "Sunum Hızı: 15× Açık" : "Gerçek Süre: 1×"}
            </button>
            ${
              item.code
                ? `<a href="#/otomat?kod=${encodeURIComponent(item.code)}" class="btn-secondary">Demlik Nokta Otomatında Aç</a>`
                : ""
            }
          </div>
        </div>

        ${renderPassportMapHTML({
          currentCodes: item.country_codes || [],
          discoveredCodes: discovered,
          selectedCountry: state.selectedPassportCountry
        })}

        <div class="science-notes">
          <div><strong>Duyusal His:</strong> ${escapeHtml(item.sensory_feel)}</div>
          <div><strong>Aktif Bileşen Profili:</strong> ${escapeHtml(item.active_effect)}</div>
          <div><strong>Demleme Tekniği:</strong> ${escapeHtml(item.brew_tech_note)}</div>
          <div class="caution-box">
            <strong>İçerik ve Uyarı Notu:</strong> ${escapeHtml(item.filters?.caution_note || "Düzenli ilaç kullanımı veya gebelik durumunda hekim görüşü önerilir.")}
          </div>
        </div>
      </section>
    `;
  }

  function renderGatesTab() {
    const isEvening = appApi.isEveningMode();
    const filtered = getFilteredBlends();

    const gatesHtml = GATES.map((gate) => {
      const active = state.selectedGateId === gate.id;
      const dim = isEvening && !state.nightShowAll && gate.evening_behavior === "dim_group" && !active;
      const hi = isEvening && gate.evening_behavior === "highlight";
      let statusLine = "";
      if (isEvening && gate.evening_behavior === "highlight") {
        statusLine = `<span class="gate-status-tag">16.00+ Tamamı Uygun</span>`;
      } else if (isEvening && !state.nightShowAll && gate.evening_behavior === "dim_group") {
        statusLine = `<span class="gate-status-tag" style="color:var(--text-muted);">Yüksek/Orta Kafein</span>`;
      }

      return `
        <button type="button" class="gate-tile${dim ? " is-dimmed" : ""}${hi ? " is-highlighted" : ""}" data-gate-id="${gate.id}" aria-pressed="${active}">
          <div class="gate-top">
            <span class="gate-ton-c">${escapeHtml(gate.label_ton_c.toLocaleUpperCase("tr-TR"))}</span>
            <span class="gate-count">${gate.blend_ids.length} harman</span>
          </div>
          <span class="gate-ton-a">${escapeHtml(gate.label_ton_a)}</span>
          ${statusLine}
        </button>
      `;
    }).join("");

    const cafChips = [
      ["all", "Tümü"],
      ["sifir", "Kafeinsiz (0)"],
      ["dusuk", "Düşük Kafein"],
      ["orta", "Orta"],
      ["yuksek", "Yüksek Odak"]
    ]
      .map(
        ([val, label]) =>
          `<button type="button" class="filter-chip" data-caf="${val}" aria-pressed="${state.caffeineFilter === val}">${escapeHtml(label)}</button>`
      )
      .join("");

    const rowsHtml =
      filtered.length === 0
        ? `<div class="empty-state">Seçtiğin filtrelerle eşleşen hazır bir harman yok. Filtreleri sıfırlayabilir ya da bu tercihlere göre <button type="button" class="link-btn" data-tab-jump="kendi-demin" style="color:var(--cta);">Kendi Demini Kur</button> ekranında yeni bir karışım başlatabilirsin.</div>`
        : `<div class="blend-ledger">${filtered
            .map((b) => {
              const cafLabel = CONFIG.labels_tr.caffeine_level[b.caffeine_level];
              return `
                <button type="button" class="blend-row" data-open-blend="${b.code}">
                  <span class="blend-row-num">${escapeHtml(b.code)}</span>
                  <div class="blend-row-main">
                    <div class="blend-row-mood">${escapeHtml(b.mood)}</div>
                    <div class="blend-row-name">${escapeHtml(b.signature_name)}</div>
                    <p class="blend-row-summary">${escapeHtml(b.card_summary)}</p>
                    <div class="blend-row-tags">
                      <span class="tag-inline">${escapeHtml(cafLabel)}</span>
                      ${b.filters.after_16_friendly ? `<span class="tag-inline tag-green">16.00 Sonrası Uygun</span>` : ""}
                      ${b.filters.pregnancy_friendly ? `<span class="tag-inline tag-green">Hamilelik Dostu</span>` : ""}
                      ${b.color_change?.enabled ? `<span class="tag-inline">Renk Dönüşümlü</span>` : ""}
                    </div>
                  </div>
                  <div class="blend-row-right">
                    <span class="code-chip">${escapeHtml(b.display_code)}</span>
                    <span class="temp-chip">${b.brew_temp_c} °C · ${formatMinutesTr(b.brew_time_min)}</span>
                  </div>
                </button>
              `;
            })
            .join("")}</div>`;

    return `
      <div class="section-heading-row">
        <h2 class="section-heading">Ruh Haline Göre Kapı Seç</h2>
        ${
          state.selectedGateId
            ? `<button type="button" class="link-btn" data-action="clear-gate">Tüm 15 Harmanı Göster</button>`
            : `<span class="section-meta">4 Kapı · 15 Harman</span>`
        }
      </div>
      <div class="gates-grid">${gatesHtml}</div>

      <div class="filter-strip" aria-label="Kafein ve Akıllı Filtreler">
        ${cafChips}
        <button type="button" class="filter-chip green-chip" data-action="toggle-after16" aria-pressed="${state.onlyAfter16}">16.00 Sonrası Uygun</button>
        <button type="button" class="filter-chip green-chip" data-action="toggle-pregnancy" aria-pressed="${state.onlyPregnancy}">Hamilelik Dostu</button>
      </div>

      ${rowsHtml}

      ${renderPassportMapHTML({
        currentCodes: [],
        discoveredCodes: getDiscoveredCountries(),
        selectedCountry: state.selectedPassportCountry
      })}
    `;
  }

  function renderBuilderTab() {
    const selectedSet = new Set(state.builder.teaIds);
    // Seçili çayların compatible_with birleşimi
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

    // Seçili olanlar ve uyumlu eşlikçiler üstte sıralansın
    pool.sort((a, b) => {
      const aSel = selectedSet.has(a.id) ? 1 : 0;
      const bSel = selectedSet.has(b.id) ? 1 : 0;
      if (aSel !== bSel) return bSel - aSel;
      const aRec = compatSet.has(a.id) ? 1 : 0;
      const bRec = compatSet.has(b.id) ? 1 : 0;
      if (aRec !== bRec) return bRec - aRec;
      return Number(a.id.split("-")[1]) - Number(b.id.split("-")[1]);
    });

    const previewRecipe = buildCustomRecipe(
      state.builder.teaIds,
      state.builder.customRatios,
      state.builder.customTitle
    );

    const pickerHtml = pool
      .map((t) => {
        const isSel = selectedSet.has(t.id);
        const isRec = !isSel && compatSet.has(t.id);
        return `
          <button type="button" class="tea-pick-item${isRec ? " is-recommended" : ""}" data-pick-tea="${t.id}" aria-pressed="${isSel}">
            <div>
              <span class="tea-pick-name">${escapeHtml(t.name)}</span>
              <span class="tea-pick-meta">${escapeHtml(t.country_code)} · ${t.brew_temp_c} °C · ${escapeHtml(CONFIG.labels_tr.caffeine_level[t.caffeine_level])}</span>
            </div>
            ${
              isSel
                ? `<span class="code-chip" style="border-color:var(--cta);color:var(--cta);">Seçili</span>`
                : isRec
                  ? `<span class="rec-badge">Uyumlu</span>`
                  : ""
            }
          </button>
        `;
      })
      .join("");

    let previewBoxHtml = `
      <div class="empty-state">
        Henüz yeterli köken seçilmedi. Yukarıdaki listeden <strong>2 veya 3 tekli köken</strong> seçerek kendi Dem Kodunu 30 saniyede oluştur.
      </div>
    `;

    if (previewRecipe) {
      const ratioRows = previewRecipe.ingredients
        .map((ing, idx) => {
          const t = TEAS_BY_ID[ing.tea_id];
          return `
            <div class="ratio-row">
              <span><strong>${escapeHtml(t.name)}</strong> (${escapeHtml(t.country_code)})</span>
              <div style="display:inline-flex;align-items:center;gap:0.35rem;">
                <button type="button" class="filter-chip" data-ratio-delta="${ing.tea_id}:-5" aria-label="Oranı azalt">-5%</button>
                <span class="mono" style="min-width:2.8rem;text-align:center;font-weight:600;">%${ing.ratio_pct}</span>
                <button type="button" class="filter-chip" data-ratio-delta="${ing.tea_id}:5" aria-label="Oranı artır">+5%</button>
              </div>
            </div>
          `;
        })
        .join("");

      previewBoxHtml = `
        <div style="margin-top:0.8rem;padding-top:0.8rem;border-top:1px solid var(--border);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.65rem;">
            <div>
              <div class="sub-label" style="margin-bottom:0.15rem;">HESAPLANAN REÇETE VE DEM KODU</div>
              <div style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;">
                <span class="code-chip" style="border-color:var(--cta);color:var(--cta);">${escapeHtml(previewRecipe.display_code)}</span>
                <span class="code-chip">${previewRecipe.brew_temp_c} °C · ${formatMinutesTr(previewRecipe.brew_time_min)}</span>
                <span class="tag-inline">${escapeHtml(CONFIG.labels_tr.caffeine_level[previewRecipe.caffeine_level])}</span>
              </div>
            </div>
            ${
              previewRecipe.code
                ? `<div class="machine-key-box"><span class="machine-key-caption">OTOMAT KODU</span><span class="machine-key-digits">${escapeHtml(previewRecipe.code)}</span></div>`
                : `<div class="machine-key-box"><span class="machine-key-caption">YEREL REÇETE</span><span class="machine-key-digits" style="font-size:1.1rem;">ÖZEL</span></div>`
            }
          </div>

          ${
            previewRecipe.is_local_only
              ? `<div class="local-only-banner" style="margin-bottom:0.65rem;">${escapeHtml(previewRecipe.local_only_notice)}</div>`
              : ""
          }

          <div class="sub-label">ORAN DENGESİ (%100)</div>
          <div class="ratio-sliders">${ratioRows}</div>

          <div style="margin:0.75rem 0;">
            <label for="custom-blend-title" class="sub-label" style="display:block;">HARMANINA İSİM VER (İSTEĞE BAĞLI)</label>
            <input id="custom-blend-title" type="text" class="text-input" maxlength="36" placeholder="Örn: Deniz'in Final Gecesi" value="${escapeHtml(state.builder.customTitle)}">
          </div>

          <div class="btn-row">
            <button type="button" class="btn-primary" data-action="finalize-custom">Dem Kartını ve Sayacı Aç</button>
            ${
              previewRecipe.code
                ? `<button type="button" class="btn-secondary" data-action="send-custom-otomat">Otomatta Tuşla (${escapeHtml(previewRecipe.code)})</button>`
                : ""
            }
            <button type="button" class="btn-secondary" data-action="clear-builder">Seçimi Temizle</button>
          </div>
        </div>
      `;
    }

    return `
      <section class="builder-panel">
        <div class="section-heading-row">
          <h2 class="section-heading">Kendi Demini Kur</h2>
          <span class="section-meta">${state.builder.teaIds.length}/3 köken seçili</span>
        </div>
        <p style="font-size:0.83rem;color:var(--text-muted);margin:0 0 0.7rem;">
          Kütüphaneden 2 veya 3 köken seç; sıcaklık uyumu otomatik hesaplansın, harmanına adını verip kendi kodunla otomattan al.
        </p>

        <div class="filter-strip" style="margin-bottom:0.5rem;">
          <button type="button" class="filter-chip" data-bcat="all" aria-pressed="${state.builder.categoryFilter === "all"}">Tümü (30)</button>
          <button type="button" class="filter-chip" data-bcat="gercek_cay" aria-pressed="${state.builder.categoryFilter === "gercek_cay"}">Gerçek Çay (9)</button>
          <button type="button" class="filter-chip" data-bcat="kafeinli_botanik" aria-pressed="${state.builder.categoryFilter === "kafeinli_botanik"}">Kafeinli Botanik (4)</button>
          <button type="button" class="filter-chip" data-bcat="tisane" aria-pressed="${state.builder.categoryFilter === "tisane"}">Bitki & Baharat (17)</button>
        </div>

        <div class="tea-picker-grid">${pickerHtml}</div>
        ${previewBoxHtml}
      </section>
    `;
  }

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
        return `
          <div class="blend-row" style="cursor:default;grid-template-columns:2.4rem 1fr auto;">
            <span class="blend-row-num" style="font-size:0.88rem;">${escapeHtml(t.country_code)}</span>
            <div class="blend-row-main">
              <div class="blend-row-mood">${escapeHtml(CONFIG.labels_tr.category[t.category] || t.type)}</div>
              <div class="blend-row-name">${escapeHtml(t.name)}</div>
              <p class="blend-row-summary">${escapeHtml(t.short_story)}</p>
              <div class="blend-row-tags">
                <span class="tag-inline">${t.brew_temp_c} °C · ${formatMinutesTr(t.brew_time_min)}</span>
                <span class="tag-inline">${escapeHtml(CONFIG.labels_tr.caffeine_level[t.caffeine_level])}</span>
                ${t.after_16_friendly ? `<span class="tag-inline tag-green">16.00 Sonrası Uygun</span>` : ""}
              </div>
            </div>
            <div class="blend-row-right">
              <button type="button" class="filter-chip" data-lib-add="${t.id}" aria-pressed="${inBuilder}">
                ${inBuilder ? "Tezgâhta" : "+ Harmana Seç"}
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="section-heading-row">
        <h2 class="section-heading">Çay Kütüphanesi</h2>
        <span class="section-meta">${list.length} tekli köken</span>
      </div>
      <p style="font-size:0.83rem;color:var(--text-muted);margin:0 0 0.75rem;">
        4 kıta, 18 ülke, 30 tekli yaprak ve bitki. Kökenini incele, tek başına demle ya da kendi harmanına ekle.
      </p>
      <div class="filter-strip">
        <button type="button" class="filter-chip" data-lcat="all" aria-pressed="${state.library.category === "all"}">Tümü (30)</button>
        <button type="button" class="filter-chip" data-lcat="gercek_cay" aria-pressed="${state.library.category === "gercek_cay"}">Gerçek Çay</button>
        <button type="button" class="filter-chip" data-lcat="kafeinli_botanik" aria-pressed="${state.library.category === "kafeinli_botanik"}">Kafeinli Botanik</button>
        <button type="button" class="filter-chip" data-lcat="tisane" aria-pressed="${state.library.category === "tisane"}">Bitki, Meyve & Baharat</button>
        <button type="button" class="filter-chip green-chip" data-action="toggle-lib-16" aria-pressed="${state.library.onlyAfter16}">16.00 Sonrası Uygun</button>
      </div>
      <div class="blend-ledger">${itemsHtml}</div>
    `;
  }

  function renderCodeLookupTab() {
    return `
      <section class="code-lookup-panel">
        <h2 class="section-heading" style="margin-bottom:0.35rem;">Karışım Kodunu Gir</h2>
        <p style="font-size:0.83rem;color:var(--text-muted);margin:0 0 0.75rem;">
          Dem Kartı üzerindeki 2 haneli hazır kodu (<strong>01-15</strong>) veya 3 haneli Agoralı özel kodunu (<strong>101-999</strong>) girerek reçeteyi ve canlı sayacı aç.
        </p>
        <form id="form-code-lookup" style="display:flex;gap:0.5rem;align-items:center;">
          <input id="input-code-lookup" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" class="text-input mono" placeholder="Örn: 07 veya 142" value="${escapeHtml(state.lookupInput)}" style="max-width:11rem;font-size:1.05rem;font-weight:600;">
          <button type="submit" class="btn-primary">Dem Kartını Aç</button>
        </form>
        ${
          state.lookupError
            ? `<div class="local-only-banner" style="margin-top:0.65rem;">${escapeHtml(state.lookupError)}</div>`
            : ""
        }
        <div style="margin-top:0.9rem;padding-top:0.75rem;border-top:1px solid var(--border);">
          <div class="sub-label">SINIF DEMOSU VİTRİN HARMANLARI</div>
          <div class="btn-row">
            <button type="button" class="btn-secondary mono" data-open-blend="07">07 · Kavşak</button>
            <button type="button" class="btn-secondary mono" data-open-blend="10">10 · Masa Dağılmasın</button>
            <button type="button" class="btn-secondary mono" data-open-blend="13">13 · Günü Kapat</button>
            <button type="button" class="btn-secondary mono" data-open-blend="08">08 · Mor Yuzu</button>
          </div>
        </div>
      </section>
    `;
  }

  function render() {
    const isEvening = appApi.isEveningMode();

    if (state.activeItem) {
      rootEl.innerHTML = `<div class="mobile-container">${renderDemCardView(state.activeItem)}</div>`;
      bindEvents();
      return;
    }

    const eveningBannerHtml = isEvening
      ? `
        <div class="evening-banner">
          <span>${
            state.nightShowAll
              ? "Akşam Meydanı görünümü açık; gece mesaisi için tüm kafeinli harmanlar da listeleniyor."
              : "Saat 16.00'yı geçti. Uykunu bölmeyen 9 harman öne alındı."
          }</span>
          <button type="button" class="evening-banner-link" data-action="toggle-night-all">
            ${state.nightShowAll ? "16.00+ sıralamasına dön" : "Gece mesaisindeyim, tümünü göster"}
          </button>
        </div>
      `
      : "";

    let tabBody = "";
    if (state.tab === "kapilar") tabBody = renderGatesTab();
    else if (state.tab === "kendi-demin") tabBody = renderBuilderTab();
    else if (state.tab === "kutuphane") tabBody = renderLibraryTab();
    else tabBody = renderCodeLookupTab();

    rootEl.innerHTML = `
      <div class="mobile-container">
        <section class="hero-block">
          <p class="hero-eyebrow">18 ÜLKE · 30 TEKLİ KÖKEN · 15 DÜNYA HARMANI</p>
          <h1 class="hero-title">Çayın üçüncü dalgası: Demi sana göre.</h1>
          <p class="hero-lead">Saat 16.00'dan sonra kahve uykunu kaçırıyorsa meydanda yerin hazır. Ruh halini seç, dünyanın çaylarını kendi deminde keşfet.</p>
          ${eveningBannerHtml}
        </section>

        <nav class="nav-tabs" role="tablist" aria-label="Deneyim Bölümleri">
          <button type="button" class="nav-tab" role="tab" data-tab="kapilar" aria-selected="${state.tab === "kapilar"}">Ruh Hali</button>
          <button type="button" class="nav-tab" role="tab" data-tab="kendi-demin" aria-selected="${state.tab === "kendi-demin"}">Kendi Demin</button>
          <button type="button" class="nav-tab" role="tab" data-tab="kutuphane" aria-selected="${state.tab === "kutuphane"}">Kütüphane</button>
          <button type="button" class="nav-tab" role="tab" data-tab="kod-gir" aria-selected="${state.tab === "kod-gir"}">Kod Gir</button>
        </nav>

        ${tabBody}
      </div>
    `;

    bindEvents();
  }

  function adjustBuilderRatio(teaId, delta) {
    const currentRecipe = buildCustomRecipe(state.builder.teaIds, state.builder.customRatios, state.builder.customTitle);
    if (!currentRecipe || currentRecipe.ingredients.length < 2) return;
    const list = currentRecipe.ingredients.map((ing) => ({ ...ing }));
    const targetIdx = list.findIndex((x) => x.tea_id === teaId);
    if (targetIdx === -1) return;
    const otherIdx = (targetIdx + 1) % list.length;

    const newTarget = list[targetIdx].ratio_pct + delta;
    const newOther = list[otherIdx].ratio_pct - delta;
    if (newTarget < 5 || newTarget > 90 || newOther < 5 || newOther > 90) return;

    list[targetIdx].ratio_pct = newTarget;
    list[otherIdx].ratio_pct = newOther;

    // state.builder.teaIds sırasına göre oranları kaydet
    const map = Object.fromEntries(list.map((x) => [x.tea_id, x.ratio_pct]));
    state.builder.customRatios = state.builder.teaIds.map((id) => map[id]);
    render();
  }

  function bindEvents() {
    rootEl.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.getAttribute("data-tab");
        render();
      });
    });

    rootEl.querySelectorAll("[data-tab-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.getAttribute("data-tab-jump");
        render();
      });
    });

    rootEl.querySelectorAll("[data-gate-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gid = btn.getAttribute("data-gate-id");
        state.selectedGateId = state.selectedGateId === gid ? null : gid;
        render();
      });
    });

    rootEl.querySelectorAll("[data-caf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.caffeineFilter = btn.getAttribute("data-caf");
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
          // 3 doluysa sonuncuyu değiştir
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
        if (act === "clear-gate") {
          state.selectedGateId = null;
          render();
        } else if (act === "toggle-after16") {
          state.onlyAfter16 = !state.onlyAfter16;
          render();
        } else if (act === "toggle-pregnancy") {
          state.onlyPregnancy = !state.onlyPregnancy;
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
    onThemeChanged() {
      render();
    },
    unmount() {
      stopTimerInterval();
    }
  };
}
