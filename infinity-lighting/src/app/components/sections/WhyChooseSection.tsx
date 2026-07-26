const reasons = [
  {
    title: "Clean Installation",
    description:
      "Lighting is installed with a clean, professional look so your home feels premium from the street.",
  },
  {
    title: "Seasonal & Permanent Options",
    description:
      "Choose between Christmas light installation or permanent soffit lighting for year-round use.",
  },
  {
    title: "Local Edmonton Service",
    description:
      "Infinity Lighting serves Edmonton homeowners and businesses with exterior lighting solutions.",
  },
  {
    title: "Quote-Based Pricing",
    description:
      "Get a rough estimate online, then request a final quote based on your property and lighting needs.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
              Why Choose Us
            </p>

            <h2 className="text-3xl font-bold md:text-5xl">
              Lighting designed to make your property stand out.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-300">
              Infinity Lighting helps Edmonton homes and businesses create a
              brighter, cleaner, and more welcoming exterior with professional
              holiday and soffit lighting.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block rounded-full text-slate-950-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              Request a Quote
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-lg font-bold text-amber-200">
                  {index + 1}
                </div>

                <h3 className="text-xl font-bold text-slate-950">
                  {reason.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-300">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}