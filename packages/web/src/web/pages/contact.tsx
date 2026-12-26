import { CakeEnquiryForm } from "../components/cake-enquiry-form";
import { ArrowUpRight, MapPin, Phone, Plus } from "lucide-react";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import {
  call,
  directions,
  External,
  facebook,
  GoogleReviewCard,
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
  return (
    <>
      <section className="wrap section contact-grid" aria-labelledby="contact-heading">
        <div className="contact-lead">
          <p className="eyebrow"><Spark /> Contact &amp; cake enquiries</p>
          <h1 id="contact-heading">Get a Custom <em>Cake Quote.</em></h1>
          <p>Planning a celebration in George? Tell Sheila your event date, guest count and cake ideas to ask about availability and pricing.</p>
        </div>
        <CakeEnquiryForm />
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
