/**
 * AGORA Demlik & Demlik Nokta - Ana Yönlendirici ve Saat 16.00+ Tema Denetleyicisi
 * GitHub Pages alt klasör (/<depo>/) ve kök dizin (/) dağıtımlarıyla tam uyumludur.
 * Desteklenen tüm giriş biçimleri:
 * - "./" veya "#/"                    -> Mobil QR Deneyimi
 * - "./01" .. "./15", "./101" .. "./999" -> Doğrudan ilgili harmanın Dem Kartı
 * - "#/dem/07", "#07", "?k=07"        -> Doğrudan ilgili harmanın Dem Kartı
 * - "#/otomat", "./otomat"            -> 26,4 x 54,8 mm Makine Ekranı (isteğe bağlı ?kod=07 ile)
 */

import { CONFIG, isNaturalEveningHour } from "./store.js";
import { createMobileController } from "./view-mobile.js";
import { createOtomatController } from "./view-otomat.js";

// app.js her zaman <base>/js/app.js konumundan yüklendiği için ".." depo kök yolunu ("/" veya "/agora/") verir
const BASE_PATH = new URL("..", import.meta.url).pathname.replace(/\/?$/, "/");
const BASE_PREFIX = BASE_PATH === "/" ? "" : BASE_PATH.slice(0, -1);

const rootEl = document.getElementById("app-root");
const btnEveningToggle = document.getElementById("btn-evening-toggle");
const eveningLabelEl = document.getElementById("evening-toggle-label");
const btnRouteSwitch = document.getElementById("btn-route-switch");
const metaThemeColor = document.getElementById("meta-theme-color");

let eveningActive = isNaturalEveningHour();
let currentViewName = null;

function applyThemeToDOM() {
  const theme = eveningActive ? "evening" : "day";
  document.documentElement.setAttribute("data-theme", theme);
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", eveningActive ? CONFIG.palette.evening.bg : CONFIG.palette.day.bg);
  }
  if (btnEveningToggle) {
    btnEveningToggle.setAttribute("aria-pressed", String(eveningActive));
  }
  if (eveningLabelEl) {
    eveningLabelEl.textContent = eveningActive ? "16.00+ Açık" : CONFIG.evening_mode.override_label;
  }
}

function getRepoSubpath() {
  let p = window.location.pathname || "/";
  if (BASE_PREFIX && p.toLowerCase().startsWith(BASE_PREFIX.toLowerCase())) {
    p = p.slice(BASE_PREFIX.length) || "/";
  }
  p = p.replace(/\/index\.html$/i, "").replace(/\/+$/, "") || "/";
  return p.startsWith("/") ? p : `/${p}`;
}

function parseCurrentRoute() {
  const subpath = getRepoSubpath();
  const searchParams = new URLSearchParams(window.location.search || "");
  const rawHash = (window.location.hash || "").trim();

  // 1) Otomat rotası: "#/otomat", "#/otomat?kod=07", "<base>/otomat"
  if (/^#\/otomat/i.test(rawHash) || /^\/otomat$/i.test(subpath)) {
    let preloadCode = searchParams.get("kod") || searchParams.get("k") || null;
    const qIdx = rawHash.indexOf("?");
    if (qIdx !== -1) {
      const hashParams = new URLSearchParams(rawHash.slice(qIdx + 1));
      preloadCode = hashParams.get("kod") || hashParams.get("k") || preloadCode;
    }
    return { view: "otomat", code: preloadCode };
  }

  // 2) Depo altı kısa yol: "<base>/01" - "<base>/15" veya "<base>/101" - "<base>/999"
  const pathCodeMatch = subpath.match(/^\/(\d{1,3})$/);
  if (pathCodeMatch) {
    return { view: "mobile", code: pathCodeMatch[1] };
  }

  // 3) Hash tabanlı Dem Kodu: "#/dem/07", "#/07", "#07"
  const hashDemMatch = rawHash.match(/^#\/?(?:dem\/)?(\d{1,3})$/i);
  if (hashDemMatch) {
    return { view: "mobile", code: hashDemMatch[1] };
  }

  // 4) Sorgu parametresi: "?k=07" veya "?kod=07"
  const queryCode = searchParams.get("k") || searchParams.get("kod");
  if (queryCode && /^\d{1,3}$/.test(queryCode.trim())) {
    return { view: "mobile", code: queryCode.trim() };
  }

  return { view: "mobile", code: null };
}

const appApi = {
  basePath: BASE_PATH,
  isEveningMode() {
    return eveningActive;
  },
  syncHashForItem(code) {
    if (!code) return;
    const padded = String(code).length <= 2 ? String(code).padStart(2, "0") : String(code);
    if (getRepoSubpath() === `/${padded}`) return;
    const newHash = `#/dem/${padded}`;
    if (window.location.hash !== newHash) {
      history.replaceState(null, "", `${BASE_PATH}${window.location.search}${newHash}`);
    }
  },
  clearItemUrlToHome() {
    history.pushState(null, "", BASE_PATH);
  },
  goHome() {
    history.pushState(null, "", BASE_PATH);
    dispatchRoute();
  }
};

const mobileCtrl = createMobileController(rootEl, appApi);
const otomatCtrl = createOtomatController(rootEl, appApi);

function dispatchRoute() {
  const route = parseCurrentRoute();

  if (btnRouteSwitch) {
    if (route.view === "otomat") {
      btnRouteSwitch.textContent = "Mobil QR Deneyimi";
      btnRouteSwitch.setAttribute("href", "./");
      btnRouteSwitch.setAttribute("data-target", "home");
    } else {
      btnRouteSwitch.textContent = "Otomat Ekranı";
      btnRouteSwitch.setAttribute("href", "#/otomat");
      btnRouteSwitch.setAttribute("data-target", "otomat");
    }
  }

  if (route.view === "otomat") {
    if (currentViewName === "mobile") mobileCtrl.unmount();
    currentViewName = "otomat";
    otomatCtrl.mount(route.code);
  } else {
    if (currentViewName === "otomat") otomatCtrl.unmount();
    currentViewName = "mobile";
    mobileCtrl.mount(route.code);
  }
}

if (btnEveningToggle) {
  btnEveningToggle.addEventListener("click", () => {
    eveningActive = !eveningActive;
    applyThemeToDOM();
    if (currentViewName === "otomat") otomatCtrl.onThemeChanged();
    else mobileCtrl.onThemeChanged();
  });
}

document.querySelectorAll("[data-nav]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const navType = link.getAttribute("data-nav");
    if (navType === "home") {
      history.pushState(null, "", BASE_PATH);
      dispatchRoute();
    } else if (navType === "route-switch") {
      const target = link.getAttribute("data-target");
      if (target === "home") {
        history.pushState(null, "", BASE_PATH);
      } else {
        history.pushState(null, "", `${BASE_PATH}#/otomat`);
      }
      dispatchRoute();
    }
  });
});

window.addEventListener("hashchange", dispatchRoute);
window.addEventListener("popstate", dispatchRoute);

applyThemeToDOM();
dispatchRoute();
