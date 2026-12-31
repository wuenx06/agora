/**
 * AGORA Demlik Nokta - "#/otomat" Dikey Makine Ekranı (26,4 x 54,8 mm ~ 264:548)
 * Fiziksel 04_tus_takimi_krem (0-9) ile birebir uyumlu durum makinesi ve mobil yan-yana ergonomi:
 * - 01-09: 2. rakamda doğrudan açılır.
 * - 10-15: "1 4 _" şeklinde 3. hane bekleme çizgisiyle 1,9 sn (1900 ms) bekler.
 * - 100, 995-999 ve yarım girişlerde net uyarı verip otomatik olarak başa döner.
 * - 00: Her durumdan anında Bekleme (Vitrin) ekranına sıfırlar.
 */

import {
  CONFIG,
  TEAS_BY_ID,
  BLENDS_BY_CODE,
  resolveCode,
  formatMinutesTr
} from "./store.js";

const WAIT_10_15_MS = 1900;
const WAIT_PARTIAL_2_MS = 3000;
const WAIT_SINGLE_DIGIT_MS = 3200;
const ERROR_AUTO_RESET_MS = 2600;

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function createOtomatController(rootEl, appApi) {
  const state = {
    phase: "idle",
    buffer: "",
    waitDurationMs: 0,
    pendingPreset: null,
    activeRecipe: null,
    serveMode: "brew",
    errorTitle: "",
    errorDetail: "",
    printOnlyMode: false,
    fastDemo: true,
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
        label: "Kuru Dozaj + Dem Kartı",
        note: "Tek fincanlık kuru harman ve QR Dem Kartı hazırlanıyor."
      };
    }
    const steps = item.brew_steps || [];
    if (steps.length <= 1) {
      return {
        temp: item.brew_temp_c,
        label: "PID Sabit Akış · 1/1",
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
        "Özel kodlar 101 ile başlar. Hazır: 01-15 · Özel: 101-994."
      );
      return;
    }
    if (res.reason === "unmapped_triple") {
      triggerError(
        codeStr,
        `Kayıtsız Özel Kod: ${codeStr}`,
        "Bu 3 haneli kod onaylı uyumlu üçlüler (536-994) arasında değil."
      );
      return;
    }
    triggerError(codeStr, `Tanımsız Kod: ${codeStr}`, res.message);
  }

  function handleDigitPress(digitChar) {
    if (!/^[0-9]$/.test(digitChar)) return;

    const keyBtn = rootEl.querySelector(`[data-key="${digitChar}"]`);
    if (keyBtn) {
      keyBtn.classList.add("is-pressed");
      setTimeout(() => keyBtn.classList.remove("is-pressed"), 140);
    }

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
        if (state.zeroResetArmed) resetToIdle();
        else state.zeroResetArmed = true;
        return;
      }
      state.zeroResetArmed = false;
      return;
    }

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

    clearTimers();
    state.phase = "typing";
    state.pendingPreset = null;
    const nextBuf = (state.buffer + digitChar).slice(0, 3);
    state.buffer = nextBuf;

    if (nextBuf.length === 1) {
      state.waitDurationMs = WAIT_SINGLE_DIGIT_MS;
      state.timeoutId = setTimeout(() => {
        triggerError(
          `${nextBuf} _ _`,
          "Eksik Kod Girişi",
          "Hazır harman için 01-15, özel reçete için 101-994 tuşla.",
          2100
        );
      }, WAIT_SINGLE_DIGIT_MS);
      render();
      return;
    }

    if (nextBuf.length === 2) {
      if (nextBuf === "00") {
        resetToIdle();
        return;
      }

      if (nextBuf[0] === "0") {
        render();
        state.timeoutId = setTimeout(() => {
          finalizeCodeString(nextBuf);
        }, 180);
        return;
      }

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

      state.waitDurationMs = WAIT_PARTIAL_2_MS;
      state.timeoutId = setTimeout(() => {
        triggerError(
          `${nextBuf[0]} ${nextBuf[1]} _`,
          `Yarım Kod: ${nextBuf}_`,
          "Hazır menü 01-15 aralığındadır; özel kod için 3. rakamı tuşla.",
          2300
        );
      }, WAIT_PARTIAL_2_MS);
      render();
      return;
    }

    if (nextBuf.length === 3) {
      finalizeCodeString(nextBuf);
    }
  }

  function formatBufferDisplay(buf) {
    if (!buf) return "_ _";
    if (buf.length === 1) return buf === "0" ? "0 _" : `${buf} _ _`;
    if (buf.length === 2) {
      if (buf[0] === "0") return `${buf[0]} ${buf[1]}`;
      return `${buf[0]} ${buf[1]} _`;
    }
    return `${buf[0]} ${buf[1]} ${buf[2]}`;
  }

  function renderScreenInnerHTML() {
    const isEvening = appApi.isEveningMode();
    const modeBadge = isEvening ? "16.00+" : "GÜNDÜZ";

    if (state.phase === "idle") {
      const vitrinCodes = isEvening ? ["13", "07", "10"] : ["07", "13", "10"];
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
              <span class="ms-vitrin-temp">${b.brew_temp_c}°</span>
            </button>
          `;
        })
        .join("");

      return `
        <div class="ms-top">
          <span>AGORA NOKTA</span>
          <span class="ms-status-pill">${modeBadge}</span>
        </div>
        <div class="ms-body">
          <div class="ms-code-readout">
            <div class="ms-code-digits">_ _</div>
            <div class="ms-code-hint">01-15 · ÖZEL 101-994</div>
          </div>
          <div>
            <div class="mono" style="font-size:0.54rem;color:var(--text-muted);margin-bottom:0.25rem;letter-spacing:0.06em;">
              ${isEvening ? "AKŞAM VİTRİNİ" : "GÜNÜN VİTRİNİ"}
            </div>
            <div class="ms-vitrin-list">${vitrinRows}</div>
          </div>
        </div>
        <div class="ms-foot">
          <span>QR KART · SAĞ</span>
          <span>75-98 °C</span>
        </div>
      `;
    }

    if (state.phase === "typing") {
      const pendingText = state.pendingPreset
        ? `${state.pendingPreset.code} · ${state.pendingPreset.signature_name} (3. rakam için 1,9 sn)`
        : state.buffer.length === 2 && state.buffer[0] !== "0"
          ? "3. rakamı tuşla (101-994)"
          : "Kod giriliyor...";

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
                  <div class="mono" style="font-size:0.6rem;color:var(--cta);font-weight:600;">${escapeHtml(state.pendingPreset.display_code)}</div>
                  <div class="serif" style="font-size:0.95rem;font-weight:600;margin:0.12rem 0;">${escapeHtml(state.pendingPreset.signature_name)}</div>
                  <div class="mono" style="font-size:0.6rem;color:var(--text-muted);">${state.pendingPreset.brew_temp_c} °C · ${formatMinutesTr(state.pendingPreset.brew_time_min)}</div>
                </div>
              `
              : ""
          }
        </div>
        <div class="ms-foot">
          <span>01-15 HAZIR</span>
          <span>101-994 ÖZEL</span>
        </div>
      `;
    }

    if (state.phase === "error") {
      return `
        <div class="ms-top">
          <span>UYARI</span>
          <span class="ms-status-pill">SIFIRLANIYOR</span>
        </div>
        <div class="ms-body">
          <div class="ms-error-box">
            <div class="mono" style="font-size:1.15rem;font-weight:600;color:var(--cta);margin-bottom:0.2rem;">${escapeHtml(state.buffer)}</div>
            <div class="serif" style="font-size:0.9rem;font-weight:600;margin-bottom:0.25rem;">${escapeHtml(state.errorTitle)}</div>
            <div style="font-size:0.66rem;color:var(--text-muted);line-height:1.38;">${escapeHtml(state.errorDetail)}</div>
            <div class="ms-wait-bar" style="margin-top:0.45rem;">
              <div class="ms-wait-fill" style="animation: shrinkWait ${state.waitDurationMs}ms linear forwards;"></div>
            </div>
          </div>
        </div>
        <div class="ms-foot">
          <span>YENİDEN TUŞLA</span>
          <span>01-15 / 101-994</span>
        </div>
      `;
    }

    if (state.phase === "preview" && state.activeRecipe) {
      const item = state.activeRecipe;
      const ingSummary = item.ingredients
        .map((ing) => `%${ing.ratio_pct} ${(TEAS_BY_ID[ing.tea_id]?.name || ing.tea_id).split(" (")[0]}`)
        .join(" · ");

      return `
        <div class="ms-top">
          <span>${escapeHtml(item.display_code)}</span>
          <span class="ms-status-pill">HAZIR</span>
        </div>
        <div class="ms-body">
          <div>
            <div class="mono" style="font-size:0.56rem;color:var(--text-muted);">${escapeHtml(item.is_custom ? "AGORALI ÖZEL" : item.mood.toLocaleUpperCase("tr-TR"))}</div>
            <div class="serif" style="font-size:1.15rem;font-weight:600;line-height:1.12;margin:0.12rem 0 0.25rem;">${escapeHtml(item.signature_name)}</div>
            <div style="font-size:0.64rem;color:var(--text-muted);line-height:1.32;">${escapeHtml(ingSummary)}</div>
          </div>

          <div class="ms-step-box" style="display:flex;justify-content:space-between;align-items:baseline;">
            <span class="mono" style="font-weight:600;color:var(--cta);">${item.brew_temp_c} °C · ${formatMinutesTr(item.brew_time_min)}</span>
            <span class="mono" style="font-weight:600;">${item.price_try} TL</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.28rem;">
            <button type="button" class="btn-cta mono" data-dispense="brew" style="height:34px;font-size:0.65rem;">[1] Demle</button>
            <button type="button" class="btn-quiet mono" data-dispense="pack" style="width:100%;padding:0.32rem;font-size:0.63rem;">[2] Paket (15 sn)</button>
          </div>
          <div class="ms-wait-bar">
            <div class="ms-wait-fill" style="animation: shrinkWait ${state.waitDurationMs}ms linear forwards;"></div>
          </div>
        </div>
        <div class="ms-foot">
          <span>OTOMATİK BAŞLAR</span>
          <span>00: İPTAL</span>
        </div>
      `;
    }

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
            <div class="mono" style="font-size:0.55rem;color:var(--cta);font-weight:600;">${escapeHtml((item.story_title || "DEMLEME").toLocaleUpperCase("tr-TR"))}</div>
            <div class="serif" style="font-size:1.1rem;font-weight:600;line-height:1.14;">${escapeHtml(item.signature_name)}</div>
            <div style="font-size:0.6rem;color:var(--text-muted);margin-top:0.14rem;line-height:1.28;">${escapeHtml(ingLine)}</div>
            <div class="mono" style="font-size:0.58rem;margin-top:0.24rem;font-weight:600;" id="ms-stage-label">${escapeHtml(stage.label)}</div>
          </div>

          <div class="ms-code-readout" style="display:flex;justify-content:space-around;align-items:baseline;">
            <div>
              <div class="mono" style="font-size:0.52rem;color:var(--text-muted);">${state.serveMode === "pack" ? "DOZAJ" : "PID SU"}</div>
              <div class="ms-brew-temp-big" id="ms-pid-temp">${stage.temp !== null ? `${stage.temp} °C` : "KURU"}</div>
            </div>
            <div>
              <div class="mono" style="font-size:0.52rem;color:var(--text-muted);">KALAN</div>
              <div class="mono" style="font-size:1.08rem;font-weight:600;" id="ms-brew-rem">${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}</div>
            </div>
          </div>

          <div>
            <div class="timer-line" style="margin:0 0 0.35rem;">
              <div class="timer-line-fill" id="ms-brew-fill" style="width:${pct.toFixed(1)}%"></div>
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

    const item = state.activeRecipe;
    return `
      <div class="ms-top">
        <span>${escapeHtml(item?.display_code || "AGORA")}</span>
        <span class="ms-status-pill" style="color:var(--green);">HAZIR</span>
      </div>
      <div class="ms-body">
        <div class="ms-code-readout" style="border-color:var(--green);">
          <div class="mono" style="font-size:0.6rem;color:var(--green);font-weight:600;">AFİYET OLSUN</div>
          <div class="serif" style="font-size:1.2rem;font-weight:600;margin:0.15rem 0;">${escapeHtml(
            state.serveMode === "pack" ? "Paketin Hazır" : "Demin Hazır"
          )}</div>
          <div style="font-size:0.68rem;color:var(--text-muted);">${escapeHtml(item?.signature_name || "")}</div>
        </div>
        <div class="ms-step-box">
          1. Alt nişten bardağını al.<br>
          2. Sağ yarıktan <strong>QR Dem Kartını</strong> çekip okut.
        </div>
        <button type="button" class="btn-quiet mono" data-action="reset-idle" style="width:100%;padding:0.35rem;font-size:0.65rem;">Yeni Seçim (00)</button>
      </div>
      <div class="ms-foot">
        <span>/${escapeHtml(item?.code || "")}</span>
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
            <span class="serif" style="font-weight:500;font-size:1.15rem;">Demlik Nokta</span>
            <span class="mono" style="font-size:0.68rem;color:var(--text-muted);margin-left:0.45rem;">26,4 × 54,8 mm (264:548)</span>
          </div>
          <div class="otomat-toolbar-actions">
            <button type="button" class="filter-link" data-action="toggle-fast" aria-pressed="${state.fastDemo}">${state.fastDemo ? "15× Sunum" : "1× Süre"}</button>
            <button type="button" class="filter-link" data-action="toggle-print-view" aria-pressed="${state.printOnlyMode}">${state.printOnlyMode ? "Konsol" : "Saf Ekran"}</button>
            <button type="button" class="text-link" data-action="reset-idle" style="color:var(--text-muted);">Sıfırla (00)</button>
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

          <aside class="otomat-side-console" aria-label="Fiziksel 0-9 Tuş Takımı">
            <div class="keypad-04-plate">
              <div class="keypad-04-inner">
                <div class="keypad-caption">04 · TUŞ TAKIMI</div>
                <div class="keypad-grid">${keypadButtons}</div>
              </div>
              <a href="./" class="qr-slot-mock" data-action="go-home" title="Mobil QR Deneyimine Geç">
                <span>06 · QR KART</span>
                <span style="color:#A64A29;font-weight:600;">AÇ</span>
              </a>
            </div>
          </aside>

          <div class="console-shortcuts">
            <div class="mono" style="font-size:0.66rem;color:var(--text-muted);">KLAVYE 0-9 ÇALIŞIR · HIZLI TESTLER:</div>
            <div class="preset-jump-grid">
              <button type="button" class="text-link" data-sim-digits="07">07 Kavşak</button>
              <button type="button" class="text-link" data-sim-digits="13">13 Günü Kapat</button>
              <button type="button" class="text-link" data-sim-digits="10">10 Masa</button>
              <button type="button" class="text-link" data-sim-digits="142">142 Özel</button>
              <button type="button" class="text-link" data-sim-digits="536">536 Üçlü</button>
              <button type="button" class="text-link" data-sim-digits="100" style="color:var(--text-muted);">100 Hata</button>
              <button type="button" class="text-link" data-sim-digits="998" style="color:var(--text-muted);">998 Kayıtsız</button>
            </div>
          </div>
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
        if (act === "go-home") {
          e.preventDefault();
          appApi.goHome();
        } else if (act === "reset-idle") {
          resetToIdle();
        } else if (act === "toggle-print-view") {
          state.printOnlyMode = !state.printOnlyMode;
          render();
        } else if (act === "toggle-fast") {
          state.fastDemo = !state.fastDemo;
          render();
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
