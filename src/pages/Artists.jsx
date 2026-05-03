import { useMemo, useState } from "react";
import { artists } from "../data/musicData";

export default function Artists() {
  const [query, setQuery] = useState("");

  const filteredArtists = useMemo(
    () =>
      artists.filter((artist) =>
        [artist.name, artist.bio, artist.songs.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [query]
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <div className="mb-10 rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.2)]">
          <p className="text-sm uppercase tracking-[0.26em] text-fuchsia-300">Artists</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Meet the voices behind the music</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Discover artist profiles, their signature songs, and the stories behind every track.
          </p>
          <div className="mt-6 max-w-md">
            <label className="sr-only" htmlFor="artist-search">
              Search artists
            </label>
            <input
              id="artist-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search artists or songs"
              className="w-full rounded-full border border-white/15 bg-slate-950/80 px-5 py-3 text-white placeholder:text-slate-500 focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {filteredArtists.map((artist) => (
            <article key={artist.id} className="rounded-4xl border border-white/10 bg-white/5 overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.2)]">
              <img src={artist.image} alt={artist.name} className="h-80 w-full object-cover" />
              <div className="p-6">
                <h2 className="text-3xl font-semibold text-white">{artist.name}</h2>
                <p className="mt-4 text-slate-300">{artist.bio}</p>
                <div className="mt-6 rounded-3xl bg-slate-950/80 p-4">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Top songs</p>
                  <ul className="mt-4 space-y-3">
                    {artist.songs.map((song) => (
                      <li key={song} className="flex items-center justify-between rounded-3xl bg-white/5 px-4 py-3">
                        <span>{song}</span>
                        <span className="text-slate-400 text-sm">Play</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredArtists.length === 0 && (
          <div className="mt-6 rounded-4xl border border-white/10 bg-slate-900/60 p-8 text-center text-slate-300">
            No artists found for that search.
          </div>
        )}
      </main>
    </div>
  );
}
