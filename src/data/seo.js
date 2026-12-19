import { contactDetails } from "./site.js";

export const SITE_URL = "https://mondienterprises.com";

export const SEO_PAGES = {
  home: {
    path: "/",
    title: "Mondi Nigeria Enterprises | Oil & Gas, Construction & Procurement",
    description:
      "Mondi Nigeria Enterprises delivers oil and gas supply, construction, and procurement services to corporate and government clients across Nigeria.",
  },
  about: {
    path: "/about",
    title: "About Mondi Nigeria Enterprises | Established 1992",
    description:
      "Learn about Mondi Nigeria Enterprises, an indigenous company established in 1992 with experience in oil and gas, construction, and procurement.",
  },
  services: {
    path: "/services",
    title: "Mondi Nigeria Services | Oil & Gas, Construction & Procurement",
    description:
      "Explore Mondi Nigeria Enterprises' oil and gas supply, civil and building construction, and procurement services for organizations across Nigeria.",
  },
  contact: {
    path: "/contact",
    title: "Contact Mondi Nigeria Enterprises | Nigeria",
    description:
      "Contact Mondi Nigeria Enterprises about oil and gas supply, construction, or procurement requirements across Nigeria.",
  },
};

const [addressLocality, addressCountry] = contactDetails.location
  .split(",")
  .map((part) => part.trim());

const organization = {
  "@type": "Organization",
  name: "Mondi Nigeria Enterprises",
  legalName: "Mondi Nigeria Enterprises",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/mondi-logo.png`,
  description: SEO_PAGES.home.description,
  foundingDate: "1992",
  telephone: contactDetails.phone,
  email: contactDetails.email,
  address: {
    "@type": "PostalAddress",
    addressLocality,
    addressCountry: {
      "@type": "Country",
      name: addressCountry,
    },
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "business enquiries",
    telephone: contactDetails.phone,
    email: contactDetails.email,
    availableLanguage: ["English"],
    areaServed: "NG",
  },
  areaServed: {
    "@type": "Country",
    name: "Nigeria",
  },
  knowsAbout: [
    "Oil and gas product supply",
    "Construction",
    "Procurement and supply",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Mondi Nigeria Enterprises",
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

export function renderSeoHead(pageKey) {
  const page = SEO_PAGES[pageKey];
  const canonical = new URL(page.path, SITE_URL).href;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { ...organization, "@id": `${SITE_URL}/#organization` },
      website,
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
  const structuredData = JSON.stringify(graph).replace(/</g, "\\u003c");

  return [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Mondi Nigeria Enterprises" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${SITE_URL}/mondi-logo.png" />`,
    '<meta name="twitter:card" content="summary" />',
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/mondi-logo.png" />`,
    `<script type="application/ld+json" data-site-schema="true">${structuredData}</script>`,
  ].join("\n    ");
}

export function applySeoMetadata(pageKey) {
  const page = SEO_PAGES[pageKey];
  const canonical = new URL(page.path, SITE_URL).href;
  document.title = page.title;

  const updateMeta = (selector, attribute, value, createAttributes = {}) => {
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement("meta");
      Object.entries(createAttributes).forEach(([key, item]) =>
        element.setAttribute(key, item),
      );
      document.head.appendChild(element);
    }
    element.setAttribute(attribute, value);
  };

  updateMeta('meta[name="description"]', "content", page.description, {
    name: "description",
  });
  updateMeta('meta[property="og:title"]', "content", page.title, {
    property: "og:title",
  });
  updateMeta('meta[property="og:description"]', "content", page.description, {
    property: "og:description",
  });
  updateMeta('meta[property="og:url"]', "content", canonical, {
    property: "og:url",
  });
  updateMeta('meta[name="twitter:title"]', "content", page.title, {
    name: "twitter:title",
  });
  updateMeta('meta[name="twitter:description"]', "content", page.description, {
    name: "twitter:description",
  });

  let canonicalLink = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonical;

  let schema = document.head.querySelector(
    'script[type="application/ld+json"][data-site-schema]',
  );
  if (!schema) {
    schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.dataset.siteSchema = "true";
    document.head.appendChild(schema);
  }
  const block = renderSeoHead(pageKey).match(
    /<script type="application\/ld\+json" data-site-schema="true">([\s\S]*?)<\/script>/,
  );
  schema.textContent = block[1];
}
