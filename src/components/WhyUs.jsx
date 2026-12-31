import { FaHeart, FaMugHot, FaPlaneDeparture } from "react-icons/fa";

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

export default function WhyUs() {
  return (
    <section id="why" className="bg-white px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-emerald-brand md:text-4xl">
          Why travelers choose us
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-3xl bg-cream p-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-brand/10 text-2xl text-emerald-brand">
                  <Icon />
                </div>
                <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                <p className="leading-relaxed text-gray-600">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
