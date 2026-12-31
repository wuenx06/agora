/**
 * AGORA Demlik Nokta - "#/otomat" Dikey Makine Ekranı (26,4 x 54,8 mm ~ 264:548)
 * Fiziksel 04_tus_takimi_krem (0-9) ile birebir uyumlu durum makinesi:
 * - 01-09: 2. rakamda doğrudan açılır.
 * - 10-15: "1 4 _" şeklinde 3. hane bekleme çizgisiyle 1,9 sn (1900 ms) bekler; 3. rakam gelirse 101-159 özel koda geçer, gelmezse hazır harmanı açar.
 * - Tek haneli / 16-99 yarım girişler ve 100 veya 995-999 gibi eşleşmeyen kodlarda net uyarı verip otomatik olarak başa döner.
 * - 00: Her durumdan anında Bekleme (Vitrin) ekranına sıfırlar.
 */

import {
  CONFIG,
  TEAS_BY_ID,
  BLENDS_BY_CODE,
  resolveCode,
  formatMinutesTr
} from "./store.js";

const WAIT_10_15_MS = 1900;      // Zorunlu düzeltme #3: 1,8 - 2,0 sn aralığı (1,9 sn)
const WAIT_PARTIAL_2_MS = 3000;  // 16-99 arası 3. hane bekleme süresi
const WAIT_SINGLE_DIGIT_MS = 3200; // Tek rakam yarım giriş zaman aşımı
const ERROR_AUTO_RESET_MS = 2600;  // Hata ekranından otomatik başa dönüş süresi

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function createOtomatController(rootEl, appApi) {
  const state = {
    phase: "idle", // "idle" | "typing" | "preview" | "brewing" | "ready" | "error"
    buffer: "",
    waitDurationMs: 0,
    pendingPreset: null,
    activeRecipe: null,
    serveMode: "brew", // "brew" (3-5 dk PID demleme) | "pack" (15 sn kuru paket + Dem Kartı)
    errorTitle: "",
    errorDetail: "",
    printOnlyMode: false,
    fastDemo: true, // Sunumda 15x hızlandırılmış PID akışı
    brewElapsedSec: 0,
    brewTotalSec: 180,
    timeoutId: null,
    intervalId: null,
    zeroResetArmed: false
  };

  let keyListener = null;

  function clearTimers() {
    if (state.timeoutId) {
      clearTimeout(state.timeoutId);
      state.timeoutId = null;
    }
    if (state.intervalId) {
      clearInterval(state.intervalId);
      state.intervalId = null;
    }
  }

  function resetToIdle() {
    clearTimers();
    state.phase = "idle";
    state.buffer = "";
    state.pendingPreset = null;
    state.activeRecipe = null;
    state.errorTitle = "";
    state.errorDetail = "";
    state.zeroResetArmed = false;
    render();
  }

  function triggerError(codeLabel, title, detail, resetMs = ERROR_AUTO_RESET_MS) {
    clearTimers();
    state.phase = "error";
    state.buffer = codeLabel;
    state.errorTitle = title;
    state.errorDetail = detail;
    state.waitDurationMs = resetMs;
    state.timeoutId = setTimeout(() => {
      resetToIdle();
    }, resetMs);
    render();
  }

  function openRecipePreview(item) {
    clearTimers();
    state.phase = "preview";
    state.activeRecipe = item;
    state.buffer = item.code || "";
    state.zeroResetArmed = false;
    state.waitDurationMs = 3400;
    // Fiziksel tuş takımında Enter tuşu olmadığı için 3,4 sn içinde 2 (Paket) veya 00 (İptal) basılmazsa otomatik taze demlemeye geçer
    state.timeoutId = setTimeout(() => {
      startDispense("brew");
    }, 3400);
    render();
  }

  function startDispense(mode = "brew") {
    if (!state.activeRecipe) return;
    clearTimers();
    state.serveMode = mode;
    state.phase = "brewing";
    state.zeroResetArmed = false;
    state.brewElapsedSec = 0;
    state.brewTotalSec =
      mode === "pack"
        ? 15
        : Math.max(45, Math.round((Number(state.activeRecipe.brew_time_min) || 3) * 60));

    state.intervalId = setInterval(() => {
      const step = mode === "pack" ? (state.fastDemo ? 1.5 : 0.25) : state.fastDemo ? 4.0 : 0.25;
      state.brewElapsedSec = Math.min(state.brewTotalSec, state.brewElapsedSec + step);
      if (state.brewElapsedSec >= state.brewTotalSec) {
        clearTimers();
        state.phase = "ready";
        render();
        return;
      }
      updateBrewProgressDOM();
    }, 220);

    render();
  }

  function getCurrentPidStage() {
    const item = state.activeRecipe;
    if (!item) return { temp: 88, label: "Demleme", note: "" };
    if (state.serveMode === "pack") {
      return {
        temp: null,
        label: "Kuru Yaprak Dozajı + Dem Kartı",
        note: "Vakumlu hazneden tek fincanlık kuru harman ve QR Dem Kartı hazırlanıyor."
      };
    }
    const steps = item.brew_steps || [];
    if (steps.length <= 1) {
      return {
        temp: item.brew_temp_c,
        label: `PID Sabit Akış · Adım 1/1`,
        note: steps[0]?.note || `${item.brew_temp_c} °C sabit suyla demleniyor.`
      };
    }
    const ratio = state.brewTotalSec > 0 ? state.brewElapsedSec / state.brewTotalSec : 0;
    const sumMin = steps.reduce((a, s) => a + (Number(s.time_min) || 1), 0);
    let acc = 0;
    for (let i = 0; i < steps.length; i++) {
      acc += (Number(steps[i].time_min) || 1) / sumMin;
      if (ratio <= acc || i === steps.length - 1) {
        const tLabel = CONFIG.labels_tr.brew_step_types[steps[i].type] || "Demleme";
        return {
          temp: steps[i].temp_c,
          label: `Adım ${steps[i].step}/${steps.length} · ${tLabel}`,
          note: steps[i].note
        };
      }
    }
    return { temp: item.brew_temp_c, label: "Demleme", note: "" };
  }

  function updateBrewProgressDOM() {
    const pctEl = rootEl.querySelector("#ms-brew-fill");
    const remEl = rootEl.querySelector("#ms-brew-rem");
    const tempEl = rootEl.querySelector("#ms-pid-temp");
    const stageLabelEl = rootEl.querySelector("#ms-stage-label");
    const stageNoteEl = rootEl.querySelector("#ms-stage-note");
    if (!pctEl) {
      render();
      return;
    }
    const pct = state.brewTotalSec > 0 ? Math.min(100, (state.brewElapsedSec / state.brewTotalSec) * 100) : 0;
    const rem = Math.max(0, Math.ceil(state.brewTotalSec - state.brewElapsedSec));
    const m = Math.floor(rem / 60);
    const s = rem % 60;
    const stage = getCurrentPidStage();

    pctEl.style.width = `${pct.toFixed(1)}%`;
    if (remEl) remEl.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    if (tempEl && stage.temp !== null) tempEl.textContent = `${stage.temp} °C`;
    if (stageLabelEl) stageLabelEl.textContent = stage.label;
    if (stageNoteEl) stageNoteEl.textContent = stage.note;
  }

  function finalizeCodeString(codeStr) {
    const res = resolveCode(codeStr);
    if (res.ok) {
      openRecipePreview(res.item);
      return;
    }
    if (res.reason === "reset") {
      resetToIdle();
      return;
    }
    if (res.reason === "out_of_range") {
      triggerError(
        codeStr,
        `Geçersiz Kod: ${codeStr}`,
        "Özel harman kodları 101 ile başlar. Hazır menü için 01-15, özel reçete için 101-994 tuşla."
      );
      return;
    }
    if (res.reason === "unmapped_triple") {
      triggerError(
        codeStr,
        `Kayıtsız Özel Kod: ${codeStr}`,
        "Bu 3 haneli numara onaylı uyumlu üçlüler (536-994) arasında yer almıyor."
      );
      return;
    }
    triggerError(codeStr, `Tanımsız Kod: ${codeStr}`, res.message);
  }

  function handleDigitPress(digitChar) {
    if (!/^[0-9]$/.test(digitChar)) return;

    // Görsel tuş basım efekti
    const keyBtn = rootEl.querySelector(`[data-key="${digitChar}"]`);
    if (keyBtn) {
      keyBtn.classList.add("is-pressed");
      setTimeout(() => keyBtn.classList.remove("is-pressed"), 140);
    }

    // Reçete önizleme ekranında 1 -> Taze Demle, 2 -> Eve Paket, 00 -> İptal
    if (state.phase === "preview") {
      if (digitChar === "1") {
        startDispense("brew");
        return;
      }
      if (digitChar === "2") {
        startDispense("pack");
        return;
      }
      if (digitChar === "0") {
        if (state.zeroResetArmed) {
          resetToIdle();
        } else {
          state.zeroResetArmed = true;
        }
        return;
      }
      state.zeroResetArmed = false;
      return;
    }

    // Demleme veya Hazır ekranında "00" başa döndürür; Hazır ekranında başka bir rakam yeni kod girişi başlatır
    if (state.phase === "brewing") {
      if (digitChar === "0") {
        if (state.zeroResetArmed) resetToIdle();
        else state.zeroResetArmed = true;
      } else {
        state.zeroResetArmed = false;
      }
      return;
    }

    if (state.phase === "ready" || state.phase === "error") {
      clearTimers();
      state.phase = "typing";
      state.buffer = "";
      state.pendingPreset = null;
    }

    // Idle veya Typing durumunda rakam ekleme
    clearTimers();
    state.phase = "typing";
    state.pendingPreset = null;
    const nextBuf = (state.buffer + digitChar).slice(0, 3);
    state.buffer = nextBuf;

    // 1. Hane girildiğinde: Tek haneli yarım giriş zaman aşımı başlat
    if (nextBuf.length === 1) {
      state.waitDurationMs = WAIT_SINGLE_DIGIT_MS;
      state.timeoutId = setTimeout(() => {
        triggerError(
          `${nextBuf} _ _`,
          "Eksik Kod Girişi",
          "Tek rakam girildi. Hazır harman için 2 haneli (01-15), özel reçete için 3 haneli (101-994) tuşla.",
          2100
        );
      }, WAIT_SINGLE_DIGIT_MS);
      render();
      return;
    }

    // 2. Hane girildiğinde:
    if (nextBuf.length === 2) {
      if (nextBuf === "00") {
        resetToIdle();
        return;
      }

      // "01" - "09": 0 ile başlayan 3 haneli özel kod olamayacağından doğrudan çözümle
      if (nextBuf[0] === "0") {
        render();
        state.timeoutId = setTimeout(() => {
          finalizeCodeString(nextBuf);
        }, 180);
        return;
      }

      // "10" - "15": Hem hazır harman hem 101-159 özel kod başlangıcı olabilir -> 1,9 sn "1 4 _" bekleme
      const num2 = Number(nextBuf);
      if (num2 >= 10 && num2 <= 15) {
        state.pendingPreset = BLENDS_BY_CODE[nextBuf] || null;
        state.waitDurationMs = WAIT_10_15_MS;
        state.timeoutId = setTimeout(() => {
          finalizeCodeString(nextBuf);
        }, WAIT_10_15_MS);
        render();
        return;
      }

      // "16" - "99": Hazır harman değildir, 3. rakam beklenir (160-999)
      state.waitDurationMs = WAIT_PARTIAL_2_MS;
      state.timeoutId = setTimeout(() => {
        triggerError(
          `${nextBuf[0]} ${nextBuf[1]} _`,
          `Yarım Kod: ${nextBuf}_`,
          `${nextBuf} numaralı hazır harman yok (01-15). 3 haneli özel kod için 3. rakamı tuşla.`,
          2300
        );
      }, WAIT_PARTIAL_2_MS);
      render();
      return;
    }

    // 3. Hane girildiğinde ("100" - "999"): Anında çözümle
    if (nextBuf.length === 3) {
      finalizeCodeString(nextBuf);
    }
  }

  function formatBufferDisplay(buf) {
    if (!buf) return "_ _";
    if (buf.length === 1) {
      return buf === "0" ? "0 _" : `${buf} _ _`;
    }
    if (buf.length === 2) {
      if (buf[0] === "0") return `${buf[0]} ${buf[1]}`;
      // Zorunlu düzeltme #3: 10-15 (ve 16-99) girişlerinde 3. hanede zarif bekleme çizgisi "1 4 _"
      return `${buf[0]} ${buf[1]} _`;
    }
    return `${buf[0]} ${buf[1]} ${buf[2]}`;
  }

  function renderScreenInnerHTML() {
    const isEvening = appApi.isEveningMode();
    const modeBadge = isEvening ? "16.00+ AKŞAM" : "GÜNDÜZ";

    // 1. IDLE (Bekleme ve Vitrin Ekranı - Ekran #1 Baskı Karesi Temeli)
    if (state.phase === "idle") {
      const vitrinCodes = isEvening ? ["13", "07", "10"] : ["02", "07", "10"];
      const vitrinRows = vitrinCodes
        .map((c) => {
          const b = BLENDS_BY_CODE[c];
          const gate = CONFIG.gates.find((g) => g.id === b.gate_id);
          return `
            <button type="button" class="ms-vitrin-item" data-quick-code="${c}">
              <span class="ms-vitrin-code">${escapeHtml(b.code)}</span>
              <span>
                <span class="ms-vitrin-name">${escapeHtml(b.signature_name)}</span>
                <span class="ms-vitrin-gate">${escapeHtml(gate?.label_ton_a || b.mood)}</span>
              </span>
              <span class="ms-vitrin-temp">${b.brew_temp_c}° · ${String(b.brew_time_min).replace(".", ",")}dk</span>
            </button>
          `;
        })
        .join("");

      return `
        <div class="ms-top">
          <span>AGORA · DEMLİK NOKTA</span>
          <span class="ms-status-pill">${modeBadge}</span>
        </div>
        <div class="ms-body">
          <div class="ms-code-readout">
            <div class="ms-code-digits">_ _</div>
            <div class="ms-code-hint">KODU TUŞLA (01-15 / ÖZEL 101-994)</div>
          </div>
          <div>
            <div class="mono" style="font-size:0.62rem;color:var(--text-muted);margin-bottom:0.3rem;letter-spacing:0.05em;">
              ${isEvening ? "16.00+ AKŞAM MEYDANI VİTRİNİ" : "GÜNÜN MEYDAN SEÇKİSİ"}
            </div>
            <div class="ms-vitrin-list">${vitrinRows}</div>
          </div>
        </div>
        <div class="ms-foot">
          <span>SAĞ YARIK: QR DEM KARTI</span>
          <span>PID 75-98 °C</span>
        </div>
      `;
    }

    // 2. TYPING (0-9 Rakam Girişi ve 1,9 sn "1 4 _" Bekleme Çizgisi)
    if (state.phase === "typing") {
      const pendingText = state.pendingPreset
        ? `${state.pendingPreset.code} · ${state.pendingPreset.signature_name} seçiliyor (özel kod için 3. rakamı tuşla)`
        : state.buffer.length === 2 && state.buffer[0] !== "0"
          ? "3 haneli özel kod için son rakamı tuşla"
          : "Dem Kodu giriliyor...";

      return `
        <div class="ms-top">
          <span>KOD GİRİŞİ</span>
          <span class="ms-status-pill">00: İPTAL</span>
        </div>
        <div class="ms-body">
          <div class="ms-code-readout">
            <div class="ms-code-digits">${escapeHtml(formatBufferDisplay(state.buffer))}</div>
            <div class="ms-code-hint">${escapeHtml(pendingText)}</div>
            <div class="ms-wait-bar">
              <div class="ms-wait-fill" style="animation: shrinkWait ${state.waitDurationMs}ms linear forwards;"></div>
            </div>
          </div>
          ${
            state.pendingPreset
              ? `
                <div class="ms-step-box">
                  <div class="mono" style="font-size:0.66rem;color:var(--cta);font-weight:600;">HAZIR EŞLEŞME: ${escapeHtml(state.pendingPreset.display_code)}</div>
                  <div class="serif" style="font-size:1.05rem;font-weight:600;margin:0.15rem 0;">${escapeHtml(state.pendingPreset.signature_name)}</div>
                  <div class="mono" style="font-size:0.68rem;color:var(--text-muted);">${state.pendingPreset.brew_temp_c} °C · ${formatMinutesTr(state.pendingPreset.brew_time_min)}</div>
                </div>
              `
              : ""
          }
        </div>
        <div class="ms-foot">
          <span>HAZIR: 01-15</span>
          <span>ÖZEL: 101-994</span>
        </div>
      `;
    }

    // 3. ERROR (Geçersiz Kod 100 / Eşleşmeyen 995-999 / Yarım Giriş)
    if (state.phase === "error") {
      return `
        <div class="ms-top">
          <span>KOD UYARISI</span>
          <span class="ms-status-pill">OTOMATİK SIFIRLAMA</span>
        </div>
        <div class="ms-body">
          <div class="ms-error-box">
            <div class="mono" style="font-size:1.35rem;font-weight:600;color:var(--cta);margin-bottom:0.3rem;">${escapeHtml(state.buffer)}</div>
            <div class="serif" style="font-size:1rem;font-weight:600;margin-bottom:0.3rem;">${escapeHtml(state.errorTitle)}</div>
            <div style="font-size:0.74rem;color:var(--text-muted);line-height:1.4;">${escapeHtml(state.errorDetail)}</div>
            <div class="ms-wait-bar" style="margin-top:0.6rem;">
              <div class="ms-wait-fill" style="animation: shrinkWait ${state.waitDurationMs}ms linear forwards;"></div>
            </div>
          </div>
        </div>
        <div class="ms-foot">
          <span>YENİ KOD TUŞLAYABİLİRSİN</span>
          <span>01-15 / 101-994</span>
        </div>
      `;
    }

    // 4. PREVIEW (Reçete Onay & Hemen Demle / Kuru Paket Seçimi)
    if (state.phase === "preview" && state.activeRecipe) {
      const item = state.activeRecipe;
      const ingSummary = item.ingredients
        .map((ing) => `%${ing.ratio_pct} ${(TEAS_BY_ID[ing.tea_id]?.name || ing.tea_id).split(" (")[0]}`)
        .join(" · ");

      return `
        <div class="ms-top">
          <span>${escapeHtml(item.display_code)}</span>
          <span class="ms-status-pill">REÇETE HAZIR</span>
        </div>
        <div class="ms-body">
          <div>
            <div class="mono" style="font-size:0.65rem;color:var(--text-muted);">${escapeHtml(item.is_custom ? "AGORALI ÖZEL REÇETE" : item.mood.toLocaleUpperCase("tr-TR"))}</div>
            <div class="serif" style="font-size:1.35rem;font-weight:700;line-height:1.12;margin:0.15rem 0 0.3rem;">${escapeHtml(item.signature_name)}</div>
            <div style="font-size:0.73rem;color:var(--text-muted);line-height:1.35;">${escapeHtml(ingSummary)}</div>
          </div>

          <div class="ms-step-box" style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div class="mono" style="font-size:0.62rem;color:var(--text-muted);">HEDEF PROFİL</div>
              <div class="mono" style="font-size:0.95rem;font-weight:600;color:var(--cta);">${item.brew_temp_c} °C · ${formatMinutesTr(item.brew_time_min)}</div>
            </div>
            <div class="mono" style="font-size:0.78rem;font-weight:600;">${item.price_try} TL</div>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.35rem;">
            <button type="button" class="btn-primary mono" data-dispense="brew" style="width:100%;font-size:0.74rem;padding:0.48rem;">
              [1] Hemen Demle (${formatMinutesTr(item.brew_time_min)})
            </button>
            <button type="button" class="btn-secondary mono" data-dispense="pack" style="width:100%;font-size:0.72rem;padding:0.44rem;">
              [2] Eve Paket + Kart Al (15 sn)
            </button>
          </div>
          <div class="ms-wait-bar">
            <div class="ms-wait-fill" style="animation: shrinkWait ${state.waitDurationMs}ms linear forwards;"></div>
          </div>
        </div>
        <div class="ms-foot">
          <span>OTOMATİK DEMLEME</span>
          <span>00: İPTAL</span>
        </div>
      `;
    }

    // 5. BREWING (Canlı PID Demleme Ekranı - Ekran #2 Baskı Karesi Temeli)
    if (state.phase === "brewing" && state.activeRecipe) {
      const item = state.activeRecipe;
      const stage = getCurrentPidStage();
      const pct = state.brewTotalSec > 0 ? Math.min(100, (state.brewElapsedSec / state.brewTotalSec) * 100) : 0;
      const rem = Math.max(0, Math.ceil(state.brewTotalSec - state.brewElapsedSec));
      const m = Math.floor(rem / 60);
      const s = rem % 60;
      const ingLine = item.ingredients
        .map((ing) => `%${ing.ratio_pct} ${(TEAS_BY_ID[ing.tea_id]?.name || ing.tea_id).split(" (")[0]}`)
        .join(" · ");

      return `
        <div class="ms-top">
          <span>${escapeHtml(item.display_code)}</span>
          <span class="ms-status-pill">${state.serveMode === "pack" ? "PAKET" : "PID AKTİF"}</span>
        </div>
        <div class="ms-body">
          <div>
            <div class="mono" style="font-size:0.62rem;color:var(--cta);font-weight:600;margin-bottom:0.15rem;">${escapeHtml((item.story_title || "DEMLEME PROFİLİ").toLocaleUpperCase("tr-TR"))}</div>
            <div class="serif" style="font-size:1.25rem;font-weight:700;line-height:1.14;">${escapeHtml(item.signature_name)}</div>
            <div style="font-size:0.7rem;color:var(--text-muted);margin-top:0.18rem;line-height:1.3;">${escapeHtml(ingLine)}</div>
            <div class="mono" style="font-size:0.66rem;color:var(--text);margin-top:0.32rem;font-weight:600;" id="ms-stage-label">${escapeHtml(stage.label)}</div>
          </div>

          <div class="ms-code-readout" style="display:flex;justify-content:space-around;align-items:baseline;">
            <div>
              <div class="mono" style="font-size:0.6rem;color:var(--text-muted);">${state.serveMode === "pack" ? "DOZAJ" : "SU SICAKLIĞI"}</div>
              <div class="ms-brew-temp-big" id="ms-pid-temp">${stage.temp !== null ? `${stage.temp} °C` : "KURU"}</div>
            </div>
            <div>
              <div class="mono" style="font-size:0.6rem;color:var(--text-muted);">KALAN</div>
              <div class="mono" style="font-size:1.35rem;font-weight:600;" id="ms-brew-rem">${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}</div>
            </div>
          </div>

          <div>
            <div class="timer-track" style="margin-bottom:0.45rem;">
              <div class="timer-fill" id="ms-brew-fill" style="width:${pct.toFixed(1)}%"></div>
            </div>
            <div class="ms-step-box" id="ms-stage-note">${escapeHtml(stage.note)}</div>
          </div>
        </div>
        <div class="ms-foot">
          <span>00: İPTAL</span>
          <span>${item.brew_temp_c} °C · ${formatMinutesTr(item.brew_time_min)}</span>
        </div>
      `;
    }

    // 6. READY (Demin Hazır + Fiziksel Bardak Nişi & QR Dem Kartı Yönlendirmesi)
    const item = state.activeRecipe;
    return `
      <div class="ms-top">
        <span>${escapeHtml(item?.display_code || "AGORA")}</span>
        <span class="ms-status-pill">TESLİM HAZIR</span>
      </div>
      <div class="ms-body">
        <div class="ms-code-readout" style="border-color:var(--green);">
          <div class="mono" style="font-size:0.68rem;color:var(--green);font-weight:600;">AFİYET OLSUN</div>
          <div class="serif" style="font-size:1.4rem;font-weight:700;margin:0.2rem 0;">${escapeHtml(
            state.serveMode === "pack" ? "Paketin Hazır" : "Demin Hazır"
          )}</div>
          <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(item?.signature_name || "")}</div>
        </div>
        <div class="ms-step-box">
          1. Alt nişten bardağını al.<br>
          2. Sağ yarıktan <strong>QR Dem Kartını</strong> çekip telefonunla okut; ülke damgalarını Dünya Haritam'a işle.
        </div>
        <button type="button" class="btn-secondary mono" data-action="reset-idle" style="width:100%;font-size:0.73rem;">
          Yeni Seçim (00)
        </button>
      </div>
      <div class="ms-foot">
        <span>DEM KARTI: /${escapeHtml(item?.code || "")}</span>
        <span>00: VİTRİN</span>
      </div>
    `;
  }

  function render() {
    const keysOrder = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
    const keypadButtons = keysOrder
      .map(
        (d) =>
          `<button type="button" class="key-btn${d === "0" ? " key-zero" : ""}" data-key="${d}" aria-label="Tuş ${d}">${d}</button>`
      )
      .join("");

    rootEl.innerHTML = `
      <div class="otomat-stage">
        <div class="otomat-toolbar">
          <div>
            <span class="serif" style="font-weight:600;font-size:1.08rem;">AGORA Demlik Nokta Otomat Arayüzü</span>
            <span class="mono" style="font-size:0.72rem;color:var(--text-muted);margin-left:0.45rem;">Yuva: 26,4 × 54,8 mm (1:2,08)</span>
          </div>
          <div class="btn-row">
            <button type="button" class="filter-chip" data-action="toggle-fast" aria-pressed="${state.fastDemo}">
              ${state.fastDemo ? "Sunum Hızı: 15×" : "Gerçek Süre: 1×"}
            </button>
            <button type="button" class="filter-chip" data-action="toggle-print-view" aria-pressed="${state.printOnlyMode}">
              ${state.printOnlyMode ? "Tuş Konsolunu Göster" : "Saf Ekran (26,4×54,8)"}
            </button>
            <button type="button" class="filter-chip" data-action="reset-idle">Sıfırla (00)</button>
          </div>
        </div>

        <div class="otomat-chassis${state.printOnlyMode ? " is-print-only" : ""}">
          <div class="bezel-frame" aria-label="Demlik Nokta Sol Ekran Yuvası">
            <div class="panel-03a">
              <section class="machine-screen" id="machine-screen" aria-live="polite">
                ${renderScreenInnerHTML()}
              </section>
            </div>
          </div>

          <aside class="otomat-side-console" aria-label="Fiziksel 0-9 Tuş Takımı ve Test Konsolu">
            <div class="keypad-04-plate">
              <div class="keypad-04-inner">
                <div class="keypad-caption">FİZİKSEL TUŞ TAKIMI (04 · KREM 0-9)</div>
                <div class="keypad-grid">${keypadButtons}</div>
              </div>
              <a href="./" class="qr-slot-mock" data-action="go-home" title="Mobil QR Deneyimine Geç">
                <span>06 · QR DEM KARTI YARIĞI</span>
                <span style="color:#A64A29;font-weight:600;">ÇEK &amp; AÇ</span>
              </a>
            </div>

            <div class="console-shortcuts">
              <div class="mono" style="font-size:0.68rem;font-weight:600;color:var(--text-muted);">
                KLAVYE 0-9 DOĞRUDAN ÇALIŞIR · HIZLI TESTLER:
              </div>
              <div class="preset-jump-grid">
                <button type="button" class="filter-chip mono" data-sim-digits="13">13 Günü Kapat</button>
                <button type="button" class="filter-chip mono" data-sim-digits="07">07 Kavşak</button>
                <button type="button" class="filter-chip mono" data-sim-digits="10">10 Masa</button>
                <button type="button" class="filter-chip mono" data-sim-digits="142">142 Özel (2'li)</button>
                <button type="button" class="filter-chip mono" data-sim-digits="536">536 Özel (3'lü)</button>
                <button type="button" class="filter-chip mono" data-sim-digits="100">100 Hata</button>
                <button type="button" class="filter-chip mono" data-sim-digits="998">998 Eşleşmeyen</button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;

    bindEvents();
  }

  function simulateTypingSequence(digitsStr) {
    resetToIdle();
    const chars = String(digitsStr).split("");
    chars.forEach((ch, idx) => {
      setTimeout(() => {
        handleDigitPress(ch);
      }, idx * 240);
    });
  }

  function bindEvents() {
    rootEl.querySelectorAll("[data-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        handleDigitPress(btn.getAttribute("data-key"));
      });
    });

    rootEl.querySelectorAll("[data-quick-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        finalizeCodeString(btn.getAttribute("data-quick-code"));
      });
    });

    rootEl.querySelectorAll("[data-dispense]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startDispense(btn.getAttribute("data-dispense"));
      });
    });

    rootEl.querySelectorAll("[data-sim-digits]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simulateTypingSequence(btn.getAttribute("data-sim-digits"));
      });
    });

    rootEl.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const act = btn.getAttribute("data-action");
        if (act === "go-home") e.preventDefault();
        if (act === "reset-idle") {
          resetToIdle();
        } else if (act === "toggle-print-view") {
          state.printOnlyMode = !state.printOnlyMode;
          render();
        } else if (act === "toggle-fast") {
          state.fastDemo = !state.fastDemo;
          render();
        } else if (act === "go-home") {
          appApi.goHome();
        }
      });
    });
  }

  function attachKeyboard() {
    detachKeyboard();
    keyListener = (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigitPress(e.key);
      } else if (e.key === "Escape" || e.key === "Backspace") {
        e.preventDefault();
        resetToIdle();
      } else if (e.key === "Enter") {
        if (state.phase === "typing" && state.pendingPreset) {
          e.preventDefault();
          finalizeCodeString(state.buffer);
        } else if (state.phase === "preview") {
          e.preventDefault();
          startDispense("brew");
        }
      }
    };
    window.addEventListener("keydown", keyListener);
  }

  function detachKeyboard() {
    if (keyListener) {
      window.removeEventListener("keydown", keyListener);
      keyListener = null;
    }
  }

  return {
    mount(initialCode = null) {
      clearTimers();
      attachKeyboard();
      if (initialCode) {
        const res = resolveCode(initialCode);
        if (res.ok) {
          openRecipePreview(res.item);
          return;
        }
      }
      resetToIdle();
    },
    onThemeChanged() {
      render();
    },
    unmount() {
      clearTimers();
      detachKeyboard();
    }
  };
}
