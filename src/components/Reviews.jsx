const reviews = [
  {
    name: "Rami",
    country: "Pakistan",
    tour: "Fayoum Tour",
    date: "November 2026",
    source: "WhatsApp",
    text: "The tour was amazing, thank you for your suggestion going to Fayoum. It's really worth it!",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-gold-dark">
          Guest Reviews
        </p>
        <h2 className="mt-3 text-center text-3xl font-bold text-emerald-brand md:text-4xl">
          What Our Travelers Say
        </h2>

        <div className="mx-auto mt-12 grid max-w-xl gap-6">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="rounded-2xl border border-gold/30 bg-cream p-8 shadow-sm"
            >
              <p className="text-4xl leading-none text-gold-dark">“</p>
              <p className="mt-2 text-lg leading-relaxed text-text">
                {review.text}
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-gold/30 pt-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-brand font-semibold text-cream">
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold text-text">{review.name}</p>
                  <p className="text-sm text-muted">
                    {review.country} · {review.tour} · {review.date}
                  </p>
                </div>
                <span className="ml-auto text-sm font-medium text-emerald-brand">
                  ✓ Verified guest
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
