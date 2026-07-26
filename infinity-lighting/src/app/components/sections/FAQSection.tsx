const faqs = [
  {
    question: "Do you install Christmas lights in Edmonton?",
    answer:
      "Yes, Infinity Lighting provides Christmas light installation services for homes and businesses in Edmonton. We can help with roofline lighting, exterior lighting, and seasonal holiday displays.",
  },
  {
    question: "Do you offer permanent soffit lighting?",
    answer:
      "Yes, we offer permanent soffit lighting for homeowners who want year-round exterior lighting. Permanent lights can be used for holidays, accent lighting, special events, and everyday curb appeal.",
  },
  {
    question: "Can I get a free quote?",
    answer:
      "Yes, you can request a free quote through the website inquiry form. The estimate calculator gives a rough starting range, and the final quote may depend on your property size, roofline, number of floors, and lighting style.",
  },
  {
    question: "Do you work on residential and commercial properties?",
    answer:
      "Yes, Infinity Lighting can provide lighting services for residential homes and commercial properties, including storefronts, offices, and outdoor business spaces.",
  },
  {
    question: "How much does lighting installation cost?",
    answer:
      "The cost depends on the type of lighting, property size, number of floors, coverage area, and installation difficulty. The website calculator provides a rough estimate, but a final quote is recommended for accurate pricing.",
  },
];

export default function FAQSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            FAQ
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Common questions about lighting installation.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Answers to common questions about Christmas lights, permanent soffit
            lighting, estimates, and service options in Edmonton.
          </p>
        </div>

        <div className="grid gap-5">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
            >
              <h3 className="text-xl font-bold text-slate-950">{faq.question}</h3>

              <p className="mt-3 leading-7 text-slate-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}