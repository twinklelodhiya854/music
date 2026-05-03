import { Link } from "react-router-dom";
import Bannerapp from "../components/Bannerapp";

const playlists = [
  {
    title: "Night Drive",
    description: "Synthwave beats for late nights",
    accent: "from-purple-500 to-fuchsia-500",
  },
  {
    title: "Chill Lounge",
    description: "Soft vocals and relaxing rhythms",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    title: "Bollywood Vibes",
    description: "Top hits and evergreen tracks",
    accent: "from-yellow-400 to-orange-500",
  },
];

const trendingSongs = [
  { title: "Heeriye", artist: "Arijit Singh", duration: "3:21" },
  { title: "Tum Kya Mile", artist: "Shreya Ghoshal", duration: "2:58" },
  { title: "Satranga", artist: "Arijit Singh", duration: "3:42" },
  { title: "Chaleya", artist: "Anirudh Ravichander", duration: "3:08" },
];

const topArtists = [
  {
    name: "Arijit Singh",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Shreya Ghoshal",
    image:
      "https://images.unsplash.com/photo-1518183214770-9cffbec72538?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sonu Nigam",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sunidhi Chauhan",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Bannerapp />

      <main className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <section className="grid gap-6 lg:grid-cols-3 lg:gap-8 mb-12">
          {playlists.map((playlist) => (
            <article
              key={playlist.title}
              className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.24)] transition hover:-translate-y-1 hover:border-white/20"
            >
              <div className={`mb-4 h-2.5 w-16 rounded-full bg-linear-to-r ${playlist.accent}`} />
              <h2 className="text-2xl font-semibold text-white">{playlist.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{playlist.description}</p>
              <Link
                to="/playlists"
                className="mt-6 inline-flex items-center rounded-full bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(236,72,153,0.24)] transition hover:bg-fuchsia-400"
              >
                Open playlist
              </Link>
            </article>
          ))}
        </section>

        <section className="mb-16 rounded-4xl border border-white/10 bg-slate-900/60 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.26em] text-fuchsia-300">Trending Now</p>
              <h2 className="mt-4 text-4xl font-semibold text-white">Fresh hits from India</h2>
              <p className="mt-4 max-w-2xl text-slate-300">
                Browse the latest trending songs and play your favorites instantly with a sleek music experience.
              </p>
            </div>
            <Link
              to="/songs"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-400/40 hover:bg-white/10"
            >
              View all songs
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trendingSongs.map((song) => (
              <article key={song.title} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-left transition hover:-translate-y-1 hover:bg-white/10">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{song.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{song.artist}</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">{song.duration}</span>
                </div>
                <button className="mt-6 inline-flex items-center rounded-full bg-fuchsia-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-fuchsia-400">
                  Play
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.26em] text-cyan-300">Top artists</p>
              <h2 className="mt-4 text-4xl font-semibold text-white">Legends you love</h2>
            </div>
            <p className="max-w-xl text-slate-400">
              Discover your favorite singers and explore curated collections from the best artists in the industry.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {topArtists.map((artist) => (
              <div key={artist.name} className="group overflow-hidden rounded-4xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-white/20">
                <img src={artist.image} alt={artist.name} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Artist</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{artist.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-4xl border border-white/10 bg-white/5 p-8 text-center text-slate-300 shadow-[0_30px_60px_rgba(0,0,0,0.18)]">
          <p className="text-sm uppercase tracking-[0.24em] text-fuchsia-300">God&apos;s Plan</p>
          <p className="mt-4 text-lg text-white">
            A modern music experience with sleek design, curated playlists, and all your favorite songs in one place.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default Home;