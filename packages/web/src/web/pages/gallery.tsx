import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { useSearch } from "wouter";
import { cakes, Enquire, Intro, photo } from "../components/cake-site";
const filters = ["All cakes", "Kids’ cakes", "Milestones", "Celebrations"];
export default function Gallery() {
  const search = useSearch();
  const initial = new URLSearchParams(search).get("category");
  const [filter, setFilter] = useState(initial && filters.includes(initial) ? initial : filters[0]);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewed = filter === filters[0] ? cakes : cakes.filter((c) => c.cat === filter);
  const current = viewed[index] ?? viewed[0];
  const move = (step: number) => setIndex((i) => (i + step + viewed.length) % viewed.length);
  return (
    <>
      <Intro
        tag="The cake gallery"
        title="Birthday Cake Designs"
        italic="& More."
        copy="Browse Sheila’s cakes made in George, from kids’ character cakes and milestone birthdays to baptism cakes and floral tiers. Select any cake for the full photo."
      />
      <section className="wrap section gallery" aria-labelledby="cake-gallery">
        <h2 id="cake-gallery" className="sr-only">Browse Cake Designs</h2>
        <div className="filters" aria-label="Filter cakes">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => {
                setFilter(f);
                setIndex(0);
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="cake-grid">
          {viewed.map((c, i) => (
            <button
              type="button"
              className="cake-card"
              key={c.id}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <span className={`cake-image ${c.id}`}>
                <img src={photo(c.id)} alt={c.alt} loading="lazy" />
              </span>
              <span className="cake-caption">
                <span>
                  <small>{c.cat}</small>
                  {c.title}
                </span>
                <Plus size={19} />
              </span>
            </button>
          ))}
        </div>
      </section>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Cake photo viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="lightbox-panel">
          <button
            className="lightbox-close"
            type="button"
            aria-label="Close cake photo"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <img src={photo(current.id)} alt={current.alt} />
          <div className="lightbox-nav">
            <button type="button" onClick={() => move(-1)} aria-label="Previous cake">
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {current.title}{" "}
              <small>
                {index + 1} / {viewed.length}
              </small>
            </span>
            <button type="button" onClick={() => move(1)} aria-label="Next cake">
              <ArrowRight />
            </button>
          </div>
        </div>
      </dialog>
      <Enquire />
    </>
  );
}
