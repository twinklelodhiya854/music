import { useMemo, useState } from "react";
import { songs } from "../data/musicData";

export default function Songs() {
  const [query, setQuery] = useState("");
  const [likes, setLikes] = useState({});

  const filteredSongs = useMemo(
    () =>
      songs.filter((song) =>
        [song.title, song.artist, song.album]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [query]
  );

  const toggleLike = (id) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col gap-6 rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.2)] lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.26em] text-fuchsia-300">Songs</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Browse the full music library</h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Search all songs, like favorites, and queue your next track with a clean listening experience.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="sr-only" htmlFor="song-search">
              Search songs
            </label>
            <input
              id="song-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search songs, albums, artists"
              className="w-full rounded-full border border-white/15 bg-slate-950/80 px-5 py-3 text-white placeholder:text-slate-500 focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20 sm:w-80"
            />
          </div>
        </div>

        <div className="grid gap-4">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              className="grid gap-4 rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)] sm:grid-cols-[auto_1fr_auto] sm:items-center"
            >
              <div className="flex items-center gap-4">
                <img src={song.cover} alt={song.title} className="h-20 w-20 rounded-3xl object-cover" />
                <div>
                  <h2 className="text-2xl font-semibold text-white">{song.title}</h2>
                  <p className="mt-2 text-sm text-slate-400">{song.artist} • {song.album}</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm uppercase tracking-[0.2em] text-slate-300">{song.duration}</span>
                <button className="rounded-full bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400">
                  Play
                </button>
              </div>
              <button
                type="button"
                onClick={() => toggleLike(song.id)}
                className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                aria-label={likes[song.id] ? "Unlike song" : "Like song"}
              >
                <span className="material-symbols-outlined">
                  {likes[song.id] ? "favorite" : "favorite_border"}
                </span>
              </button>
            </div>
          ))}
          {filteredSongs.length === 0 && (
            <div className="rounded-4xl border border-white/10 bg-slate-900/60 p-8 text-center text-slate-300">
              No songs matched your search. Try another keyword.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
