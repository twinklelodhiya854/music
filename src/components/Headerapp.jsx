import { useState } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Songs", to: "/songs" },
  { label: "Artists", to: "/artists" },
  { label: "Albums", to: "/albums" },
  { label: "Playlists", to: "/playlists" },
  { label: "Contact", to: "/contact" },
];

export default function Headerapp() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl px-6 py-4 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-12">
          <span className="text-2xl font-bold bg-gradient-to-r from-[#8510b0] to-fuchsia-500 bg-clip-text text-transparent font-['Space_Grotesk'] tracking-tight">
            God's Plan
          </span>
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  isActive
                    ? "text-[#BD00FF] border-b-2 border-[#BD00FF] pb-1 font-bold font-['Space_Grotesk'] tracking-tight"
                    : "text-white/70 hover:text-white transition-colors font-['Space_Grotesk'] tracking-tight"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
              search
            </span>
            <input
              className="bg-white/10 border border-white/20 rounded-full py-2 pl-10 pr-4 w-64 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 transition-all"
              placeholder="Search songs, artists, albums"
              aria-label="Search music"
            />
          </div>

          <button className="hidden text-white/70 hover:text-white transition-all transform active:scale-95 md:inline-flex">
            <span className="material-symbols-outlined text-3xl">account_circle</span>
          </button>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/15 md:hidden"
            aria-label={isMobileOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setIsMobileOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-2xl">
              {isMobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div className="mt-4 rounded-3xl border border-white/10 bg-slate-950/95 p-4 text-sm uppercase tracking-[0.18em] text-slate-300 shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                onClick={() => setIsMobileOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "block rounded-xl px-4 py-3 bg-white/10 text-white"
                    : "block rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-white/10 hover:text-white"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}


