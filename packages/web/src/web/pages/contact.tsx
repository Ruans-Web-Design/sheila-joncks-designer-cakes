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
    "Yes. Attach a reference photo after opening WhatsApp, and say what you like about the colours, theme or decorations.",
  ],
  [
    "How do I confirm price and collection?",
    "Sheila will confirm your quote and collection arrangements directly. Sending an enquiry does not reserve your date.",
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
    const message = `Hi Sheila! My name is ${f.get("name")}. I’d like to enquire about a custom cake.\n\nOccasion: ${f.get("occasion")}\nEvent date: ${formatted}\nServings: ${f.get("servings") || "Not sure yet"}\nDesign ideas: ${f.get("ideas") || "I’d love to discuss options."}\n\nCould you let me know your availability and what you’d need for a quote?`;
    const url = whatsapp(message);
    setDraft(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <>
      <Intro
        tag="Contact & cake enquiries"
        title="Let’s talk"
        italic="cake."
        copy="Tell Sheila about your celebration to check availability and get a quote."
      />
      <section className="wrap section contact-grid">
        <div className="contact-info">
          <p className="eyebrow">
            <Spark /> Contact details
          </p>
          <h2>Get in touch.</h2>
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
                Please confirm your pickup arrangements with Sheila before visiting.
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
          <h2>Tell us what you have in mind.</h2>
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
                placeholder="Colours, flavour ideas or anything Sheila should know…"
              />
            </label>
          </div>
          <button className="button button-primary" type="submit">
            <FaWhatsapp size={19} /> Continue to WhatsApp <ArrowUpRight size={16} />
          </button>
          <p className="form-note">
            Your details open as a draft in WhatsApp. Review the message there before sending.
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
              Before you <em>order.</em>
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
