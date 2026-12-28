const businessName = "Sheila Jonck’s Designer Cakes";
export const siteUrl = "https://gardenroutedigital.github.io/sheila-joncks-designer-cakes/";

export const pageSeo = {
  "/": {
    title: "Custom Cakes in George, Western Cape | Sheila Jonck",
    description: "Sheila Jonck makes custom cakes in George, Western Cape, for birthdays, matric farewells and other celebrations. Browse her designs or enquire on WhatsApp.",
  },
  "/about": {
    title: "Cake Designer in George | Meet Sheila Jonck",
    description: "Meet Sheila Jonck, a cake designer in George since 2000. See how she turns your ideas into themed children’s cakes, floral tiers and milestone cakes.",
  },
  "/gallery": {
    title: "Birthday Cake Designs & Gallery | Sheila Jonck, George",
    description: "Browse birthday cake designs by Sheila Jonck in George, from kids’ character cakes to 21st and 40th birthday cakes. See baptism cakes and floral tiers too.",
  },
  "/testimonials": {
    title: "Sheila Jonck Cake Reviews | Google & Facebook",
    description: "Find customer reviews of Sheila Jonck’s Designer Cakes in George on Google and Facebook. Already ordered a cake? Share an honest review of your experience.",
  },
  "/privacy": {
    title: `Privacy Policy | ${businessName}`,
    description: "Read Sheila Jonck’s website privacy policy. Learn how optional analytics work, what happens when you start a WhatsApp cake enquiry, and how to change your settings.",
  },
  "/contact": {
    title: "Custom Cake Quote in George | Contact Sheila Jonck",
    description: "Request a custom cake quote from Sheila Jonck in George. Share your date, guest count and design on WhatsApp, and ask about delivery or collection.",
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
