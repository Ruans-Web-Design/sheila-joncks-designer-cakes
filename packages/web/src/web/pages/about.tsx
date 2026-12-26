import { ArrowUpRight, CakeSlice, Heart, Palette } from "lucide-react";
import {
  call,
  directions,
  Enquire,
  External,
  Intro,
  listing,
  phone,
  photo,
  portfolio,
  reviews,
  Spark,
  TextLink,
} from "../components/cake-site";

const orderSteps = [
  {
    icon: Palette,
    title: "Share Your Idea",
    text: "Describe the cake you want or send example photos on WhatsApp. Include the event date, approximate guest count and any flavours or ingredients you’d like Sheila to use.",
  },
  {
    icon: CakeSlice,
    title: "Get a Custom Quote",
    text: "There’s no set price. Sheila quotes each cake based on its size, your choice of ingredients and the design work involved. Discuss any dietary needs before ordering. An enquiry does not reserve a date.",
  },
  {
    icon: Heart,
    title: "Arrange Delivery or Collection",
    text: "Let Sheila know whether you’d like your cake delivered or prefer to collect it. For delivery, share the address so she can confirm availability and any delivery fee. For collection, confirm the time and pickup location before you travel.",
  },
];

export default function About() {
  return (
    <>
      <Intro
        tag="About the cake maker"
        title="Cake Designer"
        italic="in George."
        copy="Meet Sheila Jonck, who started her cake business in George, Western Cape, in 2000. See how she turns your ideas into a one-of-a-kind cake."
      />
      <section className="wrap section studio-inner about-story" aria-labelledby="sheila-story">
        <figure className="about-portfolio">
          <div className="about-portfolio-photos">
            {[portfolio.teddyBaptism, portfolio.butterfly21st].map((cake) => (
              <img key={cake.id} src={photo(cake.id)} alt={cake.alt} />
            ))}
          </div>
          <figcaption>From Sheila’s portfolio: a teddy bear baptism cake and a butterfly 21st.</figcaption>
        </figure>
        <div>
          <p className="eyebrow">
            <Spark /> Sheila’s story
          </p>
          <h2 id="sheila-story">
            From Your Idea <em>to the Cake Table.</em>
          </h2>
          <p>
            Custom design is Sheila’s speciality, from playful children’s cakes to matric farewells
            and milestone celebrations. Her portfolio shows what a brief can become: a little bear
            and pale blue accents for a baptism, or butterflies and a gold topper for a 21st.
          </p>
          <p>
            You don’t need a finished design to get started. A favourite colour, a theme or a
            reference photo can give Sheila something to work from.
          </p>
          <TextLink href="/gallery">See Sheila’s work</TextLink>
        </div>
      </section>
      <section className="about-details" aria-labelledby="cake-details">
        <div className="wrap section three-details">
          <h2 id="cake-details">How to Order a Custom Cake</h2>
          {orderSteps.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon size={26} strokeWidth={1.35} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap section about-trust" aria-labelledby="about-trust">
        <div>
          <p className="eyebrow"><Spark /> George, Western Cape</p>
          <h2 id="about-trust">Find Sheila in George</h2>
          <p>
            The business is listed at 140 Merriman Street, George. Call Sheila on{" "}
            <a href={call}>{phone}</a>, or check the business listings for customer feedback.
          </p>
        </div>
        <div className="trust-links">
          <External href={directions} className="text-link">Get directions <ArrowUpRight size={17} /></External>
          <External href={listing} className="text-link">Read Google reviews <ArrowUpRight size={17} /></External>
          <External href={reviews} className="text-link">Read Facebook reviews <ArrowUpRight size={17} /></External>
        </div>
      </section>
      <Enquire />
    </>
  );
}
