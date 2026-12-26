const businessName = "Sheila Jonck’s Designer Cakes";
export const siteUrl = "https://ruans-web-design.github.io/sheila-joncks-designer-cakes/";

export const pageSeo = {
  "/": {
    title: `${businessName} | Custom Cakes in George`,
    description: "Order a custom cake from Sheila Jonck in George, Western Cape. Explore designs for birthdays, matric farewells and milestones, or enquire on WhatsApp.",
  },
  "/about": {
    title: `Meet Sheila, Cake Designer in George | ${businessName}`,
    description: "Meet Sheila Jonck, who founded her custom cake business in George in 2000. See examples of her designs and learn how to enquire, get a quote and arrange delivery or collection.",
  },
  "/gallery": {
    title: `Custom Cake Gallery | ${businessName}`,
    description: "Browse Sheila Jonck’s cake portfolio in George, including woodland and character cakes, milestone birthdays, baptism cakes and floral tiers.",
  },
  "/testimonials": {
    title: `Customer Reviews | ${businessName}`,
    description: "Find public reviews of Sheila Jonck’s Designer Cakes in George on Google and Facebook, or share feedback about a cake you ordered.",
  },
  "/privacy": {
    title: `Privacy Policy | ${businessName}`,
    description: "Learn how Sheila Jonck’s Designer Cakes handles optional website analytics and cake enquiries, and change your analytics preference.",
  },
  "/contact": {
    title: `Contact and Cake Enquiries | ${businessName}`,
    description: "Ask Sheila Jonck about availability and a quote for a custom cake. Get in touch on WhatsApp or by phone to arrange delivery or collection.",
  },
};

const notFound = {
  title: `Page Not Found | ${businessName}`,
  description: "This page could not be found. Return to Sheila Jonck’s Designer Cakes to browse cake designs or get in touch.",
};

const image = new URL("images/gold.webp", siteUrl).href;
const founder = {
  "@type": "Person",
  "@id": `${siteUrl}#sheila-jonck`,
  name: "Sheila Jonck",
  jobTitle: "Cake designer",
  url: canonicalUrl("/about"),
  worksFor: { "@id": `${siteUrl}#bakery` },
};
const bakery = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": `${siteUrl}#bakery`,
  name: businessName,
  url: siteUrl,
  image,
  logo: new URL("images/sheila-logo.webp", siteUrl).href,
  telephone: "+27 84 384 9297",
  foundingDate: "2000",
  founder,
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

const about = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: canonicalUrl("/about"),
  name: pageSeo["/about"].title,
  description: pageSeo["/about"].description,
  mainEntity: founder,
  about: { "@id": bakery["@id"] },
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
  const structuredData = route === "/" ? bakery : route === "/about" ? about : null;
  return {
    title,
    canonical,
    schema: structuredData ? JSON.stringify(structuredData).replace(/</g, "\\u003c") : null,
    meta: [
      ["name", "description", description],
      ["name", "robots", page ? "index, follow" : "noindex, follow"],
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
