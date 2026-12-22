import Hero from "./components/Hero";
import { GiEyeOfHorus } from "react-icons/gi";
import { useState } from "react";
import Footer from "./components/Footer";
import BookingForm from "./components/BookingForm";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import TourCard from "./components/TourCard";
import { tours } from "./data/tours";
import HotelFloatingButton from "./components/HotelFloatingButton";


function HomePage() {
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [booked, setBooked] = useState(false);
  const [search, setSearch] = useState("");

  const filteredTours = tours.filter((tour) =>
    (tour.title + " " + tour.desc + " " + tour.keywords)
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  const handleBook = () => {
    if (!name || !date) {
      alert("Please enter your name and date");
      return;
    }
    setBooked(true);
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
      {selected && (
        <div
          className="fixed inset-0 bg-black/60 flex items-end md:items-center justify-center z-50 p-4"
          onClick={() => {
            setSelected(null);
            setBooked(false);
          }}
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
                  className="w-full bg-emerald-brand hover:bg-emerald-dark text-cream font-bold py-3 rounded-full mt-4"
                >
                  Confirm Booking
                </button>
                <button
                  onClick={() => setSelected(null)}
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
                  onClick={() => {
                    setSelected(null);
                    setBooked(false);
                  }}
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
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/tours"
            element={
              <div className="p-20 text-center text-2xl">
                Tours page - coming soon
              </div>
            }
          />
          <Route
            path="/about"
            element={
              <div className="p-20 text-center text-2xl">
                About Us page - coming soon
              </div>
            }
          />
          <Route
            path="/contact"
            element={
              <div className="p-20 text-center text-2xl">
                Contact page - coming soon
              </div>
            }
          />
        </Route>
      </Routes>
      <HotelFloatingButton/>
    </BrowserRouter>
  );
}
