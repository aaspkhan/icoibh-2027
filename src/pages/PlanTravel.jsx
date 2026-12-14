import { travel } from "../data/conference";
import { PageBanner } from "../components/Common";
import { Flag, Heart, Pin, Star, Trend } from "../components/Icons";

const icons = { pin: Pin, star: Star, heart: Heart, trend: Trend, flag: Flag };

function TextSection({ icon, title, text }) {
  const Icon = icons[icon];
  return (
    <section className="travel-section">
      <h2>
        <Icon className="icon-lg" /> {title}
      </h2>
      <p>{text}</p>
    </section>
  );
}

function PlaceList({ title, items }) {
  return (
    <section className="travel-section">
      <h2>{title}</h2>
      <div className="place-grid">
        {items.map(([name, desc]) => (
          <div className="place-card" key={name}>
            <h4>{name}</h4>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function PlanTravel() {
  return (
    <>
      <PageBanner image="/images/travel-cover.jpg" title="Discover Tiruchirappalli" />
      <div className="page container-lg">
        {travel.sections.map((s) => (
          <TextSection key={s.title} {...s} />
        ))}
        <PlaceList title="Places to Visit" items={travel.placesToVisit} />
        <PlaceList title="Tourist Attractions" items={travel.attractions} />
        {travel.closing.map((s) => (
          <TextSection key={s.title} {...s} />
        ))}
      </div>
    </>
  );
}
