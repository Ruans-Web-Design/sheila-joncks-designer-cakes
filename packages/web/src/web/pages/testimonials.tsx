import { ArrowUpRight, MapPinned, MessageSquareQuote } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import {
  Enquire,
  External,
  GoogleReviewCard,
  Intro,
  listing,
  reviews,
  Spark,
} from "../components/cake-site";
export default function Testimonials() {
  return (
    <>
      <Intro
        tag="Testimonials"
        title="Sheila Jonck"
        italic="Cake Reviews."
        copy="Read reviews of Sheila Jonck’s Designer Cakes in George on Google and Facebook, or share your experience if you’ve ordered a cake."
      />
      <section className="wrap review-prompt">
        <GoogleReviewCard />
      </section>
      <section className="wrap section review-section">
        <article className="review-feature">
          <h2 className="eyebrow">
            <Spark /> Facebook Recommendations
          </h2>
          <div className="review-number">
            86<span>%</span>
          </div>
          <p className="review-line">recommend Sheila Jonck’s Designer Cakes</p>
          <p className="review-note">
            Based on 11 reviews listed on Facebook when this site was prepared. See Facebook for the
            latest count.
          </p>
          <External className="button button-primary" href={reviews}>
            <FaFacebookF aria-hidden="true" /> Read Facebook reviews <ArrowUpRight size={17} />
          </External>
        </article>
        <div className="review-side">
          <article>
            <MapPinned size={24} strokeWidth={1.5} />
            <h2>Find Us on Google</h2>
            <p>Open Sheila’s business profile to see the latest reviews and listing details.</p>
            <External href={listing} className="text-link">
              Open Google listing <ArrowUpRight size={17} />
            </External>
          </article>
          <article>
            <MessageSquareQuote size={24} strokeWidth={1.5} />
            <h2>Prefer Facebook?</h2>
            <p>
              Share your experience to help other customers decide what to order for their own
              celebrations.
            </p>
            <External href={reviews} className="text-link">
              Review us on Facebook <ArrowUpRight size={17} />
            </External>
          </article>
        </div>
      </section>
      <Enquire />
    </>
  );
}
