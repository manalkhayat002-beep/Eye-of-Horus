import { FaHotel } from "react-icons/fa";

export default function HotelFloatingButton() {
  return (
    <a
      href="https://www.booking.com/Share-F0sDFpo"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-[9999] flex items-center gap-1.5 sm:gap-2 rounded-full px-4 py-2.5 sm:px-5 sm:py-3.5 font-body text-[13px] sm:text-[15px] font-bold text-emerald-dark shadow-[0_8px_25px_rgba(0,0,0,0.35)] bg-[linear-gradient(110deg,#C1965A,#E8D3A8,#C1965A)] bg-[length:200%_200%] animate-shine hover:scale-105 active:scale-95 transition-transform"
    >
      <FaHotel className="text-base sm:text-lg shrink-0" />
      Book Now•<br />Eyad Pyramids View
    </a>
  );
}