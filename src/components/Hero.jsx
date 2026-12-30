import { Link } from "react-router-dom";
import {
  FaCar,
  FaStar,
  FaRegEye,
  FaArrowRight,
  FaCalendarAlt,
  FaCompass,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden lg:min-h-[100svh]">
      <img
        src="/images/people/heroo.jpg"
        alt="Pyramids of Giza"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[72%_center] lg:object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/45 lg:bg-gradient-to-r lg:from-black/60 lg:via-black/30 lg:to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-28 sm:px-8 md:pt-32 lg:px-10">
        <div className="max-w-4xl text-center lg:text-left">
          <h1 className="font-display text-[42px] font-bold normal-case leading-[1.05] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)] sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[92px]">
            Discover Egypt,
            <span className="block italic text-white">
              Live the Experience.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)] sm:text-base md:text-lg lg:mx-0 lg:text-xl">
            Explore the wonders of Egypt with unforgettable private tours,
            authentic experiences, and personalized journeys. From the iconic
            Pyramids of Giza to the beauty of Luxor and Aswan, let us make your
            Egyptian adventure truly special.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#tours"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-brand px-7 py-3.5 font-bold text-white shadow-lg transition hover:bg-sand hover:text-white"
            >
              <FaCompass /> Explore Our Tours <FaArrowRight size={14} />
            </a>
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/70 bg-black/20 px-7 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-emerald-brand"
            >
              <FaCalendarAlt /> Book Your Trip
            </Link>
          </div>

          <div className="mx-auto mt-10 grid max-w-xl grid-cols-3 text-white lg:mx-0">
            <div className="px-2 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-brand text-white shadow-lg">
                <FaCar size={20} />
              </span>
              <p className="mt-2 text-xs font-semibold leading-snug [text-shadow:0_1px_6px_rgba(0,0,0,0.6)] sm:text-sm">
                Private
                <br />
                Transportation
              </p>
            </div>
            <div className="border-x border-white/40 px-2 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-brand text-white shadow-lg">
                <FaStar size={18} />
              </span>
              <p className="mt-2 text-xs font-semibold leading-snug [text-shadow:0_1px_6px_rgba(0,0,0,0.6)] sm:text-sm">
                Personalized
                <br />
                Tours
              </p>
            </div>
            <div className="px-2 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-brand text-white shadow-lg">
                <FaRegEye size={20} />
              </span>
              <p className="mt-2 text-xs font-semibold leading-snug [text-shadow:0_1px_6px_rgba(0,0,0,0.6)] sm:text-sm">
                Authentic Egyptian
                <br />
                Experiences
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
