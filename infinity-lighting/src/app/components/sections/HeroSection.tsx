import Image from "next/image";
import { siteData } from "@/app/lib/siteData";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-6 pb-12 pt-28 text-slate-100 lg:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.16),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(245,158,11,0.1),_transparent_34%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950 to-slate-950" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            {siteData.city} Lighting Installation
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.9rem]">
            Professional Christmas & Permanent Soffit Lighting in{" "}
            <span className="text-amber-300">{siteData.city}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Infinity Lighting helps homes and businesses shine with clean,
            professional Christmas light installation and permanent soffit
            lighting across {siteData.serviceArea}.
          </p>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-full bg-amber-300 px-7 py-3 text-center font-semibold text-slate-950 shadow-lg shadow-amber-300/10 transition hover:bg-amber-200"
            >
              Request Free Quote
            </a>

            <a
              href="#services"
              className="rounded-full border border-white/20 px-7 py-3 text-center font-semibold text-white transition hover:border-amber-300/50 hover:bg-white/10 hover:text-amber-300"
            >
              View Services
            </a>
          </div>

          <div className="mt-8 grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xl font-bold text-white">Edmonton</p>
              <p>Local service area</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xl font-bold text-white">2 Services</p>
              <p>Christmas & soffit lights</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xl font-bold text-white">Free Quote</p>
              <p>Custom pricing</p>
            </div>
          </div>
        </div>

        <div className="lg:pt-2">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-amber-500/10 sm:p-4">
            <div className="relative aspect-video overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/hero_picture.png"
                alt="Modern Edmonton home with professional Christmas roofline lighting and permanent soffit lighting"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center brightness-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/80 p-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200 sm:text-sm">
                Premium Outdoor Lighting
              </p>

              <p className="max-w-xl text-xl font-bold text-white sm:text-2xl">
                Christmas lights, soffit lights, and custom home glow.
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-200">
                <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-2">
                  Warm Roofline Glow
                </span>

                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">
                  Permanent Soffit Lights
                </span>

                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">
                  Holiday Ready
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="font-bold text-white">Clean Install</p>
              <p className="mt-1">Professional exterior finish.</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="font-bold text-white">Custom Design</p>
              <p className="mt-1">Built around your home.</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="font-bold text-white">Quote First</p>
              <p className="mt-1">No guessing on pricing.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}