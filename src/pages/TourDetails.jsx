import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaMapMarkerAlt, FaArrowLeft, FaTimes } from "react-icons/fa";
import { tours } from "../data/tours";

export default function TourDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tour = tours.find((t) => t.id === Number(id));
  const [bigImage, setBigImage] = useState(null);

  useEffect(() => window.scrollTo(0, 0), [id]);

  if (!tour) return <p className="p-20 text-center">Tour not found</p>;

  return (
    <div className="bg-cream min-h-screen pb-24">
      <div className="relative">
        <img
          src={tour.image}
          alt={tour.title}
          onClick={() => setBigImage(tour.image)}
          className="w-full h-[320px] md:h-[460px] object-cover  object-[center-70%] cursor-pointer"
        />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 bg-white/90 w-10 h-10 rounded-full flex items-center justify-center"
        >
          <FaArrowLeft />
        </button>
        {tour.badge && (
          <span className="absolute bottom-4 left-4 bg-emerald-brand text-cream text-[11px] font-bold px-3 py-1.5 rounded-full">
            {tour.badge}
          </span>
        )}
      </div>

      <main className="max-w-3xl mx-auto px-4 py-6">
        <p className="text-muted text-[13px] flex items-center gap-1">
          <FaMapMarkerAlt className="text-gold" /> {tour.location}
        </p>

        <h1 className="font-display text-emerald-dark text-[28px] leading-tight mt-1">
          {tour.title}
        </h1>

        <p className="text-muted text-[15px] leading-relaxed mt-3">
          {tour.desc}
        </p>

        <h2 className="font-bold text-emerald-brand text-[20px] mt-8">
          Places you will visit
        </h2>

        <div className="mt-4 space-y-8">
          {tour.places?.map((place) => (
            <article
              key={place.name}
              className="bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              <img
                src={place.image || tour.image}
                alt={place.name}
                onClick={() => setBigImage(place.image || tour.image)}
                className="w-full h-auto max-h-[420px] object-contain bg-black/5 cursor-pointer"
              />
              <div className="p-4">
                <h3 className="font-display text-emerald-dark text-[20px] flex items-center gap-2">
                  <place.Icon className="text-gold" /> {place.name}
                </h3>
                <p className="text-muted text-[14px] leading-relaxed mt-2">
                  {place.text ||
                    "One of the highlights of this tour, explored with your private guide."}
                </p>

                {(place.king || place.era) && (
                  <p className="text-gold text-[13px] font-bold mt-4">
                    {place.king}
                    {place.king && place.era ? " · " : ""}
                    {place.era}
                  </p>
                )}

                {place.history && (
                  <p className="text-muted text-[14px] leading-relaxed mt-2">
                    {place.history}
                  </p>
                )}

                {place.highlights?.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {place.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-muted text-[14px] leading-relaxed flex gap-2"
                      >
                        <span className="text-gold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gold/20 px-4 py-3 z-40">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <p className="text-[14px]">
            From <b className="text-[20px] text-emerald-dark">${tour.price}</b>{" "}
            / person
          </p>
          <Link
            to={`/?book=${tour.id}`}
            className="bg-emerald-brand hover:bg-sand text-cream font-bold px-8 py-3 rounded-full"
          >
            Book Now →
          </Link>
        </div>
      </div>

      {bigImage && (
        <div
          onClick={() => setBigImage(null)}
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
        >
          <button className="absolute top-4 right-4 bg-white/90 w-10 h-10 rounded-full flex items-center justify-center">
            <FaTimes />
          </button>
          <img
            src={bigImage}
            alt=""
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}
    </div>
  );
}
