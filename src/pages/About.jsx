import { Link } from "react-router-dom";
import { FaHeart, FaMugHot, FaPlaneDeparture } from "react-icons/fa";

const HERO_IMAGE = "/images/places/camel.jpg";
const STORY_IMAGE = "/images/places/sphinx-view.jpg";

function AboutHero() {
  return (
    <section className="relative h-[70vh] min-h-[480px]">
      <img
        src={HERO_IMAGE}
        alt="Camel ride by the Pyramids"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
        <p className="tracking-[0.3em] text-sm mb-4 text-cream/90">OUR STORY</p>
        <h1 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
          You came as a guest. You'll leave as family.
        </h1>
        <p className="mt-5 text-lg text-cream/90 max-w-xl">
          Not just a trip. A family that makes you feel Egyptian.
        </p>
      </div>
    </section>
  );
}

function OurStory() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="tracking-[0.3em] text-sm text-sand font-semibold mb-3">
          EYAD PYRAMIDS TOURS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-emerald-brand mb-5">
          Egypt is not a place you just visit. It's a place you belong to.
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          We don't rush you from one sight to the next. We sit with you over
          tea, tell you the stories behind the stones, and take you to the
          places we grew up loving, from the Pyramids of Giza to the salt lakes
          of Siwa and the silence of the White Desert.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed">
          And something happens on every trip: our guests start planning their
          return before the first trip even ends. Because one visit is never
          enough for Egypt, and once you're family, you always come back home.
        </p>
      </div>
      <img
        src={STORY_IMAGE}
        alt="View of the Pyramids"
        className="rounded-3xl w-full h-full object-cover shadow-lg"
      />
    </section>
  );
}

function WhyUs() {
  const items = [
    {
      icon: FaHeart,
      title: "You're family here",
      text: "From the first message to the last goodbye, we treat you like one of us, not a booking number.",
    },
    {
      icon: FaMugHot,
      title: "Feel Egyptian, not like a tourist",
      text: "Local food, local stories, local people. You'll see Egypt from the inside.",
    },
    {
      icon: FaPlaneDeparture,
      title: "You'll want to come back",
      text: "Every guest leaves with a list of places for next time, and we'll be here waiting.",
    },
  ];
  return (
    <section className="bg-white py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-emerald-brand mb-12 text-center">
          Why travelers choose us
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-cream rounded-3xl p-8">
                <div className="w-14 h-14 rounded-full bg-emerald-brand/10 text-emerald-brand flex items-center justify-center text-2xl mb-5">
                  <Icon />
                </div>
                <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { value: "500+", label: "Happy travelers" },
    { value: "12+", label: "Destinations" },
    { value: "4.9/5", label: "Guest rating" },
  ];
  return (
    <section className="bg-emerald-brand text-white py-14 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl md:text-5xl font-bold">{s.value}</p>
            <p className="text-cream/80 mt-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutCTA() {
  return (
    <section className="py-16 md:py-24 px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-emerald-brand mb-4">
        Come as a guest. Leave as family.
      </h2>
      <p className="text-gray-600 text-lg mb-8">
        Tell us your dates. We'll handle the rest.
      </p>
      <Link
        to="/booking"
        className="inline-block bg-emerald-brand hover:bg-sand text-white font-semibold px-10 py-4 rounded-full transition"
      >
        Plan My Trip
      </Link>
    </section>
  );
}

export default function About() {
  return (
    <div className="bg-cream min-h-screen">
      <AboutHero />
      <OurStory />
      <WhyUs />
      <StatsBar />
      <AboutCTA />
    </div>
  );
}
