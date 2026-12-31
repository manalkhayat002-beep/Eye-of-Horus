import Hero from "./components/Hero";
import { useState, useEffect } from "react";
import BookingForm from "./components/BookingForm";
import {
  BrowserRouter,
  Routes,
  Route,
  useSearchParams,
  useLocation,
} from "react-router-dom";
import Layout from "./components/Layout";
import TourCard from "./components/TourCard";
import { tours } from "./data/tours";
import About from "./pages/About";
import Booking from "./pages/Booking";
import TourDetails from "./pages/TourDetails";
import { FaWhatsapp } from "react-icons/fa";
import Contact from "./pages/Contact";
import BookingPolicy from "./pages/BookingPolicy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import WhyUs from "./components/WhyUs";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [booked, setBooked] = useState(false);
  const [search, setSearch] = useState("");
  const [phone, setPhone] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const bookId = searchParams.get("book");
    if (bookId) {
      const tour = tours.find((t) => t.id === Number(bookId));
      if (tour) {
        setSelected(tour);
        setSearchParams({}, { replace: true });
      }
    }
  }, [searchParams, setSearchParams]);

  const MY_WHATSAPP = "201027120027";

  const filteredTours = tours.filter((tour) =>
    (tour.title + " " + tour.desc + " " + tour.keywords)
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  const handleBook = () => {
    if (!name || !date || !phone) {
      alert("Please enter your name, phone and date");
      return;
    }
    const message = `Hi! New Booking Request 🏛️

Tour: ${selected.title}
Name: ${name}
Phone: ${phone}
Date: ${date}
Guests: ${guests}
Total: $${selected.price * guests}`;
    window.open(
      `https://wa.me/${MY_WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
    );
    setBooked(true);
  };

  const closeForm = () => {
    setSelected(null);
    setBooked(false);
  };

  return (
    <div className="min-h-screen font-body bg-cream font-sans text-text">
      <Hero />
      <main id="tours" className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-[24px] font-bold text-emerald-brand">
          Ways to tour Egypt
        </h2>
        <p className="text-muted text-[15px] mt-1">
          Book these experiences for a close-up look at Egypt.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mt-6">
          {filteredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} onBook={setSelected} />
          ))}
        </div>
        {filteredTours.length === 0 && (
          <p className="text-center text-muted mt-10">
            No tours found for "{search}" - try Pyramids, Luxor, or Red Sea
          </p>
        )}
      </main>
      <WhyUs />
      <Reviews />
      <FAQ />
      {selected && (
        <div
          className="fixed inset-0 bg-black/60 flex items-end md:items-center justify-center z-50 p-4"
          onClick={closeForm}
        >
          <div
            className="bg-white w-full max-w-[480px] rounded-2xl p-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {!booked ? (
              <>
                <img
                  src={selected.image}
                  className="w-full h-[200px] object-cover rounded-xl"
                />
                <h3 className="font-bold text-[18px] mt-3 leading-snug text-text">
                  {selected.title}
                </h3>
                <p className="text-muted text-[14px] mt-1">{selected.desc}</p>
                <p className="mt-2 text-[14px] text-text">
                  from <b className="text-[18px]">${selected.price}</b> per
                  adult • {selected.duration} • Free cancellation
                </p>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-gold/40 rounded-lg px-3 py-2.5 mt-4"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your phone / WhatsApp number"
                  className="w-full border border-gold/40 rounded-lg px-3 py-2.5 mt-2"
                />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-gold/40 rounded-lg px-3 py-2.5 mt-2"
                />
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[14px] font-semibold">Guests</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="w-8 h-8 border border-gold/40 rounded-full"
                    >
                      -
                    </button>
                    <span>{guests}</span>
                    <button
                      onClick={() => setGuests(guests + 1)}
                      className="w-8 h-8 border border-gold/40 rounded-full"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex justify-between font-bold mt-4 text-[16px]">
                  <span>Total</span>
                  <span className="text-gold-dark">
                    ${selected.price * guests}
                  </span>
                </div>
                <button
                  onClick={handleBook}
                  className="w-full bg-emerald-brand hover:bg-sand text-cream font-bold py-3 rounded-full mt-4"
                >
                  Confirm Booking
                </button>
                <button
                  onClick={closeForm}
                  className="w-full text-muted text-[14px] mt-2"
                >
                  Close
                </button>
              </>
            ) : (
              <div className="text-center py-6">
                <div className="text-[56px]">✅</div>
                <h3 className="font-bold text-[20px] mt-2 text-emerald-brand">
                  Booking Confirmed!
                </h3>
                <p className="text-muted mt-1 text-[14px]">
                  Thank you {name}!<br />
                  {selected.title}
                  <br />
                  {date} • {guests} guests • ${selected.price * guests}
                </p>
                <button
                  onClick={closeForm}
                  className="w-full bg-emerald-brand text-cream font-bold py-3 rounded-full mt-5"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      <BookingForm />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/tour/:id" element={<TourDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking-policy" element={<BookingPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Route>
      </Routes>
      <a
        href="https://wa.me/201027120027?text=Hi!%20I%20want%20to%20book%20a%20tour"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 left-5 z-50 bg-[#25D366] text-white font-bold px-4 py-3 sm:bottom-5 sm:px-5 rounded-full shadow-lg flex items-center gap-2"
      >
        <FaWhatsapp className="text-2xl" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </BrowserRouter>
  );
}
