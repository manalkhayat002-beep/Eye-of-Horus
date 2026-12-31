import { useState } from "react";

const faqs = [
  {
    question: "How do I book a tour?",
    answer:
      "Choose your tour, pick a date, and send us your booking request. We will confirm availability and all the details with you on WhatsApp.",
  },
  {
    question: "How can I pay?",
    answer:
      "You can pay in cash before the tour starts, or by Visa card if you prefer.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellation is free up to 24 hours before the tour. If you cancel less than 24 hours before, a 50% fee applies. In case of a no-show, the full amount is charged.",
  },
  {
    question: "What if I need to change my tour date?",
    answer:
      "Message us on WhatsApp as early as possible and we will do our best to move your booking to another date, subject to availability.",
  },
  {
    question: "How can I contact you?",
    answer:
      "The fastest way is WhatsApp. Tap the WhatsApp button on this page and we will reply as soon as possible.",
  },
];

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="rounded-2xl border border-gold/30 bg-white">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-semibold text-text">{faq.question}</span>
        <span className="text-xl font-bold text-gold-dark">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <p className="px-6 pb-6 leading-relaxed text-muted">{faq.answer}</p>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-gold-dark">
          FAQ
        </p>
        <h2 className="mt-3 text-center text-3xl font-bold text-emerald-brand md:text-4xl">
          Frequently Asked Questions
        </h2>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
