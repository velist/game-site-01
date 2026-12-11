import { hasAdsenseScript } from "./ads.js";
import { crossOriginFrameOk } from "./frame-state.js";
import { isAdsensePublisherId, isAdSlotId, isGa4Id } from "./ids.js";
import SITE_CONFIG from "./site-config.js";

const EMBED_TIMEOUT_MS = 25000;

setupContactEmails();
setupFullscreen();
setupEmbed();
setupAds();
setupAnalytics();

function setupContactEmails() {
  const email = (SITE_CONFIG.contactEmail || "").trim();
  if (!email.includes("@")) return;
  for (const el of document.querySelectorAll("[data-contact-email]")) {
    el.textContent = email;
    const link = el.closest("a");
    if (link) link.href = `mailto:${email}`;
  }
}

function setupFullscreen() {
  const stage = document.getElementById("game-stage");
  const button = document.getElementById("fullscreen-button");
  if (!stage || !button) return;

  const setLabel = () => {
    const on = document.fullscreenElement === stage;
    button.textContent = on ? "Exit full screen" : "Full screen";
    button.setAttribute("aria-pressed", on ? "true" : "false");
  };

  button.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement === stage) {
        await document.exitFullscreen();
      } else {
        await stage.requestFullscreen();
      }
    } catch {
      const status = document.getElementById("frame-status");
      if (status) {
        status.textContent =
          "Full screen is not available in this browser. Use the fullscreen control inside the game, or open pet-the-cat.pages.dev.";
      }
    }
  });

  document.addEventListener("fullscreenchange", setLabel);
  setLabel();
}

function setupEmbed() {
  const frame = document.getElementById("game-frame");
  const fallback = document.getElementById("game-fallback");
  const status = document.getElementById("frame-status");
  if (!frame || !fallback) return;

  let succeeded = false;

  const apply = (ok) => {
    if (ok) {
      succeeded = true;
      fallback.hidden = true;
      frame.hidden = false;
      return;
    }
    if (succeeded) return;
    fallback.hidden = false;
    frame.hidden = true;
    if (status) {
      status.textContent =
        "The embedded game did not load. Use the Play on pet-the-cat.pages.dev link.";
    }
  };

  const inspect = (fromLoad) => {
    const ok = crossOriginFrameOk(() => frame.contentWindow.location.href);
    if (ok || fromLoad) apply(ok);
  };

  inspect(false);
  frame.addEventListener("load", () => inspect(true));
  frame.addEventListener("error", () => apply(false));
  window.setTimeout(() => {
    if (!succeeded) apply(false);
  }, EMBED_TIMEOUT_MS);
}

function setupAds() {
  const client = (SITE_CONFIG.adsensePublisherId || "").trim();
  if (!isAdsensePublisherId(client)) return;

  const slots = SITE_CONFIG.adSlots || {};
  const units = [];

  for (const el of document.querySelectorAll("[data-ad-slot]")) {
    if (el.closest(".stage")) continue;
    const key = el.getAttribute("data-ad-slot") || "";
    const slot = String(slots[key] || "").trim();
    if (!isAdSlotId(slot)) continue;
    const holder = el.querySelector(".ad-unit");
    if (!holder) continue;

    const ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.setAttribute("data-ad-client", client);
    ins.setAttribute("data-ad-slot", slot);
    ins.setAttribute("data-ad-format", "auto");
    ins.setAttribute("data-full-width-responsive", "true");
    holder.replaceChildren(ins);
    el.hidden = false;
    units.push(ins);
  }

  if (!units.length) return;

  const pushSlots = () => {
    for (const _ins of units) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        console.warn("AdSense slot was not filled.", error);
      }
    }
  };

  const sources = [...document.querySelectorAll("script[src]")].map(
    (script) => script.getAttribute("src") || "",
  );
  // The head of every page already includes the AdSense loader. Do not add it again.
  if (hasAdsenseScript(sources, client)) {
    pushSlots();
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
  script.crossOrigin = "anonymous";
  script.addEventListener("load", pushSlots);
  document.head.appendChild(script);
}

function setupAnalytics() {
  const id = (SITE_CONFIG.ga4MeasurementId || "").trim();
  if (!isGa4Id(id)) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
}
