const businessName = "Sheila Jonck’s Designer Cakes";
export const siteUrl = "https://ruans-web-design.github.io/sheila-joncks-designer-cakes/";

export const pageSeo = {
  "/": {
    title: `${businessName} | Custom Cakes in George`,
    description: "Order a custom cake from Sheila Jonck in George, Western Cape. Explore designs for birthdays, matric farewells and milestones, or enquire on WhatsApp.",
  },
  "/about": {
    title: `Meet Sheila, Cake Designer in George | ${businessName}`,
    description: "Meet Sheila Jonck, a cake designer in George, Western Cape, and learn how she turns your theme, colours or favourite character into a custom cake.",
  },
  "/gallery": {
    title: `Custom Cake Gallery | ${businessName}`,
    description: "Browse Sheila Jonck’s custom cake designs in George, from colourful kids’ birthday cakes to elegant milestone and celebration cakes.",
  },
  "/testimonials": {
    title: `Customer Reviews | ${businessName}`,
    description: "Find public reviews of Sheila Jonck’s Designer Cakes in George on Google and Facebook, or share feedback about a cake you ordered.",
  },
  "/contact": {
    title: `Contact and Cake Enquiries | ${businessName}`,
    description: "Ask Sheila Jonck about availability and a quote for a custom cake. Get in touch on WhatsApp or by phone and arrange collection in George.",
  },
};

const notFound = {
  title: `Page Not Found | ${businessName}`,
  description: "This page could not be found. Return to Sheila Jonck’s Designer Cakes to browse cake designs or get in touch.",
};

const image = new URL("images/gold.webp", siteUrl).href;
const bakery = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": `${siteUrl}#bakery`,
  name: businessName,
  url: siteUrl,
  image,
  telephone: "+27 84 384 9297",
  address: {
    "@type": "PostalAddress",
    streetAddress: "140 Merriman Street, Eastern Ext",
    addressLocality: "George",
    addressRegion: "Western Cape",
    postalCode: "6529",
    addressCountry: "ZA",
  },
  hasMap: "https://www.google.com/maps?cid=6274613242422610487",
  sameAs: ["https://www.facebook.com/shielajonck/"],
};

export function canonicalUrl(path: string) {
  return path === "/" ? siteUrl : new URL(`${path.slice(1)}/`, siteUrl).href;
}

export function normalizeRoute(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export function getSeo(path: string) {
  const route = normalizeRoute(path);
  const page = Object.prototype.hasOwnProperty.call(pageSeo, route) ? pageSeo[route as keyof typeof pageSeo] : null;
  const { title, description } = page ?? notFound;
  const canonical = page ? canonicalUrl(route) : null;
  return {
    title,
    canonical,
    schema: route === "/" ? JSON.stringify(bakery).replace(/</g, "\\u003c") : null,
    meta: [
      ["name", "description", description],
      ["name", "robots", page ? null : "noindex"],
      ["property", "og:type", "website"],
      ["property", "og:site_name", businessName],
      ["property", "og:locale", "en_ZA"],
      ["property", "og:title", title],
      ["property", "og:description", description],
      ["property", "og:url", canonical],
      ["property", "og:image", image],
      ["property", "og:image:alt", "Gold and white 40th birthday cake designed by Sheila Jonck"],
      ["name", "twitter:card", "summary_large_image"],
    ] as const,
  };
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function withSeo(html: string, path: string) {
  const { title, canonical, schema, meta } = getSeo(path);
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    ...meta.flatMap(([attribute, key, value]) => value === null ? [] : [
      `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`,
    ]),
    ...(canonical ? [`<link rel="canonical" href="${escapeHtml(canonical)}" />`] : []),
    ...(schema ? [`<script type="application/ld+json" id="bakery-schema">${schema}</script>`] : []),
  ];
  const region = /<!-- site-seo:start -->[\s\S]*?<!-- site-seo:end -->/;
  if (!region.test(html)) throw new Error("Missing site SEO markers in HTML template");
  return html.replace(region, () => ["<!-- site-seo:start -->", ...tags, "<!-- site-seo:end -->"].join("\n\t\t"));
}
