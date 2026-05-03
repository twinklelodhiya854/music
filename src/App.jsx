import { BrowserRouter, Routes, Route } from "react-router-dom";
import Headerapp from "./components/Headerapp";
import Footerapp from "./components/Footerapp";
import Home from "./pages/Home";
import Songs from "./pages/Songs";
import Albums from "./pages/Albums";
import Artists from "./pages/Artists";
import Playlists from "./pages/Playlists";
import Feedbackapp from "./pages/Feedbackapp";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-white">
        <Headerapp />
        <main className="pt-24 pb-32">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/songs" element={<Songs />} />
            <Route path="/albums" element={<Albums />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/playlists" element={<Playlists />} />
            <Route path="/feedback" element={<Feedbackapp />} />
          </Routes>
        </main>
        <Footerapp />
      </div>
    </BrowserRouter>
  );
}

export default App;
