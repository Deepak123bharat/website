import { certificates, profile, projects, recommendation } from "./constants";

export function siteMeasurementId() {
  const id = (process.env.REACT_APP_GA_MEASUREMENT_ID ?? "G-3V444C5QDG").trim();
  if (process.env.NODE_ENV !== "production" || typeof window === "undefined") return null;
  if (!["www.deepakrathore.online", "deepakrathore.online"].includes(window.location.hostname)) return null;
  return /^G-[A-Z0-9]+$/.test(id) ? id : null;
}

let enabled = false;
let initialized = false;

function gtag() {
  window.dataLayer.push(arguments);
}

export function track(name, parameters = {}) {
  if (enabled) gtag("event", name, parameters);
}

function pageLocation() {
  // Keep campaign attribution without forwarding arbitrary query strings or hashes.
  const page = new URL("/", window.location.origin);
  const query = new URLSearchParams(window.location.search);
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    const value = query.get(key);
    if (value && /^[\w .-]{1,80}$/.test(value)) page.searchParams.set(key, value);
  }
  return page.href;
}

export function setAnalyticsConsent(id, allowed) {
  if (!id || enabled === allowed) return;
  enabled = allowed;
  window[`ga-disable-${id}`] = !allowed;
  if (initialized) {
    gtag("consent", "update", { analytics_storage: allowed ? "granted" : "denied" });
    if (!allowed) {
      for (const name of ["_ga", "_ga_" + id.slice(2)]) {
        document.cookie = `${name}=; Max-Age=0; Path=/`;
      }
    }
    return;
  }

  // Basic consent mode. No Google script or event queue exists before opt-in.
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: "none",
    page_location: pageLocation(),
    page_referrer: document.referrer ? new URL(document.referrer).origin : "",
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(tag);
}

function trackLink(event) {
  const link = event.target.closest?.("a[href]");
  if (!link) return;
  const { href, protocol } = link;
  const section = link.closest("section[id]")?.id || "guide";
  const details = { section_name: section };
  if (protocol === "mailto:") return track("email_click", details);
  if (protocol === "tel:") return track("phone_click", details);
  if (href === profile.resume) return track("resume_click", details);
  if (href === profile.github) return track("github_click", details);
  if (href === profile.linkedin) return track("linkedin_click", details);
  if (href === recommendation.href) return track("reference_click", details);
  const certificate = certificates.find(item => item.href === href);
  if (certificate) return track("certificate_click", { ...details, certificate_name: certificate.title });
  const project = projects.find(item => [item.projectLink, item.contributionLink, item.codeLink].includes(href));
  if (project) track("project_view", { project_name: project.title, link_type: href === project.projectLink ? "site" : "code" });
}

export function observePortfolio() {
  const milestones = [25, 50, 75, 90, 100];
  function onScroll() {
    const height = document.documentElement.scrollHeight;
    if (!height || window.scrollY <= 0) return;
    const depth = (window.scrollY + window.innerHeight + 1) * 100 / height;
    while (milestones.length && depth >= milestones[0]) {
      track("scroll_depth", { percent_scrolled: milestones.shift() });
    }
  }
  let observer;
  if (window.IntersectionObserver) {
    observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        track("section_view", { section_name: target.id });
        observer.unobserve(target);
      }
    });
    document.querySelectorAll("main > section[id]").forEach(section => observer.observe(section));
  }
  document.addEventListener("click", trackLink, true);
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    observer?.disconnect();
    document.removeEventListener("click", trackLink, true);
    window.removeEventListener("scroll", onScroll);
  };
}
