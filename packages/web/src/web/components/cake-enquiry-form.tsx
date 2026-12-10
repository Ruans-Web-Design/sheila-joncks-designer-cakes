import { type FormEvent, useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { External, whatsapp } from "./cake-site";

export function CakeEnquiryForm({ title = "Request a Cake Quote" }: { title?: string }) {
  const headingId = useId();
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
    <form className="form" onSubmit={submit} aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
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
            rows={2}
            maxLength={1000}
            placeholder="e.g. woodland theme with green and gold"
          />
        </label>
        <label className="wide">
          Preferred flavours and ingredients
          <textarea
            name="ingredients"
            rows={2}
            maxLength={500}
            placeholder="e.g. chocolate sponge, raspberry filling"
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
  );
}
