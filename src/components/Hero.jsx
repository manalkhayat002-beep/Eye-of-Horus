import { useState } from "react";
import Logo from "./Logo";
import GizaCard from "./GizaCard";

const OPTIONS = {
  destination: ["All Egypt", "Cairo & Giza", "Luxor & Aswan", "Red Sea", "Siwa Oasis"],
  style: ["Private Luxury", "Family", "Adventure", "Honeymoon", "Culture"],
  month: ["October 2026", "November 2026", "December 2026", "January 2027"],
  travellers: ["1 Guest", "2 Guests", "3 Guests", "4+ Guests"],
};

export default function Hero() {
  const [open, setOpen] = useState(null);
  const [showPlan, setShowPlan] = useState(false);

  const [filters, setFilters] = useState({
    destination: "All Egypt",
    style: "Private Luxury",
    month: "October 2026",
    travellers: "2 Guests",
  });

  const select = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setOpen(null);
  };

  const handleSearch = () => {
    document.getElementById("tours")?.scrollIntoView({ behavior: "smooth" });
    console.log("Search with:", filters);
  };

  const handleExplore = () => {
    document.getElementById("tours")?.scrollIntoView({ behavior: "smooth" });
  };

  const Dropdown = ({ label, field, value }) => (
    <div className="relative">
      <button
        onClick={() => setOpen(open === field ? null : field)}
        className="text-left"
      >
        <p className="text-[11px] tracking-widest text-gold font-bold">{label}</p>
        <p className="font-bold text-emerald-dark">{value} ⌄</p>
      </button>
      {open === field && (
        <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-xl border border-gold-light w-[180px] overflow-hidden z-50">
          {OPTIONS[field].map((opt) => (
            <button
              key={opt}
              onClick={() => select(field, opt)}
              className={`block w-full text-left px-4 py-2.5 text-sm hover:bg-cream ${opt === value ? "bg-cream font-bold text-emerald-brand" : "text-emerald-dark"}`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section className="relative bg-cream overflow-hidden pb-10" onClick={() => open && setOpen(null)}>
      <header className="relative z-30 max-w-7xl mx-auto px-6 h-[76px] flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
        <Logo />
        <nav className="hidden lg:flex gap-7 text-[15px] font-semibold text-emerald-dark">
          <a href="#tours" className="underline underline-offset-8 decoration-gold">Destinations</a>
          <a href="#tours">Journeys</a>
          <a href="#about">Private Travel</a>
          <a href="#about">About</a>
          <a href="#journal">Journal</a>
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={handleSearch} className="text-xl">🔍</button>
          <button onClick={() => setShowPlan(true)} className="bg-emerald-brand text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-emerald-dark transition">
            Plan My Journey →
          </button>
        </div>
      </header>

      <div className="relative mx-4 md:mx-8 rounded-[2rem] overflow-hidden h-[620px]" onClick={(e) => e.stopPropagation()}>
        <img src="/images/people/pyramids-hero.jpg" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-dark/80 via-emerald-dark/25 to-transparent"></div>

        <div className="relative z-10 max-w-2xl px-8 md:px-14 pt-16 animate-fadeUp">
          <p className="text-gold-light font-bold tracking-[0.25em] text-[13px]">EGYPT, CURATED FOR YOU —</p>
          <h1 className="font-display text-[56px] md:text-[72px] leading-[1.05] font-bold text-white mt-4">
            Where Eternity<br />Meets <span className="text-gold-light italic font-semibold">Luxury</span>
          </h1>
          <p className="text-white/90 text-[16px] leading-relaxed mt-5 max-w-[480px]">
            Private, tailor-made journeys through the pyramids, temples and timeless waters of the Nile — crafted with reverence, comfort and expert local insight.
          </p>
          <div className="flex items-center gap-4 mt-7">
            <button onClick={handleExplore} className="bg-emerald-brand text-white px-6 py-3.5 rounded-lg font-bold hover:bg-emerald-dark transition">Explore Journeys →</button>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 mt-6">
  <span className="bg-white/15 backdrop-blur px-3 py-1.5 rounded-full text-[12px] font-semibold text-white whitespace-nowrap">
    ★★★★★ <b>Rated 4.9</b> • 2,400+ travellers
  </span>
  <span className="bg-white/15 backdrop-blur px-3 py-1.5 rounded-full text-[12px] font-semibold text-white whitespace-nowrap">
    ✓ ATOL Protected
  </span>
  <span className="bg-white/15 backdrop-blur px-3 py-1.5 rounded-full text-[12px] font-semibold text-white whitespace-nowrap">
    ✓ Licensed Egyptian Guides
  </span>
</div>
        </div>

        <div className="absolute bottom-6 right-6 md:right-10 z-20 hidden md:block">
          <GizaCard />
        </div>
      </div>

      <div className="relative z-30 max-w-6xl mx-auto px-6 -mt-8" onClick={(e) => e.stopPropagation()}>
        <div className="bg-white rounded-xl shadow-xl p-3 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-1 justify-between px-4 w-full gap-4">
            <Dropdown label="DESTINATION" field="destination" value={filters.destination} />
            <Dropdown label="TRAVEL STYLE" field="style" value={filters.style} />
            <Dropdown label="MONTH" field="month" value={filters.month} />
            <Dropdown label="TRAVELLERS" field="travellers" value={filters.travellers} />
          </div>
          <button onClick={handleSearch} className="bg-emerald-brand text-white px-6 py-3.5 rounded-lg font-bold whitespace-nowrap hover:bg-emerald-dark transition">
            🔍 Search Journeys
          </button>
        </div>
      </div>

      {showPlan && (
        <div className="fixed inset-0 z-[100] bg-emerald-dark/80 backdrop-blur flex items-center justify-center p-4" onClick={() => setShowPlan(false)}>
          <div className="bg-cream rounded-2xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-2xl font-bold text-emerald-dark">Plan My Journey</h3>
            <p className="text-muted text-sm mt-1">Tell us your dream, we will craft it for you.</p>
            <input placeholder="Your name" className="w-full mt-4 p-3 rounded-lg border border-gold-light bg-white" />
            <input placeholder="Email" className="w-full mt-3 p-3 rounded-lg border border-gold-light bg-white" />
            <textarea placeholder="What do you want to see?" className="w-full mt-3 p-3 rounded-lg border border-gold-light bg-white h-[90px]" />
            <button onClick={() => { setShowPlan(false); alert("Thank you! We will contact you soon."); }} className="w-full mt-4 bg-emerald-brand text-white py-3 rounded-lg font-bold hover:bg-emerald-dark">Send Request →</button>
            <button onClick={() => setShowPlan(false)} className="w-full mt-2 text-muted text-sm">Cancel</button>
          </div>
        </div>
      )}
    </section>
  );
}