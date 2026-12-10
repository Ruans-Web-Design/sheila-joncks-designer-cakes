import { type FormEvent, useState } from "react";
import { ArrowUpRight, MapPin, Phone, Plus } from "lucide-react";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import {
  call,
  directions,
  External,
  facebook,
  GoogleReviewCard,
  Intro,
  phone,
  Spark,
  whatsapp,
} from "../components/cake-site";
const faqs = [
  [
    "How far ahead should I enquire?",
    "Share your event date as early as you can so Sheila can confirm availability before you finalise your plans.",
  ],
  [
    "Can I send an inspiration photo?",
    "Yes. Describe the cake you want or attach example photos in WhatsApp. Let Sheila know which colours, shapes or decorations you like.",
  ],
  [
    "How much does a custom cake cost?",
    "There’s no set price. Sheila quotes each cake individually based on its size, your choice of ingredients and the design work involved.",
  ],
  [
    "Can I have my cake delivered?",
    "Yes. Share your delivery address and event date so Sheila can confirm availability and any delivery fee. If you’d rather collect, confirm a pickup time and location with her. Sending an enquiry does not reserve your date.",
  ],
];
export default function Contact() {
  const [draft, setDraft] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const date = String(f.get("date") || "");
    const formatted = date
      ? new Intl.DateTimeFormat("en-ZA", { dateStyle: "long", timeZone: "UTC" }).format(
          new Date(date + "T00:00:00Z"),
        )
      : "To be confirmed";
    const message = `Hi Sheila! My name is ${f.get("name")}. I’d like to enquire about a custom cake.\n\nOccasion: ${f.get("occasion")}\nEvent date: ${formatted}\nServings: ${f.get("servings") || "Not sure yet"}\nDesign ideas: ${f.get("ideas") || "I’d love to discuss options."}\nPreferred flavours and ingredients: ${f.get("ingredients") || "Open to suggestions"}\n\nCould you let me know your availability and what you’d need for a quote?`;
    const url = whatsapp(message);
    setDraft(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <>
      <Intro
        tag="Contact & cake enquiries"
        title="Let’s Talk"
        italic="Cake."
        copy="Describe the cake you want or send examples on WhatsApp. Sheila will check availability and prepare a custom quote."
      />
      <section className="wrap section contact-grid">
        <div className="contact-info">
          <p className="eyebrow">
            <Spark /> Contact details
          </p>
          <h2>Get in Touch.</h2>
          <div className="contact-method">
            <FaWhatsapp />
            <div>
              <strong>WhatsApp Sheila</strong>
              <External href={whatsapp()}>
                {phone} <ArrowUpRight size={15} />
              </External>
            </div>
          </div>
          <div className="contact-method">
            <Phone />
            <div>
              <strong>Call Sheila</strong>
              <a href={call}>
                {phone} <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="contact-method">
            <MapPin />
            <div>
              <strong>George, Western Cape</strong>
              <p>
                140 Merriman Street
                <br />
                George, 6529, South Africa
              </p>
              <External href={directions} className="text-link">
                Get directions <ArrowUpRight size={15} />
              </External>
              <p className="muted">
                Delivery and collection are available. Confirm delivery details or arrange a pickup time with Sheila.
              </p>
            </div>
          </div>
          <div className="contact-method">
            <FaFacebookF />
            <div>
              <strong>Facebook</strong>
              <External href={facebook}>
                Sheila Jonck’s Designer Cakes <ArrowUpRight size={15} />
              </External>
            </div>
          </div>
        </div>
        <form className="form" onSubmit={submit}>
          <p className="eyebrow">Your cake enquiry</p>
          <h2>Tell Us What You Have in Mind.</h2>
          <div className="fields">
            <label>
              Your name <span>*</span>
              <input
                required
                name="name"
                autoComplete="name"
                placeholder="Name and surname"
                maxLength={100}
              />
            </label>
            <label>
              Occasion <span>*</span>
              <select name="occasion" defaultValue="" required>
                <option value="" disabled>
                  Select an occasion
                </option>
                <option>Birthday</option>
                <option>Matric farewell</option>
                <option>Milestone</option>
                <option>Other celebration</option>
              </select>
            </label>
            <label>
              Event date
              <input type="date" name="date" />
            </label>
            <label>
              Servings
              <input type="number" name="servings" min="1" step="1" placeholder="e.g. 20" />
            </label>
            <label className="wide">
              Theme or design ideas
              <textarea
                name="ideas"
                rows={4}
                maxLength={1000}
                placeholder="Tell Sheila about the theme, colours or decorations you want…"
              />
            </label>
            <label className="wide">
              Preferred flavours and ingredients
              <textarea
                name="ingredients"
                rows={3}
                maxLength={500}
                placeholder="e.g. chocolate sponge, raspberry filling or ingredients you’d like included or avoided"
              />
            </label>
          </div>
          <button className="button button-primary" type="submit">
            <FaWhatsapp size={19} /> Continue to WhatsApp <ArrowUpRight size={16} />
          </button>
          <p className="form-note">
            In WhatsApp, you can attach example photos and add your address if you’d like delivery. Review your draft before sending.
          </p>
          {draft && (
            <p role="status" className="draft">
              Draft ready.{" "}
              <External href={draft} className="text-link">
                Open in WhatsApp again <ArrowUpRight size={15} />
              </External>
            </p>
          )}
        </form>
      </section>
      <section className="wrap review-prompt contact-review">
        <GoogleReviewCard />
      </section>
      <section className="faq">
        <div className="wrap section faq-inner">
          <div>
            <p className="eyebrow">
              <Spark /> Good to know
            </p>
            <h2>
              Before You <em>Order.</em>
            </h2>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={18} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
