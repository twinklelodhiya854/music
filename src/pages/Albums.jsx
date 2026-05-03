import { useMemo, useState } from "react";
import { albums } from "../data/musicData";

export default function Albums() {
  const [query, setQuery] = useState("");

  const filteredAlbums = useMemo(
    () =>
      albums.filter((album) =>
        [album.title, album.artist, album.description]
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
          <p className="text-sm uppercase tracking-[0.26em] text-cyan-300">Albums</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Explore album collections</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Browse album covers with curated track lists and play the songs that match your mood.
          </p>
          <div className="mt-6 max-w-md">
            <label className="sr-only" htmlFor="album-search">
              Search albums
            </label>
            <input
              id="album-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search albums or artists"
              className="w-full rounded-full border border-white/15 bg-slate-950/80 px-5 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          {filteredAlbums.map((album) => (
            <article key={album.id} className="rounded-4xl border border-white/10 bg-white/5 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.2)]">
              <img src={album.cover} alt={album.title} className="h-72 w-full object-cover" />
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{album.artist}</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{album.title}</h2>
                <p className="mt-4 text-slate-300">{album.description}</p>
                <div className="mt-6 space-y-3">
                  {album.tracks.map((track) => (
                    <div key={track.title} className="flex items-center justify-between rounded-3xl bg-slate-950/70 px-4 py-3">
                      <div>
                        <p className="font-medium text-white">{track.title}</p>
                        <p className="text-sm text-slate-400">{track.duration}</p>
                      </div>
                      <button className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15">
                        Play
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredAlbums.length === 0 && (
          <div className="mt-6 rounded-4xl border border-white/10 bg-slate-900/60 p-8 text-center text-slate-300">
            There are no albums matching your search.
          </div>
        )}
      </main>
    </div>
  );
}
