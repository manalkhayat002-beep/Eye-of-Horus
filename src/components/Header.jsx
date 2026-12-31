export default function Header() {
  return (
    <header className="bg-emerald-brand text-white px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <span className="text-4xl text-gold leading-none">𓂀</span>
        <div className="font-display font-bold text-xl leading-none">
          Eye of Horus <span className="text-gold">TOURS</span>
        </div>
      </div>
      <nav className="hidden md:flex gap-12 text-sm font-medium">
        <a href="/#tours" className="hover:text-gold">Tours</a>
        <a href="/#why" className="hover:text-gold">Why Us</a>
        <a href="/#reviews" className="hover:text-gold">Reviews</a>
        <a href="/#faq" className="hover:text-gold">FAQ</a>
      </nav>
      <button className="bg-cream text-[#4A3520] px-5 py-2 rounded-full font-bold text-sm">Book Now</button>
    </header>
  )
};