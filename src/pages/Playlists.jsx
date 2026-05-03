import { useMemo, useState } from "react";
import { playlists as defaultPlaylists } from "../data/musicData";

export default function Playlists() {
  const [newTitle, setNewTitle] = useState("");
  const [playlists, setPlaylists] = useState(defaultPlaylists);
  const [query, setQuery] = useState("");

  const filteredPlaylists = useMemo(
    () =>
      playlists.filter((playlist) =>
        [playlist.title, playlist.description, playlist.songs.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [query, playlists]
  );

  const createPlaylist = () => {
    if (!newTitle.trim()) return;
    setPlaylists((prev) => [
      {
        id: `playlist-${prev.length + 1}`,
        title: newTitle,
        description: "A fresh playlist created just for you.",
        songs: ["Heeriye", "Tum Kya Mile"],
        accent: "from-fuchsia-500 to-cyan-400",
      },
      ...prev,
    ]);
    setNewTitle("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <div className="mb-10 rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.2)]">
          <p className="text-sm uppercase tracking-[0.26em] text-orange-300">Playlists</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Your curated music collections</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Create playlists, search your favorites, and organize songs by mood or moment.
          </p>
          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto]">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <label className="sr-only" htmlFor="playlist-title">
                Playlist name
              </label>
              <input
                id="playlist-title"
                value={newTitle}
                onChange={(event) => setNewTitle(event.target.value)}
                placeholder="New playlist name"
                className="w-full rounded-full border border-white/15 bg-slate-950/80 px-5 py-3 text-white placeholder:text-slate-500 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20"
              />
              <button
                type="button"
                onClick={createPlaylist}
                className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-400"
              >
                Create
              </button>
            </div>
            <div>
              <label className="sr-only" htmlFor="playlist-search">
                Search playlists
              </label>
              <input
                id="playlist-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search playlists"
                className="w-full rounded-full border border-white/15 bg-slate-950/80 px-5 py-3 text-white placeholder:text-slate-500 focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {filteredPlaylists.map((playlist) => (
            <article key={playlist.id} className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.2)]">
              <div className={`mb-4 h-2.5 w-16 rounded-full bg-linear-to-r ${playlist.accent}`} />
              <h2 className="text-2xl font-semibold text-white">{playlist.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{playlist.description}</p>
              <div className="mt-5 space-y-3">
                {playlist.songs.map((song) => (
                  <div key={song} className="flex items-center justify-between rounded-3xl bg-slate-950/80 px-4 py-3">
                    <span>{song}</span>
                    <button className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300 transition hover:bg-white/15">
                      Play
                    </button>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {filteredPlaylists.length === 0 && (
          <div className="mt-6 rounded-4xl border border-white/10 bg-slate-900/60 p-8 text-center text-slate-300">
            No playlists matched your search.
          </div>
        )}
      </main>
    </div>
  );
}
