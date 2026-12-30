import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function TourCard({ tour, onBook }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/tour/${tour.id}`)}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group cursor-pointer flex flex-col h-full active:scale-[0.99]"
    >
      <div className="relative overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          loading="lazy"
          decoding="async"
          className="w-full h-[220px] object-cover group-hover:scale-105 transition duration-500"
        />
        {tour.badge && (
          <span className="absolute top-3 left-3 bg-emerald-brand text-cream text-[11px] font-bold px-3 py-1.5 rounded-full">
            {tour.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-gold text-white text-[11px] font-bold px-3 py-1.5 rounded-full">
          From ${tour.price}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-muted text-[12px] flex items-center gap-1">
          <FaMapMarkerAlt className="text-gold" /> {tour.location}
        </p>
        <h3 className="font-display text-emerald-dark text-[18px] leading-snug mt-1 line-clamp-1">
          {tour.title}
        </h3>

        <div className="flex flex-wrap gap-2 mt-3">
          {tour.places?.map((place) => (
            <span
              key={place.name}
              className="flex items-center gap-1 bg-cream text-emerald-dark text-[11px] font-bold px-2.5 py-1.5 rounded-full"
            >
              <place.Icon className="text-gold text-[13px]" />
              {place.name}
            </span>
          ))}
        </div>

        <p className="text-muted text-[13px] leading-relaxed mt-3 line-clamp-2 min-h-[38px]">
          {tour.desc}
        </p>

        <p className="text-emerald-brand text-[13px] font-bold mt-3 mb-4">
          {tour.places?.some((place) => place.history)
            ? "View History & Places →"
            : "View Places →"}
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onBook(tour);
          }}
          className="w-full bg-emerald-brand hover:bg-sand text-cream font-bold py-3 rounded-full text-[14px] transition mt-auto"
        >
          Book Now →
        </button>
      </div>
    </div>
  );
}
