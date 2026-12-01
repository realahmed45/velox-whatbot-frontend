/**
 * Seo — per-page head tags for the SPA (no dependencies).
 *
 * Sets <title>, meta description, canonical, Open Graph and Twitter tags for
 * the current page, and optionally one JSON-LD block (#seo-jsonld). Tags are
 * updated in place (created once if missing) so navigating between pages
 * always leaves the head describing the page on screen. On unmount only the
 * JSON-LD is removed — the next page sets its own title/description.
 *
 * Props: title, description, path (defaults to location.pathname),
 *        image (default /logo.png?v=9), jsonLd (object or array), noindex.
 */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://www.botlify.site";
const DEFAULT_IMAGE = "/logo.png?v=9";

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function Seo({ title, description, path, image = DEFAULT_IMAGE, jsonLd, noindex = false }) {
  const location = useLocation();
  const p = path ?? location.pathname;
  const url = `${SITE_URL}${p === "/" ? "/" : p.replace(/\/$/, "")}`;
  const img = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    if (title) document.title = title;
    if (description) setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    setCanonical(url);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Botlify");
    if (title) setMeta("property", "og:title", title);
    if (description) setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", img);
    setMeta("name", "twitter:card", "summary_large_image");
    if (title) setMeta("name", "twitter:title", title);
    if (description) setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", img);

    let script = null;
    if (ld) {
      script = document.getElementById("seo-jsonld");
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "seo-jsonld";
        document.head.appendChild(script);
      }
      script.textContent = ld;
    }
    return () => {
      const s = document.getElementById("seo-jsonld");
      if (s) s.remove();
    };
  }, [title, description, url, img, ld, noindex]);

  return null;
}

/** Organization + SoftwareApplication JSON-LD for the homepage. */
export const HOME_JSONLD = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Botlify",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: "contactus@botlify.site",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Botlify",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "The AI channel manager for hotels: syncs rooms, rates and availability across Booking.com, Airbnb, Trip.com and Expedia, and answers every guest message inside those inboxes 24/7.",
    offers: [
      { "@type": "Offer", name: "Starter", price: "49", priceCurrency: "USD", description: "Up to 10 rooms, 2 booking channels, billed monthly" },
      { "@type": "Offer", name: "Pro", price: "89", priceCurrency: "USD", description: "Up to 30 rooms, all 4 booking channels, billed monthly" },
      { "@type": "Offer", name: "Business", price: "139", priceCurrency: "USD", description: "Up to 60 rooms, all 4 booking channels, billed monthly" },
    ],
  },
];
