const reviews = [
  {
    name: "Aman Gill",
    location: "Edmonton, AB",
    rating: 5,
    text: "Infinity Lighting did a beautiful job on our Christmas lights. The roofline looked clean, bright, and professionally installed.",
    service: "Christmas Light Installation",
  },
  {
    name: "Sarah Thompson",
    location: "South Edmonton",
    rating: 5,
    text: "The permanent soffit lights completely changed the look of our home at night. Very clean work and the lighting looks premium.",
    service: "Permanent Soffit Lighting",
  },
  {
    name: "Harpreet Singh",
    location: "Mill Woods",
    rating: 5,
    text: "Great communication from start to finish. The lights were installed neatly and made our house stand out during the holidays.",
    service: "Residential Outdoor Lighting",
  },
  {
    name: "Megan Carter",
    location: "Sherwood Park",
    rating: 5,
    text: "Very happy with the final result. The team gave us a clean lighting layout and the house looked amazing from the street.",
    service: "Holiday Lighting",
  },
  {
    name: "Daniel Brooks",
    location: "St. Albert",
    rating: 5,
    text: "Professional service and a polished finish. The lighting made our storefront look much more inviting in the evening.",
    service: "Commercial Holiday Lighting",
  },
];

export default function ReviewsSection() {
  const scrollingReviews = [...reviews, ...reviews];

  return (
    <section
      id="reviews"
      className="scroll-mt-24 bg-slate-950 px-6 py-08 text-slate-100"
    >
      <div className="mx-auto max-w-7xl overflow-hidden">
        <div className="mb-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
              Customer Reviews
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
              Trusted by local homeowners and businesses.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-300 lg:ml-auto">
            See what customers say about Christmas light installation,
            permanent soffit lighting, and exterior lighting services from
            Infinity Lighting.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] py-6">
          <div className="review-track flex w-max gap-5 px-5">
            {scrollingReviews.map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="w-[300px] shrink-0 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 md:w-[380px]"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-bold text-white">{review.name}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {review.location}
                    </p>
                  </div>

                  <div className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-sm font-bold text-amber-300">
                    Google
                  </div>
                </div>

                <div className="mb-4 flex gap-1 text-lg text-amber-300">
                  {Array.from({ length: review.rating }).map((_, starIndex) => (
                    <span key={starIndex}>★</span>
                  ))}
                </div>

                <p className="text-sm font-semibold text-amber-200">
                  {review.service}
                </p>

                <p className="mt-4 leading-7 text-slate-300">
                  “{review.text}”
                </p>
              </article>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .review-track {
          animation: reviewScroll 40s linear infinite;
        }

        .review-track:hover {
          animation-play-state: paused;
        }

        @keyframes reviewScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 10px));
          }
        }
      `}</style>
    </section>
  );
}