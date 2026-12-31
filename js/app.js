/**
 * AGORA Demlik & Demlik Nokta - Ana Yönlendirici ve Oturum Boyu Kalıcı 16.00+ Tema Yöneticisi
 * GitHub Pages alt klasör (/<depo>/) ve kök dizin (/) dağıtımlarıyla tam uyumludur.
 */

import { CONFIG, isNaturalEveningHour } from "./store.js?v=3";
import { createMobileController } from "./view-mobile.js?v=3";
import { createOtomatController } from "./view-otomat.js?v=3";

const BASE_PATH = new URL("..", import.meta.url).pathname.replace(/\/?$/, "/");
const BASE_PREFIX = BASE_PATH === "/" ? "" : BASE_PATH.slice(0, -1);
const THEME_SESSION_KEY = "agora_theme_session_v1";

const siteShell = document.getElementById("site-shell");
const rootEl = document.getElementById("app-root");
const btnEveningToggle = document.getElementById("btn-evening-toggle");
const eveningLabelEl = document.getElementById("evening-toggle-label");
const btnRouteSwitch = document.getElementById("btn-route-switch");
const bottomNav = document.getElementById("bottom-nav");
const metaThemeColor = document.getElementById("meta-theme-color");

function readInitialEveningState() {
  try {
    const saved = sessionStorage.getItem(THEME_SESSION_KEY);
    if (saved === "evening") return true;
    if (saved === "day") return false;
  } catch {
    // sessionStorage erişilemiyorsa saat kuralına düş
  }
  return isNaturalEveningHour();
}

let eveningActive = readInitialEveningState();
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
    eveningLabelEl.textContent = eveningActive ? "16.00+" : "Gündüz";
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

  if (/^#\/otomat/i.test(rawHash) || /^\/otomat$/i.test(subpath)) {
    let preloadCode = searchParams.get("kod") || searchParams.get("k") || null;
    const qIdx = rawHash.indexOf("?");
    if (qIdx !== -1) {
      const hashParams = new URLSearchParams(rawHash.slice(qIdx + 1));
      preloadCode = hashParams.get("kod") || hashParams.get("k") || preloadCode;
    }
    return { view: "otomat", code: preloadCode };
  }

  const pathCodeMatch = subpath.match(/^\/(\d{1,3})$/);
  if (pathCodeMatch) {
    return { view: "mobile", code: pathCodeMatch[1] };
  }

  const hashDemMatch = rawHash.match(/^#\/?(?:dem\/)?(\d{1,3})$/i);
  if (hashDemMatch) {
    return { view: "mobile", code: hashDemMatch[1] };
  }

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
  setChromeState({ heroBleed = false, activeTab = "kapilar", showBottomNav = true } = {}) {
    if (siteShell) {
      siteShell.setAttribute("data-hero-bleed", heroBleed ? "true" : "false");
    }
    if (bottomNav) {
      bottomNav.classList.toggle("is-hidden", !showBottomNav);
      bottomNav.querySelectorAll("[data-bnav]").forEach((btn) => {
        const isCurrent = btn.getAttribute("data-bnav") === activeTab;
        if (isCurrent) btn.setAttribute("aria-current", "page");
        else btn.removeAttribute("aria-current");
      });
    }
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
      btnRouteSwitch.textContent = "Vitrin";
      btnRouteSwitch.setAttribute("href", "./");
      btnRouteSwitch.setAttribute("data-target", "home");
    } else {
      btnRouteSwitch.textContent = "Otomat";
      btnRouteSwitch.setAttribute("href", "#/otomat");
      btnRouteSwitch.setAttribute("data-target", "otomat");
    }
  }

  if (route.view === "otomat") {
    if (currentViewName === "mobile") mobileCtrl.unmount();
    currentViewName = "otomat";
    appApi.setChromeState({ heroBleed: false, showBottomNav: false });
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
    try {
      sessionStorage.setItem(THEME_SESSION_KEY, eveningActive ? "evening" : "day");
    } catch {
      // ignore
    }
    applyThemeToDOM();
    if (currentViewName === "otomat") otomatCtrl.onThemeChanged();
    else mobileCtrl.onThemeChanged();
  });
}

if (bottomNav) {
  bottomNav.querySelectorAll("[data-bnav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-bnav");
      if (currentViewName !== "mobile") {
        history.pushState(null, "", BASE_PATH);
        dispatchRoute();
      }
      mobileCtrl.switchTab(targetTab);
    });
  });
}

document.querySelectorAll("[data-nav]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const navType = link.getAttribute("data-nav");
    if (navType === "home") {
      history.pushState(null, "", BASE_PATH);
      if (currentViewName === "mobile") {
        mobileCtrl.resetToHomeVitrin();
      } else {
        dispatchRoute();
      }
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
