import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  MapPin,
  MessageSquareQuote,
  Menu,
  X,
} from "lucide-react";
import { FaWhatsapp, FaFacebookF } from "react-icons/fa";
import { Link, useLocation } from "wouter";
import { applyPageSeo } from "../lib/apply-page-seo";
import { normalizeRoute } from "../lib/site-seo";
import { AnalyticsConsent, openAnalyticsSettings } from "./analytics-consent";

export const facebook = "https://www.facebook.com/shielajonck/";
export const reviews = `${facebook}reviews/`;
export const listing = "https://www.google.com/maps?cid=6274613242422610487";
export const writeReview =
  "https://search.google.com/local/writereview?placeid=ChIJ00mehE4F1h0RN8qP6X_nE1c";
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=140+Merriman+Street%2C+George%2C+6529%2C+South+Africa";
export const phone = "+27 84 384 9297";
export const call = "tel:+27843849297";
export const whatsapp = (message = "Hi Sheila! I’d like to enquire about a custom cake.") =>
  `https://wa.me/27843849297?text=${encodeURIComponent(message)}`;
export const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["Testimonials", "/testimonials"],
  ["Contact", "/contact"],
] as const;
export const portfolio = {
  teddyBaptism: {
    id: "teddy-baptism",
    title: "Teddy bear baptism cake",
    cat: "Celebrations",
    alt: "White and pale blue baptism cake with a teddy bear, tiny stars and a cross",
  },
  purpleFloral: {
    id: "purple-floral",
    title: "Lilac lilies",
    cat: "Celebrations",
    alt: "Lilac cake with purple lilies and a figure in a ruffled dress",
  },
  butterfly21st: {
    id: "butterfly-21st",
    title: "Butterfly 21st birthday",
    cat: "Milestones",
    alt: "Two-tier white and gold 21st birthday cake with blue and purple butterflies",
  },
  greenFortieth: {
    id: "green-fortieth",
    title: "Green and gold 40th",
    cat: "Milestones",
    alt: "Green and white 40th birthday cake with metallic green spheres and gold details",
  },
  bluePiped: {
    id: "blue-piped-cake",
    title: "Blue cake with piped swags",
    cat: "Celebrations",
    alt: "Pale blue rectangular cake with white piped swags and yellow flowers",
  },
  woodlandDoor: {
    id: "woodland-door",
    title: "Woodland doorway",
    cat: "Kids’ cakes",
    alt: "Tree-trunk cake with a tiny door, colourful flowers and bear figures",
  },
  pastelBears: {
    id: "pastel-bears",
    title: "Pastel bears and rainbow",
    cat: "Kids’ cakes",
    alt: "Pastel-striped cake with pink and blue bears, a rainbow and bright flowers",
  },
  football: {
    id: "football-birthday",
    title: "Football 39th birthday",
    cat: "Milestones",
    alt: "Red 39th birthday cake decorated with black and white footballs",
  },
  blueFloral: {
    id: "blue-floral-tiers",
    title: "Blue floral tiers",
    cat: "Celebrations",
    alt: "Three-tier white cake with deep blue flowers, piped texture and a gold topper",
  },
  character: {
    id: "furry-character",
    title: "Sculpted character cake",
    cat: "Kids’ cakes",
    alt: "Shaggy brown sculpted character cake with big eyes, round ears and a pink hat",
  },
};
export const cakes = [
  {
    id: "gold",
    title: "Hello, 40",
    cat: "Milestones",
    alt: "Ivory and gold fortieth birthday cake with butterflies, pearls and a gold topper",
  },
  {
    id: "butterfly",
    title: "Butterfly birthday",
    cat: "Kids’ cakes",
    alt: "Pink and violet unicorn birthday cake with colourful butterflies and a silver topper",
  },
  {
    id: "chocolate",
    title: "Chocolate & berries",
    cat: "Celebrations",
    alt: "Chocolate cake piled with strawberries, berries and chocolate decorations",
  },
  {
    id: "matric",
    title: "Matric celebration",
    cat: "Milestones",
    alt: "Green drip cake with golden decorations and a matric farewell topper",
  },
  {
    id: "candy",
    title: "Candyland colour",
    cat: "Kids’ cakes",
    alt: "Bright pink and purple cake with rainbow lollipops and colourful candy",
  },
  {
    id: "berry",
    title: "Berry-topped chocolate",
    cat: "Celebrations",
    alt: "Chocolate cake topped with assorted berries dusted with icing sugar",
  },
  {
    id: "minnie",
    title: "Minnie Mouse",
    cat: "Kids’ cakes",
    alt: "Minnie Mouse character cake with a red bow and red lettering",
  },
  ...Object.values(portfolio),
];
export const studioCake = cakes[2];
export const photo = (id: string) => `${import.meta.env.BASE_URL}images/${id}.webp`;
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14 0c0 8-6 14-14 14 8 0 14 6 14 14 0-8 6-14 14-14-8 0-14-6-14-14Z"
        fill="currentColor"
      />
    </svg>
  );
}
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Sheila Jonck’s Designer Cakes home">
      <span className="brand-icon">
        <CakeSlice size={23} strokeWidth={1.35} />
      </span>
      <span>
        <span className="brand-name">Sheila Jonck’s</span>
        <span className="brand-sub">Designer Cakes</span>
      </span>
    </Link>
  );
}
export function External({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
export function Action({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={`button ${secondary ? "button-outline" : "button-primary"}`}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Intro({
  tag,
  title,
  italic,
  copy,
}: {
  tag: string;
  title: string;
  italic: string;
  copy: string;
}) {
  return (
    <section className="page-intro">
      <div className="wrap">
        <p className="eyebrow">
          <Spark /> {tag}
        </p>
        <h1>
          {title} <em>{italic}</em>
        </h1>
        <p className="lede">{copy}</p>
      </div>
    </section>
  );
}
export function Enquire() {
  return (
    <section className="enquire">
      <div className="wrap enquire-inner">
        <div>
          <p className="eyebrow">
            <Spark /> Made for your moment
          </p>
          <h2>
            What Are We <em>Celebrating?</em>
          </h2>
          <p>
            Tell Sheila what you have in mind. A date, a theme and a rough guest count are a great
            start.
          </p>
        </div>
        <Action href="/contact">Plan your cake</Action>
      </div>
    </section>
  );
}
export function Layout({ children }: { children: ReactNode }) {
  const [path] = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
    applyPageSeo(path);
  }, [path]);
  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <header className="site-head">
        <div className="wrap header-inner">
          <Brand />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="main-nav" aria-label="Main navigation" className={open ? "nav open" : "nav"}>
            {nav.map(([title, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={normalizeRoute(path) === href ? "page" : undefined}
              >
                {title}
              </Link>
            ))}
          </nav>
          <Link className="button header-action" href="/contact">
            Enquire Now <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Brand />
              <p>
                Custom cakes by Sheila Jonck
                <br />
                George, Western Cape
              </p>
            </div>
            <div>
              <p className="eyebrow">Explore</p>
              {nav.slice(1).map(([t, h]) => (
                <Link key={h} href={h}>
                  {t}
                </Link>
              ))}
              <Link href="/privacy">Privacy Policy</Link>
              <button type="button" className="footer-settings" onClick={openAnalyticsSettings}>
                Analytics settings
              </button>
            </div>
            <div>
              <p className="eyebrow">Get in touch</p>
              <a href={call}>{phone}</a>
              <External href={directions}>
                140 Merriman Street, George <ArrowUpRight size={14} />
              </External>
              <External href={facebook}>
                <FaFacebookF aria-hidden="true" /> Find us on Facebook
              </External>
            </div>
          </div>
          <div className="footer-end">
            <span>© {new Date().getFullYear()} Sheila Jonck’s Designer Cakes</span>
            <External
              className="footer-credit"
              href="https://ruans-web-design.github.io/garden-route-digital/"
            >
              Created by Garden Route Digital
            </External>
            <span>
              <MapPin size={14} /> George, South Africa
            </span>
          </div>
        </div>
      </footer>
      <AnalyticsConsent />
      <External className="whatsapp" href={whatsapp()}>
        <FaWhatsapp size={23} aria-hidden="true" />
        <span>WhatsApp</span>
        <span className="sr-only"> Sheila (opens in a new tab)</span>
      </External>
    </>
  );
}
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}

export function GoogleReviewCard() {
  return (
    <article className="google-review-card">
      <div>
        <p className="eyebrow">
          <MessageSquareQuote size={17} /> Google reviews
        </p>
        <h2>Ordered a Cake from Sheila?</h2>
        <p>
          Tell us how it went. Your honest feedback helps other customers planning a celebration in
          George.
        </p>
      </div>
      <External className="button button-primary" href={writeReview}>
        Leave a Google review <ArrowUpRight size={17} />
      </External>
    </article>
  );
}
