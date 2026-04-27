// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.drvernenoparstak.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.drvernenoparstak.com/","title_tag":"Psychoanalysis Chicago & Psychologist Uptown | Dr. Verne Noparstak","meta_description":"Psychoanalysis in Uptown Chicago with Dr. Verne Noparstak. Safe, experienced psychoanalytic psychotherapy for self-exploration and lasting emotional support."},{"page_url":"https://www.drvernenoparstak.com/blog","title_tag":"Psychoanalytic Psychotherapy Insights | Dr. Verne Noparstak","meta_description":"Read articles on psychoanalysis, psychoanalytic psychotherapy, and practical self-exploration therapy by Chicago psychologist Dr. Verne Noparstak."},{"page_url":"https://www.drvernenoparstak.com/book-online","title_tag":"Individual & Couples Therapy Chicago | Dr. Verne Noparstak","meta_description":"Book individual therapy, couples therapy, or group sessions in Uptown Chicago with psychologist Dr. Verne Noparstak for in-depth psychoanalytic treatment."},{"page_url":"https://www.drvernenoparstak.com/file-share","title_tag":"Secure File Share | Dr. Verne Noparstak Chicago","meta_description":"Securely share documents with Chicago psychologist Dr. Verne Noparstak. Safe file exchange to support ongoing psychoanalytic psychotherapy and treatment."},{"page_url":"https://www.drvernenoparstak.com/members","title_tag":"Member Resources | Dr. Verne Noparstak Chicago","meta_description":"Access member resources and account tools for patients of Chicago psychologist Dr. Verne Noparstak, supporting your ongoing psychoanalytic psychotherapy."},{"page_url":"https://www.drvernenoparstak.com/portfolio","title_tag":"Psychoanalysis Chicago Portfolio | Dr. Verne Noparstak","meta_description":"Explore Dr. Verne Noparstak’s professional portfolio and projects highlighting psychoanalysis, psychoanalytic psychotherapy, and mental health work in Chicago."},{"page_url":"https://www.drvernenoparstak.com/english-privacy-policy","title_tag":"Privacy Policy | Psychoanalytic Psychotherapy Chicago","meta_description":"Privacy policy for psychoanalysis and psychoanalytic psychotherapy with Chicago psychologist Dr. Verne Noparstak, ensuring confidentiality and patient rights."},{"page_url":"https://www.drvernenoparstak.com/post/finding-solid-ground-the-practicality-of-psychoanalytic-work","title_tag":"Psychoanalytic Psychotherapy in Practice | Dr. Verne Noparstak","meta_description":"Discover how psychoanalytic psychotherapy offers practical emotional support and self-exploration therapy for real life change with Dr. Verne Noparstak."},{"page_url":"https://www.drvernenoparstak.com/profile/3ac84637-644e-440f-ae8c-2d98ed60a13256213/profile","title_tag":"About Dr. Verne Noparstak | Psychoanalysis Chicago","meta_description":"Learn about Dr. Verne Noparstak, a Chicago psychologist specializing in psychoanalysis and psychoanalytic psychotherapy for deep self-exploration and growth."}],"keywords":["Psychoanalysis Chicago","Psychologist Uptown","Individual Therapy Chicago","Couples Therapy Chicago","Psychoanalytic Psychotherapy","Dr. Verne Noparstak","Mental Health Uptown","Emotional Support Chicago","Self-Exploration Therapy"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "PsychologicalCare",
  "@id": "https://www.drvernenoparstak.com/#psychologist",
  "name": "Dr. Verne Noparstak",
  "url": "https://www.drvernenoparstak.com/",
  "description": "Dr. Verne Noparstak is a prominent psychologist based in Uptown Chicago specializing in psychoanalysis for individuals spanning from teenagers to elderly adults. With over 30 years of experience, his practice provides a safe and nurturing environment for self-exploration.",
  "image": "https://static.wixstatic.com/media/492e32_4a6704cdac62430bb9b34fdd0dc058c8~mv2.jpg/v1/fill/w_410,h_272,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_3016_edited_edited.jpg",
  "telephone": "+1-847-404-1312",
  "email": "mailto:doctorvn1960@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1354 W Wilson Avenue",
    "addressLocality": "Chicago",
    "addressRegion": "IL",
    "postalCode": "60640",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 41.965,
    "longitude": -87.664
  },
  "areaServed": {
    "@type": "City",
    "name": "Chicago"
  },
  "sameAs": [],
  "founder": {
    "@type": "Person",
    "name": "Dr. Verne Noparstak"
  },
  "foundingLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1354 W Wilson Avenue",
      "addressLocality": "Chicago",
      "addressRegion": "IL",
      "postalCode": "60640",
      "addressCountry": "US"
    }
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Group Therapy",
      "price": "75",
      "priceCurrency": "USD",
      "url": "https://www.drvernenoparstak.com/book-online"
    },
    {
      "@type": "Offer",
      "name": "Couples Therapy",
      "price": "180",
      "priceCurrency": "USD",
      "url": "https://www.drvernenoparstak.com/book-online"
    },
    {
      "@type": "Offer",
      "name": "Individual Session",
      "price": "150",
      "priceCurrency": "USD",
      "url": "https://www.drvernenoparstak.com/book-online"
    }
  ],
  "hasPart": [
    {
      "@type": "Blog",
      "@id": "https://www.drvernenoparstak.com/blog",
      "name": "Blog | Verne Noparstak",
      "url": "https://www.drvernenoparstak.com/blog"
    },
    {
      "@type": "Service",
      "@id": "https://www.drvernenoparstak.com/book-online#services",
      "name": "Psychoanalytic psychotherapy services",
      "url": "https://www.drvernenoparstak.com/book-online",
      "provider": {
        "@type": "Person",
        "name": "Dr. Verne Noparstak"
      }
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
