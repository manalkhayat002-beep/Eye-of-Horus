import { useState } from "react";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";
import { tours } from "../data/tours";

const WHATSAPP = "201027120027";
const EMAIL = "manalkhayat298@gmail.com";
const ADDRESS = "Pick-up from Eyad Pyramids View, Giza";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    country: "",
    subject: "Tour Booking",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello, I'm ${form.name}%0ACountry: ${form.country}%0A${form.subject}%0A${form.message}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
  };

  const info = [
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      value: "Chat with us anytime",
      link: `https://wa.me/${WHATSAPP}`,
    },
    {
      icon: FaPhoneAlt,
      title: "Phone",
      value: "+20 10 27 1200 27",
      link: "tel:+201027120027",
    },
    { icon: FaEnvelope, title: "Email", value: EMAIL, link: `mailto:${EMAIL}` },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      value: ADDRESS,
      link: "https://www.google.com/maps/search/?api=1&query=Eyad+Pyramids+View+Giza",
    },
    {
      icon: FaClock,
      title: "Working Hours",
      value: "Every day: 8 AM - 10 PM",
      link: null,
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/20";

  return (
    <main className="bg-sand/30">
      {/* Hero */}
      <section className="bg-emerald-brand px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Contact Us</h1>
        <p className="mx-auto mt-4 max-w-2xl text-white/80">
          Have a question about a tour? Want to book your trip in Egypt? Send us
          a message and we will reply as soon as possible.
        </p>
      </section>

      {/* Info Cards */}
      <section className="mx-auto grid max-w-6xl gap-5 px-6 py-12 sm:grid-cols-2 lg:grid-cols-5">
        {info.map(({ icon: Icon, title, value, link }) => {
          const card = (
            <>
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-brand/10 text-emerald-brand">
                <Icon size={20} />
              </span>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 break-words text-sm text-gray-500">{value}</p>
            </>
          );

          const cardClass =
            "rounded-2xl bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg";

          return link ? (
            <a
              key={title}
              href={link}
              target="_blank"
              rel="noreferrer"
              className={cardClass}
            >
              {card}
            </a>
          ) : (
            <div key={title} className={cardClass}>
              {card}
            </div>
          );
        })}
      </section>

      {/* Form + Map */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-8 shadow-sm"
        >
          <h2 className="text-2xl font-bold">Send a Message</h2>
          <p className="mt-2 text-sm text-gray-500">
            Fill the form and it will open WhatsApp with your message ready.
          </p>

          <div className="mt-6 space-y-4">
            <input
              name="name"
              required
              placeholder="Your Name"
              onChange={handleChange}
              className={inputClass}
            />
            <input
              name="country"
              placeholder="Your Country (optional)"
              onChange={handleChange}
              className={inputClass}
            />
            <select
              name="subject"
              onChange={handleChange}
              className={inputClass}
            >
              <option>General Question</option>
              {tours.map((tour) => (
                <option key={tour.id} value={tour.title}>
                  {tour.title}
                </option>
              ))}
            </select>
            <textarea
              name="message"
              required
              rows="5"
              placeholder="Your Message"
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-brand py-3.5 font-bold text-white transition hover:bg-sand hover:text-emerald-brand">
            <FaPaperPlane size={16} /> Send via WhatsApp
          </button>
        </form>

        <div className="min-h-[450px] overflow-hidden rounded-3xl bg-white shadow-sm">
          <iframe
            title="Our Location"
            src="https://www.google.com/maps?q=Eyad+Pyramids+View,Giza,Egypt&output=embed"
            className="h-full min-h-[450px] w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}
