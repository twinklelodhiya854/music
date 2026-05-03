import React from "react";
import { Link } from "react-router-dom";

export default function Footerapp() {
  return (
    <>
    <>
      <footer className="bg-slate-950 border-t border-white/5 py-16 px-6 sm:px-8 lg:px-12">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-[#BD00FF] to-fuchsia-500 bg-clip-text text-transparent mb-6 block">
          God's Plan
        </span>
            <p className="text-slate-400 text-sm max-w-sm mb-8">
          The next generation of music streaming. Uncompromising quality,
          cinematic visuals, and the sounds you love.
        </p>
        <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-fuchsia-500/20 hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-fuchsia-500/20 hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined">share</span>
            </a>
            <a className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-fuchsia-500/20 hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined">podcasts</span>
            </a>
        </div>
      </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li>
                <Link className="hover:text-white transition-colors" to="/artists">
                  Artists
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" to="/albums">
                  Top Albums
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" to="/songs">
                  Latest Release
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" to="/playlists">
                  Subscription
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400">
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Help Center
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
    </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-white/40 text-sm">
          © 2024 GOD'S PLAN MUSIC. ALL RIGHTS RESERVED.
        </div>
      </footer>
      <div className="fixed bottom-0 left-0 w-full z-[100] bg-[#0A0A0B]/40 backdrop-blur-2xl border-t border-white/15 shadow-[0_-10px_40px_rgba(189,0,255,0.15)] px-4 py-4 sm:px-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4 w-full md:w-1/4">
          <img
            alt="Current Song"
            className="w-14 h-14 rounded-lg object-cover"
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80"
          />
          <div>
            <h4 className="text-white font-semibold leading-tight">Heeriye</h4>
            <p className="text-slate-400 text-sm">Arijit Singh</p>
          </div>
          <button className="text-white/40 hover:text-white transition-all">
            <span className="material-symbols-outlined">favorite</span>
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 w-full md:w-1/2">
          <div className="flex items-center justify-center gap-6">
            <button className="text-white/40 hover:text-white transition-all">
              <span className="material-symbols-outlined">shuffle</span>
            </button>
            <button className="text-white/70 hover:text-white transition-all transform active:scale-90">
              <span className="material-symbols-outlined text-3xl">skip_previous</span>
            </button>
            <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              <span className="material-symbols-outlined text-4xl">play_arrow</span>
            </button>
            <button className="text-white/70 hover:text-white transition-all transform active:scale-90">
              <span className="material-symbols-outlined text-3xl">skip_next</span>
            </button>
            <button className="text-white/40 hover:text-white transition-all">
              <span className="material-symbols-outlined">repeat</span>
            </button>
          </div>
          <div className="w-full flex items-center gap-4">
            <span className="text-white/40 text-xs font-mono">2:14</span>
            <div className="flex-1 h-1 bg-white/10 rounded-full relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 left-0 h-full w-[45%] bg-fuchsia-500 group-hover:bg-fuchsia-400 transition-colors" />
              <div className="absolute top-1/2 left-[45%] -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-white/40 text-xs font-mono">4:32</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-4 w-full md:w-1/4">
          <button className="text-white/40 hover:text-white transition-all">
            <span className="material-symbols-outlined">lyrics</span>
          </button>
          <button className="text-white/40 hover:text-white transition-all">
            <span className="material-symbols-outlined">queue_music</span>
          </button>
          <div className="flex items-center gap-2 w-32">
            <span className="material-symbols-outlined text-white/40">volume_up</span>
            <div className="flex-1 h-1 bg-white/10 rounded-full">
              <div className="h-full w-[70%] bg-white/60" />
            </div>
          </div>
          <button className="text-white/40 hover:text-white transition-all">
            <span className="material-symbols-outlined">fullscreen</span>
          </button>
        </div>
      </div>
</>

    </>
  )
}

