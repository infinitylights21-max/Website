import { siteData } from "@/app/lib/siteData";

export default function InquiryForm() {
  const mailtoAction = `mailto:${siteData.email}?subject=${encodeURIComponent(
    "New Inquiry - Infinity Lighting"
  )}`;

  return (
    <section id="contact" className="bg-slate-950 px-6 py-08 text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            Request a Quote
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Tell us about your lighting project.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Fill out the form and Infinity Lighting will review your details for
            Christmas light installation or permanent soffit lighting in
            Edmonton.
          </p>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-bold text-white">Contact Details</h3>

            <div className="mt-4 space-y-3 text-slate-300">
              <p>{siteData.location}</p>

              <p>
                Phone:{" "}
                <a
                  href={`tel:${siteData.phonePrimary}`}
                  className="transition hover:text-amber-300"
                >
                  {siteData.phonePrimary}
                </a>{" "}
                /{" "}
                <a
                  href={`tel:${siteData.phoneSecondary}`}
                  className="transition hover:text-amber-300"
                >
                  {siteData.phoneSecondary}
                </a>
              </p>

              <p>
                Email:{" "}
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

        <form
          action={mailtoAction}
          method="post"
          encType="text/plain"
          className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-2xl shadow-amber-500/10 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-white"
              >
                Full Name
              </label>

              <input
                id="name"
                required
                type="text"
                name="Full Name"
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-amber-300"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-white"
              >
                Email Address
              </label>

              <input
                id="email"
                required
                type="email"
                name="Email"
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-amber-300"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-white"
              >
                Phone Number
              </label>

              <input
                id="phone"
                required
                type="tel"
                name="Phone"
                placeholder="780-000-0000"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-amber-300"
              />
            </div>

            <div>
              <label
                htmlFor="city"
                className="mb-2 block text-sm font-semibold text-white"
              >
                City
              </label>

              <input
                id="city"
                required
                type="text"
                name="City"
                defaultValue="Edmonton"
                placeholder="Edmonton"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-amber-300"
              />
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="service"
              className="mb-2 block text-sm font-semibold text-white"
            >
              Service Needed
            </label>

            <select
              id="service"
              name="Service Needed"
              defaultValue="Christmas Light Installation"
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none focus:border-amber-300"
            >
              <option value="Christmas Light Installation">
                Christmas Light Installation
              </option>
              <option value="Permanent Soffit Lighting">
                Permanent Soffit Lighting
              </option>
              <option value="Residential Outdoor Lighting">
                Residential Outdoor Lighting
              </option>
              <option value="Commercial Holiday Lighting">
                Commercial Holiday Lighting
              </option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </div>

          <div className="mt-5">
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-semibold text-white"
            >
              Project Details
            </label>

            <textarea
              id="message"
              required
              name="Project Details"
              placeholder="Tell us about your home, lighting style, timeline, or any questions..."
              rows={6}
              className="w-full resize-none rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-amber-300"
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-amber-300 px-7 py-4 font-semibold text-slate-950 shadow-lg shadow-amber-300/10 transition hover:bg-amber-200"
          >
            Send Inquiry
          </button>

          <p className="mt-4 text-center text-sm text-slate-400">
            This will open an email draft with your inquiry details. A direct
            website form connection can be added later.
          </p>
        </form>
      </div>
    </section>
  );
}