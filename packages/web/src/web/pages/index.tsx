import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "wouter";
import { CakeEnquiryForm } from "../components/cake-enquiry-form";
import {
  Action,
  cakes,
  External,
  listing,
  photo,
  portfolio,
  Spark,
  studioCake,
  TextLink,
} from "../components/cake-site";
const featured = [
  { ...portfolio.woodlandDoor, label: "Kids’ Cakes" },
  { ...cakes[3], label: "Milestone Cakes" },
  { ...portfolio.blueFloral, label: "Celebration Cakes" },
];
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow marker">
              <span /> Bespoke cakes · George, South Africa
            </p>
            <h1>
              Custom Cakes <em>in George.</em>
            </h1>
            <p className="lede">
              Sheila Jonck designs cakes for birthdays, matric farewells and milestones, from a
              child’s favourite character to floral tiers for a big celebration.
            </p>
            <div className="actions">
              <Action href="/contact">Enquire about a cake</Action>
              <Action href="/gallery" secondary>
                Browse cake designs
              </Action>
            </div>
            <p className="hero-location">
              <MapPin size={15} strokeWidth={1.7} /> Designed by Sheila Jonck in George, Western Cape · Est. 2000
            </p>
          </div>
          <figure className="hero-photo">
            <div className="hero-frame">
              <img src={photo("gold")} alt={cakes[0].alt} fetchPriority="high" />
            </div>
            <div className="photo-stamp" aria-hidden="true">
              <span>ONE OF A KIND</span>
              <Spark />
              <span>MADE FOR YOU</span>
            </div>
            <Spark className="photo-spark" />
            <figcaption>
              <span>01 / FROM THE CAKE GALLERY</span>
              <span>Hello, 40</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <div className="occasion-band">
        <div className="wrap">
          <span>Birthdays</span>
          <Spark />
          <span>Matric farewells</span>
          <Spark />
          <span>Big milestones</span>
          <Spark />
          <span>Special occasions</span>
        </div>
      </div>
      <section className="wrap section featured">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <Spark /> From the gallery
            </p>
            <h2>
              A Cake for Every <em>Occasion.</em>
            </h2>
          </div>
          <TextLink href="/gallery">See all cakes</TextLink>
        </div>
        <div className="cake-grid featured-grid">
          {featured.map((c) => (
            <Link
              key={c.id}
              href={`/gallery?category=${encodeURIComponent(c.cat)}`}
              className="cake-card"
            >
              <div className={`cake-image ${c.id}`}>
                <img src={photo(c.id)} alt={c.alt} loading="lazy" />
              </div>
              <span className="cake-caption">
                <span>{c.label}</span>
                <ArrowUpRight size={19} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="studio">
        <div className="wrap studio-inner">
          <img src={photo(studioCake.id)} alt={studioCake.alt} loading="lazy" />
          <div>
            <p className="eyebrow">
              <Spark /> The cake maker
            </p>
            <h2>
              Meet <em>Sheila.</em>
            </h2>
            <p>
              Sheila Jonck started her cake business in George in 2000. Her gallery shows how
              different each brief can be: a woodland scene with a tiny door for a child’s party,
              or white tiers with deep blue flowers for a celebration.
            </p>
            <p>
              Describe your cake or send Sheila example photos and tell her which ingredients you’d
              like. There’s no set price: each quote depends on the cake’s size, ingredients and
              design work. Delivery and collection are both available; confirm the details with Sheila.
            </p>
            <div className="trust-links">
              <TextLink href="/about">Meet Sheila and see how to order</TextLink>
              <External href={listing} className="text-link">
                Read reviews on Google <ArrowUpRight size={17} />
              </External>
            </div>
          </div>
        </div>
      </section>
      <section className="home-enquiry" aria-labelledby="home-enquiry-heading">
        <div className="wrap section contact-grid">
          <div className="contact-lead">
            <p className="eyebrow"><Spark /> Made for your moment</p>
            <h2 id="home-enquiry-heading">What Are We <em>Celebrating?</em></h2>
            <p>Tell Sheila the date, how many guests you’re serving and what you’d like your cake to look and taste like.</p>
          </div>
          <CakeEnquiryForm />
        </div>
      </section>
    </>
  );
}
