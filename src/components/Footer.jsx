export default function Footer() {
  return (
    <footer className="bg-emerald-brand text-white py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-gold text-emerald-brand w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold">
              𓂀
            </span>
            <div className="font-display font-bold text-xl leading-none">
              Eyad Pyramids <span className="text-gold">Tours</span>
            </div>
          </div>
          <p className="text-sm text-white/70 mt-3">
            Private tours in Egypt with expert guides, luxury comfort and
            transparent prices.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-gold mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <a href="#tours">Popular Tours</a>
            <a href="#why">Why Choose Us</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-gold mb-3">Contact Us</h4>
          <div className="flex flex-col gap-2 text-sm">
            <span>💬 WhatsApp Us</span>
            <span>✉️ info@horuseyetours.com</span>
            <span>📍 Cairo, Egypt</span>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-white/50 mt-8 border-t border-white/10 pt-4">
        © 2026 Eyad Pyramids Tours. All rights reserved.
      </div>
    </footer>
  );
}
