import { siteData } from "@/app/lib/siteData";

const navLinks = [
  { label: "Services", href: "#services" },
//   { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <a
          href="#"
          className="text-lg font-bold tracking-tight text-white sm:text-xl"
          aria-label="Infinity Lighting home"
        >
          Infinity<span className="text-amber-300"> Lighting</span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-amber-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={`tel:${siteData.phonePrimary}`}
          className="rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-300/10 transition hover:bg-amber-200 sm:px-5"
        >
          Call Now
        </a>
      </nav>
    </header>
  );
}