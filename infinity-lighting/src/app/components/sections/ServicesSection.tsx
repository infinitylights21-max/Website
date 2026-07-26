import Image from "next/image";

const services = [
  {
    title: "Christmas Light Installation",
    description:
      "Professional seasonal Christmas light installation for Edmonton homes, rooflines, garages, trees, and outdoor spaces.",
    image: "/images/Red_Light_House.jpeg",
    features: ["Rooflines", "Holiday Displays", "Seasonal Setup"],
  },
  {
    title: "Permanent Soffit Lighting",
    description:
      "Clean, modern permanent soffit lighting for year-round curb appeal, holidays, accent lighting, and special occasions.",
    image: "/images/RGB_Light.jpeg",
    features: ["Year-Round", "Colour Scenes", "Modern Exterior"],
  },
  {
    title: "Residential Outdoor Lighting",
    description:
      "Custom lighting options for houses, garages, patios, rooflines, and front-facing home features.",
    image: "/images/RGB_Lights.jpeg",
    features: ["Homes", "Garages", "Patios"],
  },
  {
    title: "Commercial Holiday Lighting",
    description:
      "Professional exterior and holiday lighting solutions for Edmonton businesses, storefronts, and commercial properties.",
    image: "/images/new_RGB_Light.png",
    features: ["Businesses", "Storefronts", "Custom Quotes"],
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-28 bg-slate-950 px-6 py-08 text-slate-100"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
              Services & Project Preview
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
              Lighting services for every season.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-300 lg:ml-auto">
            Infinity Lighting provides Christmas light installation and
            permanent soffit lighting for Edmonton homes and businesses. Browse
            our core services and preview the type of lighting look we can
            create for your property.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-amber-300/30 hover:bg-white/[0.07]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={service.image}
                  alt={`${service.title} by Infinity Lighting in Edmonton`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/30 bg-slate-950/80 text-lg font-bold text-amber-300 backdrop-blur-md">
                  {index + 1}
                </div>
              </div>

              <div className="p-6 md:p-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                  Infinity Lighting
                </p>

                <h3 className="text-2xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-300">
                  {service.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-200"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-6 inline-flex rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-300/10 transition hover:bg-amber-200"
                >
                  Request Quote
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm leading-6 text-slate-400">
          More real project photos can be added here when the client provides
          completed installation images.
        </p>
      </div>
    </section>
  );
}