export const songs = [
  {
    id: "song-1",
    title: "Heeriye",
    artist: "Arijit Singh",
    album: "Bollywood Nights",
    duration: "3:21",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "song-2",
    title: "Tum Kya Mile",
    artist: "Shreya Ghoshal",
    album: "Moonlight Melodies",
    duration: "2:58",
    cover: "https://images.unsplash.com/photo-1485579149621-3123dd979885?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "song-3",
    title: "Satranga",
    artist: "Arijit Singh",
    album: "Dreamscape",
    duration: "3:42",
    cover: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "song-4",
    title: "Chaleya",
    artist: "Anirudh Ravichander",
    album: "City Nights",
    duration: "3:08",
    cover: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "song-5",
    title: "Tere Bin",
    artist: "Arijit Singh",
    album: "Rainy Jazz",
    duration: "4:02",
    cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=80",
  },
];

export const albums = [
  {
    id: "album-1",
    title: "Bollywood Nights",
    artist: "Arijit Singh",
    cover: "https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?auto=format&fit=crop&w=800&q=80",
    description: "A cinematic collection of powerful vocal performances and emotional soundscapes.",
    tracks: [
      { title: "Heeriye", duration: "3:21" },
      { title: "Satranga", duration: "3:42" },
      { title: "Tere Bin", duration: "4:02" },
    ],
  },
  {
    id: "album-2",
    title: "Moonlight Melodies",
    artist: "Shreya Ghoshal",
    cover: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
    description: "Soft romantic tracks that pair perfectly with quiet evenings and starry skies.",
    tracks: [
      { title: "Tum Kya Mile", duration: "2:58" },
      { title: "Raat Ke Sapne", duration: "3:34" },
      { title: "Chandni Raat", duration: "3:17" },
    ],
  },
  {
    id: "album-3",
    title: "City Nights",
    artist: "Anirudh Ravichander",
    cover: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=800&q=80",
    description: "A modern electronic set that blends Indian rhythms with global pop.",
    tracks: [
      { title: "Chaleya", duration: "3:08" },
      { title: "Rush Hour", duration: "3:51" },
      { title: "Afterglow", duration: "3:20" },
    ],
  },
];

export const artists = [
  {
    id: "artist-1",
    name: "Arijit Singh",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    bio: "One of India’s most beloved playback singers, known for soulful ballads and cinematic hits.",
    songs: ["Heeriye", "Satranga", "Tere Bin"],
  },
  {
    id: "artist-2",
    name: "Shreya Ghoshal",
    image: "https://images.unsplash.com/photo-1494368308039-ed3393a402a4?auto=format&fit=crop&w=800&q=80",
    bio: "A versatile vocalist with a powerful range, delivering melody-driven chart toppers.",
    songs: ["Tum Kya Mile", "Raat Ke Sapne", "Chandni Raat"],
  },
  {
    id: "artist-3",
    name: "Anirudh Ravichander",
    image: "https://images.unsplash.com/photo-1518183214770-9cffbec72538?auto=format&fit=crop&w=800&q=80",
    bio: "A daring producer and composer bringing fresh energy to modern Indian pop.",
    songs: ["Chaleya", "Rush Hour", "Afterglow"],
  },
];

export const playlists = [
  {
    id: "playlist-1",
    title: "Night Drive",
    description: "Synthwave beats for late nights",
    songs: ["Heeriye", "Chaleya", "Rush Hour"],
    accent: "from-purple-500 to-fuchsia-500",
  },
  {
    id: "playlist-2",
    title: "Chill Lounge",
    description: "Soft vocals and relaxing rhythms",
    songs: ["Tum Kya Mile", "Raat Ke Sapne", "Afterglow"],
    accent: "from-cyan-400 to-blue-500",
  },
  {
    id: "playlist-3",
    title: "Bollywood Vibes",
    description: "Top hits and evergreen tracks",
    songs: ["Satranga", "Tere Bin", "Chandni Raat"],
    accent: "from-yellow-400 to-orange-500",
  },
];
