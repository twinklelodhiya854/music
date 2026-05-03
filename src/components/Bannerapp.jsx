

import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Songs", path: "/songs" },
  { label: "Artists", path: "/artists" },
  { label: "Albums", path: "/albums" },
  { label: "Playlists", path: "/playlists" },
];

export default function Bannerapp() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section className="relative min-h-[820px] overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <img
          alt="Legendary Indian Singers"
          className="h-full w-full object-cover brightness-75"
          src="https://engage4more.com/blog/wp-content/uploads/2022/10/singers_banner_1280x478-1.jpg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.24),_transparent_42%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[820px] max-w-[1400px] flex-col px-6 py-8 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-fuchsia-500 to-violet-600 shadow-[0_20px_60px_rgba(168,85,247,0.25)]">
              <span className="text-2xl">♪</span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-slate-300">God&apos;s Plan</p>
              <p className="font-semibold text-xl">The sound of your story</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.18em] text-slate-300 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-white border-b border-white/30 pb-1"
                    : "transition-colors duration-200 hover:text-white"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15">
              Sign in
            </button>
            <button className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white shadow-lg shadow-white/5 transition hover:bg-white/15">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/15 md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-2xl">
              {isMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </header>

        {isMenuOpen && (
          <div className="mt-4 rounded-3xl border border-white/10 bg-slate-950/95 p-4 text-sm uppercase tracking-[0.18em] text-slate-300 shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "block rounded-xl bg-white/10 px-4 py-3 text-white"
                      : "block rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-white/10 hover:text-white"
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <button className="rounded-full border border-white/15 bg-white/10 px-4 py-3 text-sm text-white transition hover:bg-white/15">
                Sign in
              </button>
              <button className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white shadow-lg shadow-white/5 transition hover:bg-white/15">
                <span className="material-symbols-outlined">account_circle</span>
              </button>
            </div>
          </div>
        )}

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-fuchsia-500/30 bg-white/5 px-4 py-2 text-sm text-fuchsia-200">
              <span className="mr-3 inline-flex h-2.5 w-2.5 rounded-full bg-fuchsia-400 animate-pulse" />
              Featured Artist: Arijit Singh
            </div>

            <div className="max-w-xl space-y-6">
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Feel the <span className="text-fuchsia-400">Music</span>, live the moment.
              </h1>
              <p className="text-lg leading-8 text-slate-300">
                Experience Indian melodies with a premium modern interface. Stream the latest hits,
                playlists, and curated vibes all in one place.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-fuchsia-500 px-8 py-4 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(236,72,153,0.22)] transition hover:bg-fuchsia-400">
                  Listen Now
                </button>
                <button className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm text-white transition hover:border-fuchsia-400/50 hover:bg-white/10">
                  View Artist
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Listeners</p>
                <p className="mt-3 text-3xl font-semibold">25K+</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Tracks</p>
                <p className="mt-3 text-3xl font-semibold">1.2K</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Top Charts</p>
                <p className="mt-3 text-3xl font-semibold">Weekly</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400" />

            <div className="flex h-full flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Featured song</p>
                  <h2 className="mt-2 text-3xl font-semibold text-white">Heeriya</h2>
                  <p className="mt-2 text-sm text-slate-300">Arijit Singh • Indian Pop</p>
                </div>

                <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-fuchsia-500 to-violet-600 shadow-[0_30px_80px_rgba(168,85,247,0.35)]" />
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-5">
                <div className="flex items-center justify-between text-sm uppercase tracking-[0.2em] text-slate-500">
                  <span>Progress</span>
                  <span>2:14 / 4:32</span>
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400" />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <button className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
                    <span className="material-symbols-outlined text-2xl">skip_previous</span>
                  </button>
                  <button className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white shadow-lg shadow-fuchsia-500/30 transition hover:scale-105">
                    <span className="material-symbols-outlined text-3xl">play_arrow</span>
                  </button>
                  <button className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
                    <span className="material-symbols-outlined text-2xl">skip_next</span>
                  </button>
                </div>

                <div className="hidden items-center gap-2 text-slate-300 sm:flex">
                  <span className="material-symbols-outlined">volume_up</span>
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
