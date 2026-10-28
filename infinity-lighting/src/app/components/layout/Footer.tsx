import { siteData } from "@/app/lib/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-12 text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Infinity<span className="text-amber-300"> Lighting</span>
          </h2>

          <p className="mt-4 max-w-sm leading-7 text-slate-300">
            Professional Christmas light installation and permanent soffit
            lighting services for homes and businesses in Edmonton, Alberta.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Services</h3>

          <ul className="space-y-3 text-slate-300">
            {siteData.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Contact</h3>

          <div className="space-y-3 text-slate-300">
            {/* <p>{siteData.location}</p> */}

            <p>
              <a
                href={`tel:${siteData.phonePrimary}`}
                className="transition hover:text-amber-300"
              >
                {siteData.phonePrimary}
              </a>
            </p>

            <p>
              <a
                href={`tel:${siteData.phoneSecondary}`}
                className="transition hover:text-amber-300"
              >
                {siteData.phoneSecondary}
              </a>
            </p>

            <p>
              <a
                href={`mailto:${siteData.email}`}
                className="break-words transition hover:text-amber-300"
              >
                {siteData.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Infinity Lighting. All rights reserved.
        </p>

        <a
          href="/privacy-policy"
          className="transition hover:text-amber-300"
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}