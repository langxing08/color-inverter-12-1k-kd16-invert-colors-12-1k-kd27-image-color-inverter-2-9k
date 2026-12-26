"use client";
// Loads the owner's analytics tags (lib/site-config.json → analyticsTags,
// kept current by Shipsite) on production builds only. Renders nothing: in a
// single effect it reads the config and appends each configured tag's script
// to document.head, guarded on its key, never duplicated on re-mount.
import { useEffect } from "react";
import { siteConfig, type SiteConfig } from "../lib/site-config";

type Tags = NonNullable<SiteConfig["analyticsTags"]>;

function appendScript(src: string, attrs: Record<string, string>, marker: string): void {
  if (document.head.querySelector(`script[data-shipsite-analytics="${marker}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  s.setAttribute("data-shipsite-analytics", marker);
  for (const [name, value] of Object.entries(attrs)) s.setAttribute(name, value);
  document.head.appendChild(s);
}

export function AnalyticsTags(): null {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;
    const tags = siteConfig.analyticsTags as Tags | undefined;
    if (!tags) return;
    const w = window as any;
    if (typeof tags.ga4 === "string" && tags.ga4) {
      w.dataLayer = w.dataLayer || [];
      if (typeof w.gtag !== "function") {
        w.gtag = function () { w.dataLayer.push(arguments); };
      }
      w.gtag("js", new Date());
      w.gtag("config", tags.ga4);
      appendScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tags.ga4)}`, {}, "ga4");
    }
    if (typeof tags.gtm === "string" && tags.gtm) {
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      appendScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tags.gtm)}`, {}, "gtm");
    }
    if (typeof tags.clarity === "string" && tags.clarity) {
      if (typeof w.clarity !== "function") {
        w.clarity = function (...args: unknown[]) { (w.clarity.q = w.clarity.q || []).push(args); };
      }
      appendScript(`https://www.clarity.ms/tag/${encodeURIComponent(tags.clarity)}`, {}, "clarity");
    }
    if (typeof tags.cloudflare === "string" && tags.cloudflare) {
      if (!document.head.querySelector('script[data-shipsite-analytics="cloudflare"]')) {
        const s = document.createElement("script");
        s.src = "https://static.cloudflareinsights.com/beacon.min.js";
        s.defer = true;
        s.setAttribute("data-cf-beacon", JSON.stringify({ token: tags.cloudflare }));
        s.setAttribute("data-shipsite-analytics", "cloudflare");
        document.head.appendChild(s);
      }
    }
    if (
      tags.plausible &&
      typeof tags.plausible.src === "string" && tags.plausible.src &&
      typeof tags.plausible.domain === "string" && tags.plausible.domain
    ) {
      try {
        // The config owns the URL; only a real https script src is appended.
        if (new URL(tags.plausible.src).protocol === "https:") {
          appendScript(tags.plausible.src, { "data-domain": tags.plausible.domain }, "plausible");
        }
      } catch { /* invalid URL: skip */ }
    }
  }, []);
  return null;
}
