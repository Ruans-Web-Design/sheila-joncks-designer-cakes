import { CakeSlice, Heart, Palette } from "lucide-react";
import { Enquire, Intro, photo, Spark, studioCake, TextLink } from "../components/cake-site";
export default function About() {
  return (
    <>
      <Intro
        tag="About the cake maker"
        title="Designed by"
        italic="Sheila."
        copy="A custom cake studio in George, Western Cape, for celebrations big and small."
      />
      <section className="wrap section studio-inner about-story">
        <img src={photo(studioCake.id)} alt={studioCake.alt} />
        <div>
          <p className="eyebrow">
            <Spark /> Sheila’s story
          </p>
          <h2>
            From Your Idea <em>to the Cake Table.</em>
          </h2>
          <p>
            Sheila Jonck started her cake business in 2000. Her speciality is custom design, from
            playful character cakes and colourful children’s birthdays to matric farewells and
            milestone celebrations.
          </p>
          <p>
            Start with your occasion and a few ideas. A favourite colour, a party theme or an
            inspiration photo can help Sheila understand what you want and suggest details that work
            for your cake.
          </p>
          <TextLink href="/gallery">See Sheila’s work</TextLink>
        </div>
      </section>
      <section className="about-details" aria-labelledby="cake-details">
        <div className="wrap section three-details">
          <h2 id="cake-details">What to Expect</h2>
          {[
            [Palette, "Designed Around You", "Share your theme, colours or a favourite character."],
            [
              CakeSlice,
              "Sized for the Occasion",
              "Tell Sheila how many guests you’re planning to serve.",
            ],
            [Heart, "Made in George", "Arrange collection details directly with Sheila."],
          ].map(([Icon, title, text]) => {
            const DetailIcon = Icon as typeof Palette;
            return (
              <article key={String(title)}>
                <DetailIcon size={26} strokeWidth={1.35} />
                <h3>{String(title)}</h3>
                <p>{String(text)}</p>
              </article>
            );
          })}
        </div>
      </section>
      <Enquire />
    </>
  );
}
