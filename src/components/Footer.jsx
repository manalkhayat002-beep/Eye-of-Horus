import { Link } from "react-router-dom";
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const quickLinks = [
  { label: "Popular Tours", href: "/#tours" },
  { label: "Why Choose Us", href: "/#why" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
];

const policyLinks = [
  { label: "Booking Policy", to: "/booking-policy" },
  { label: "Privacy Policy", to: "/privacy-policy" },
];

const contactLinks = [
  {
    icon: FaWhatsapp,
    label: "WhatsApp Us",
    href: "https://wa.me/201027120027",
    external: true,
  },
  {
    icon: FaEnvelope,
    label: "eyad.pyramids.tours@gmail.com",
    href: "mailto:eyad.pyramids.tours@gmail.com",
    external: false,
  },
  {
    icon: FaMapMarkerAlt,
    label: "Eyad Pyramids View, Giza",
    href: "https://www.google.com/maps/search/?api=1&query=Eyad+Pyramids+View+Giza",
    external: true,
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="mt-10 bg-emerald-brand py-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-lg font-bold text-emerald-brand">
              𓂀
            </span>
            <div className="font-display text-xl font-bold leading-none">
              Eyad Pyramids <span className="text-gold">Tours</span>
            </div>
          </div>
          <p className="mt-3 text-sm text-white/70">
            Private tours in Egypt with expert guides, luxury comfort and
            transparent prices.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-bold text-gold">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition hover:text-gold-light"
              >
                {link.label}
              </a>
            ))}
            {policyLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="transition hover:text-gold-light"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-bold text-gold">Contact Us</h4>
          <div className="flex flex-col gap-2 text-sm">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="flex items-center gap-2 transition hover:text-gold-light"
                >
                  <Icon className="shrink-0 text-gold" />
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-4 text-center text-xs text-white/50">
        © 2026 Eyad Pyramids Tours. All rights reserved.
      </div>
    </footer>
  );
}
