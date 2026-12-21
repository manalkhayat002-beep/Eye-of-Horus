import Hero from "./components/Hero";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { GiEyeOfHorus } from "react-icons/gi";
import { useState } from "react";
import Footer from "./components/Footer";
import BookingForm from "./components/BookingForm";

const tours = [
  {
    id: 1,
    title: "Giza: Pyramids, Sphinx & Camel Ride with Lunch",
    badge: "Travelers' Choice 2026",
    reviews: 3379,
    duration: "8 hours",
    price: 105,
    image: "/images/giza.jpg",
    desc: "Stand before the last Wonder of the World, ride a camel, and take epic photos with your group.",
    keywords: "الجيزة الاهرامات ابو الهول جمل giza pyramids sphinx camel",
  },
  {
    id: 2,
    title: "Grand Egyptian Museum: Tutankhamun Treasures Tour",
    badge: "Travelers' Choice 2026",
    reviews: 2145,
    duration: "4 hours",
    price: 125,
    image: "/images/museum.jpg",
    desc: "See the full Tutankhamun collection for the first time ever, with a private Egyptologist guide.",
    keywords: "المتحف الكبير توت عنخ امون museum tutankhamun",
  },
  {
    id: 3,
    title: "Luxor: Valley of the Kings & Karnak with Lunch",
    badge: "Bestseller",
    reviews: 2980,
    duration: "Full Day",
    price: 280,
    image: "/images/luxor.jpg",
    desc: "Walk through the giant columns of Karnak and the tombs of the pharaohs.",
    keywords: "الاقصر وادي الملوك الكرنك luxor karnak kings",
  },
  {
    id: 4,
    title: "Aswan: Felucca Sail & Colorful Nubian Village",
    badge: "Bestseller",
    reviews: 1876,
    duration: "5 hours",
    price: 190,
    image: "/images/aswan.jpg",
    desc: "Sail on the Nile at sunset and visit the most colorful village in Egypt.",
    keywords: "اسوان النوبة فلوكة النيل aswan nubian felucca nile",
  },
  {
    id: 5,
    title: "Alexandria: Citadel & Bibliotheca Day Trip",
    badge: "",
    reviews: 1240,
    duration: "10 hours",
    price: 160,
    image: "/images/alex.jpg",
    desc: "The Mediterranean side of Egypt - sea, history and amazing seafood.",
    keywords: "اسكندرية القلعة المكتبة alexandria citadel bibliotheca",
  },
  {
    id: 6,
    title: "Hurghada: Snorkeling Boat Trip with Lunch",
    badge: "Travelers' Choice 2026",
    reviews: 4210,
    duration: "7 hours",
    price: 140,
    image: "/images/hurghada.jpg",
    desc: "Swim with colorful fish over coral reefs in crystal clear Red Sea water.",
    keywords: "الغردقة سنوركلينج بحر احمر hurghada snorkeling red sea",
  },
  {
    id: 7,
    title: "Old Cairo: Khan El Khalili, Mosques & Local Food",
    badge: "",
    reviews: 1560,
    duration: "5 hours",
    price: 95,
    image: "/images/cairo.jpg",
    desc: "Get lost in the old bazaar, taste local food and see 1000 years of history.",
    keywords: "القاهرة خان الخليلي مساجد اكل cairo khan khalili",
  },
  {
    id: 8,
    title: "Abu Simbel: Ramses II Temples Private Tour",
    badge: "Bestseller",
    reviews: 1980,
    duration: "Full Day",
    price: 320,
    image: "/images/abusimbel.jpg",
    desc: "The most impressive temple in Egypt, carved into the mountain.",
    keywords: "ابو سمبل رمسيس abu simbel ramses",
  },
  {
    id: 9,
    title: "Siwa Oasis: Salt Lakes & Desert Safari",
    badge: "",
    reviews: 890,
    duration: "2 Days",
    price: 350,
    image: "/images/siwa.jpg",
    desc: "Float in turquoise salt lakes and ride over golden dunes.",
    keywords: "سيوة واحة بحيرات ملح سفاري siwa oasis salt safari",
  },
  {
    id: 10,
    title: "Fayoum: Wadi El Rayan Waterfalls & Tunis Village",
    badge: "",
    reviews: 760,
    duration: "8 hours",
    price: 130,
    image: "/images/fayoum.jpg",
    desc: "The only waterfalls in Egypt, plus pottery village and desert lakes.",
    keywords: "الفيوم وادي الريان شلالات fayoum rayan waterfalls",
  },
  {
    id: 11,
    title: "Nile Cruise: Luxor to Aswan 3 Days 5-Star",
    badge: "Travelers' Choice 2026",
    reviews: 3120,
    duration: "3 Days",
    price: 550,
    image: "/images/cruise.jpg",
    desc: "Sail the Nile in a 5-star cruise, temples every day, sunsets every night.",
    keywords: "كروز النيل مركب نايل كروز nile cruise",
  },
  {
    id: 12,
    title: "Dahab: Blue Hole Snorkeling & Chill Day",
    badge: "",
    reviews: 1450,
    duration: "Full Day",
    price: 150,
    image: "/images/dahab.jpg",
    desc: "Chill vibes, amazing snorkeling, and the famous Blue Hole.",
    keywords: "دهب بلو هول dahab blue hole",
  },
  {
    id: 13,
    title: "Bahariya Oasis: White & Black Desert Camping",
    badge: "Bestseller",
    reviews: 980,
    duration: "2 Days",
    price: 290,
    image: "/images/whitedesert.jpg",
    desc: "Camp under the stars between the white mushroom rocks and black volcanic hills.",
    keywords:
      "الواحات البحرية الصحراء البيضاء السوداء تخييم white black desert bahariya",
  },
];

function TourCard({ tour, onBook }) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="bg-white rounded-xl overflow-hidden cursor-pointer group">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-[240px] object-cover group-hover:scale-105 transition duration-500"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md text-[18px]"
        >
          {liked ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-text" />
          )}
        </button>
        {tour.badge && (
          <span className="absolute bottom-3 left-3 bg-emerald-brand text-cream text-[11px] font-bold px-2 py-1 rounded">
            {tour.badge}
          </span>
        )}
      </div>
      <div className="pt-3" onClick={() => onBook(tour)}>
        <div className="flex items-center gap-1.5">
          <div className="flex gap-[2px]">
            <span className="w-3 h-3 rounded-full bg-emerald-brand"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-brand"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-brand"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-brand"></span>
            <span className="w-3 h-3 rounded-full bg-white border border-emerald-brand"></span>
          </div>
          <span className="text-[13px] text-muted">
            {tour.reviews.toLocaleString()} reviews
          </span>
        </div>
        <h3 className="font-bold text-[16px] leading-snug mt-1.5 line-clamp-2 group-hover:underline min-h-[44px] text-text">
          {tour.title}
        </h3>
        <p className="text-[13px] text-muted mt-1">
          {tour.duration} • Free cancellation
        </p>
        <p className="mt-2 text-[14px] text-text">
          from <b className="text-[17px]">${tour.price}</b>{" "}
          <span className="text-muted">per adult</span>
        </p>
        <button
          onClick={() => onBook(tour)}
          className="w-full mt-3 bg-emerald-brand hover:bg-emerald-dark text-cream font-bold py-2.5 rounded-full text-[14px]"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default function App() {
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
      <Hero/>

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
      <BookingForm/>
      <Footer/>
    </div>
  );
}
