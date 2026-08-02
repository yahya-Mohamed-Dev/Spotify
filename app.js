/* =========================================================
   Spotify Web Player Clone - React App (JSX)
   Uses React + ReactDOM from CDN, compiled by Babel standalone.
   Theme toggle button switches light <-> dark mode.
   "Show all" / "Show less" toggle reveals more items.
   ========================================================= */

const { useState, useEffect, useRef } = React;

/* ------------------------------------------------------------------
   Mock data (album art from picsum with seed -> consistent images)
   ------------------------------------------------------------------ */
const recentlyPlayed = [
  { id: 1, title: "Daily Mix 1", subtitle: "Dua Lipa, The Weeknd, Rihanna and more", img: "https://picsum.photos/seed/dailymix1/300" },
  { id: 2, title: "Daily Mix 2", subtitle: "AC/DC, Queen, Led Zeppelin and more", img: "https://picsum.photos/seed/dailymix2/300" },
  { id: 3, title: "Liked Songs", subtitle: "Playlist • 128 songs", img: "https://picsum.photos/seed/likedsongs/300" },
  { id: 4, title: "Chill Hits", subtitle: "Kick back to the best new chill tracks", img: "https://picsum.photos/seed/chillhits/300" },
  { id: 5, title: "RapCaviar", subtitle: "New music from Drake, Kendrick and more", img: "https://picsum.photos/seed/rapcaviar/300" },
  { id: 6, title: "Rock Classics", subtitle: "Rock legends & epic songs", img: "https://picsum.photos/seed/rockclassics/300" },
];

const topMixes = [
  { id: 11, title: "Pop Mix", subtitle: "Ed Sheeran, Taylor Swift, Bruno Mars", img: "https://picsum.photos/seed/popmix/300" },
  { id: 12, title: "Hip-Hop Mix", subtitle: "J. Cole, Travis Scott, 21 Savage", img: "https://picsum.photos/seed/hiphopmix/300" },
  { id: 13, title: "Chill Mix", subtitle: "Lo-fi Beats, Jazzy, Bossa Nova", img: "https://picsum.photos/seed/chillmix/300" },
  { id: 14, title: "Workout Mix", subtitle: "High-energy tracks to keep you moving", img: "https://picsum.photos/seed/workoutmix/300" },
  { id: 15, title: "Indie Mix", subtitle: "Arctic Monkeys, Tame Impala, MGMT", img: "https://picsum.photos/seed/indiemix/300" },
  { id: 16, title: "Acoustic Mix", subtitle: "Ed Sheeran, Vance Joy, Hozier", img: "https://picsum.photos/seed/acousticmix/300" },
  { id: 17, title: "Party Mix", subtitle: "Dua Lipa, Calvin Harris, Tiësto", img: "https://picsum.photos/seed/partymix/300" },
  { id: 18, title: "Focus Mix", subtitle: "Deep focus, instrumental beats", img: "https://picsum.photos/seed/focusmix/300" },
  { id: 19, title: "Sleep Mix", subtitle: "Ambient sounds to help you drift off", img: "https://picsum.photos/seed/sleepmix/300" },
  { id: 20, title: "R&B Mix", subtitle: "SZA, Brent Faiyaz, Daniel Caesar", img: "https://picsum.photos/seed/rbmix/300" },
  { id: 41, title: "Latin Mix", subtitle: "Bad Bunny, J Balvin, Karol G", img: "https://picsum.photos/seed/latinmix/300" },
  { id: 42, title: "Country Mix", subtitle: "Luke Combs, Morgan Wallen, Kane Brown", img: "https://picsum.photos/seed/countrymix/300" },
];

const madeForYou = [
  { id: 21, title: "Daily Mix 3", subtitle: "Billie Eilish, Khalid, Halsey", img: "https://picsum.photos/seed/dailymix3/300" },
  { id: 22, title: "Discover Weekly", subtitle: "Your weekly mixtape of fresh music", img: "https://picsum.photos/seed/discoverweekly/300" },
  { id: 23, title: "Release Radar", subtitle: "Catch all the latest music", img: "https://picsum.photos/seed/releaseradar/300" },
  { id: 24, title: "On Repeat", subtitle: "Songs you can't stop playing", img: "https://picsum.photos/seed/onrepeat/300" },
  { id: 25, title: "Time Capsule", subtitle: "We made you a personalized mixtape", img: "https://picsum.photos/seed/timecapsule/300" },
  { id: 26, title: "Repeat Rewind", subtitle: "Your top songs from 2023", img: "https://picsum.photos/seed/repeatrewind/300" },
  { id: 27, title: "Your Time Capsule 2024", subtitle: "The songs that defined your year", img: "https://picsum.photos/seed/timecapsule2024/300" },
  { id: 28, title: "New Music Friday", subtitle: "The hottest new music of the week", img: "https://picsum.photos/seed/newmusicfriday/300" },
  { id: 29, title: "Dance Hits", subtitle: "Hottest dance and electronic tracks", img: "https://picsum.photos/seed/dancehits/300" },
  { id: 30, title: "Songs to Sing in the Car", subtitle: "Sing-along anthems for the road", img: "https://picsum.photos/seed/singintheshower/300" },
  { id: 31, title: "Throwback Thursday", subtitle: "Old school classics from every decade", img: "https://picsum.photos/seed/throwbackthursday/300" },
  { id: 32, title: "Fresh Finds", subtitle: "The best new music from independent artists", img: "https://picsum.photos/seed/freshfinds/300" },
];

const recommendedAlbums = [
  { id: 31, title: "Midnights", subtitle: "Taylor Swift", img: "https://picsum.photos/seed/midnights/300" },
  { id: 32, title: "Starboy", subtitle: "The Weeknd", img: "https://picsum.photos/seed/starboy/300" },
  { id: 33, title: "Future Nostalgia", subtitle: "Dua Lipa", img: "https://picsum.photos/seed/futurenostalgia/300" },
  { id: 34, title: "Happier Than Ever", subtitle: "Billie Eilish", img: "https://picsum.photos/seed/happier/300" },
  { id: 35, title: "After Hours", subtitle: "The Weeknd", img: "https://picsum.photos/seed/afterhours/300" },
  { id: 36, title: "1989", subtitle: "Taylor Swift", img: "https://picsum.photos/seed/1989/300" },
  { id: 37, title: "Damn.", subtitle: "Kendrick Lamar", img: "https://picsum.photos/seed/damn/300" },
  { id: 38, title: "Folklore", subtitle: "Taylor Swift", img: "https://picsum.photos/seed/folklore/300" },
  { id: 39, title: "Currents", subtitle: "Tame Impala", img: "https://picsum.photos/seed/currents/300" },
  { id: 40, title: "Lemonade", subtitle: "Beyoncé", img: "https://picsum.photos/seed/lemonade/300" },
  { id: 41, title: "Blonde", subtitle: "Frank Ocean", img: "https://picsum.photos/seed/blonde/300" },
  { id: 42, title: "Rumours", subtitle: "Fleetwood Mac", img: "https://picsum.photos/seed/rumours/300" },
];

const playlists = [
  { name: "Liked Songs", type: "Playlist", img: "https://picsum.photos/seed/likedsongsthumb/60" },
  { name: "Morning Coffee", type: "Playlist", img: "https://picsum.photos/seed/coffee/60" },
  { name: "Road Trip", type: "Playlist", img: "https://picsum.photos/seed/roadtrip/60" },
  { name: "Study Session", type: "Playlist", img: "https://picsum.photos/seed/study/60" },
  { name: "Workout Beast", type: "Playlist", img: "https://picsum.photos/seed/beast/60" },
  { name: "Throwback 2000s", type: "Playlist", img: "https://picsum.photos/seed/throwback/60" },
];

const currentTrack = {
  title: "Blinding Lights",
  artist: "The Weeknd",
  img: "https://picsum.photos/seed/currenttrack/60",
  duration: 200, // seconds
};

/* ------------------------------------------------------------------
   Helper: greeting based on time of day
   ------------------------------------------------------------------ */
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

/* ------------------------------------------------------------------
   Sidebar
   ------------------------------------------------------------------ */
function Sidebar({ playlists }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <i className="bi bi-spotify"></i>
        <span>Spotify</span>
      </div>

      <a href="#" className="nav-link-item active">
        <i className="bi bi-house-door-fill"></i>
        <span>Home</span>
      </a>
      <a href="#" className="nav-link-item">
        <i className="bi bi-search"></i>
        <span>Search</span>
      </a>

      <div className="library-heading">
        <span><i className="bi bi-collection me-2"></i>Your Library</span>
        <i className="bi bi-plus-square"></i>
      </div>

      {playlists.map((pl) => (
        <div className="playlist-item" key={pl.name}>
          <img src={pl.img} alt={pl.name} />
          <div>
            <div>{pl.name}</div>
            <span className="pl-type">{pl.type}</span>
          </div>
        </div>
      ))}
    </aside>
  );
}

/* ------------------------------------------------------------------
   Top bar (includes React theme toggle button)
   ------------------------------------------------------------------ */
function Topbar({ darkMode, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="circle-btn" title="Go back">
          <i className="bi bi-chevron-left"></i>
        </button>
        <button className="circle-btn" title="Go forward">
          <i className="bi bi-chevron-right"></i>
        </button>
      </div>

      <div className="topbar-right">
        {/* React-controlled Light/Dark toggle button */}
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <i className={`bi bi-${darkMode ? "sun" : "moon"}-fill`}></i>
        </button>

        <button className="upgrade-btn">Upgrade</button>
        <button className="avatar">D</button>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------
   Music card (used in grids & horizontal scroll)
   ------------------------------------------------------------------ */
function MusicCard({ item, small }) {
  return (
    <div className={small ? "card card-spotify" : "card card-spotify"} style={{ width: small ? "100%" : "auto" }}>
      <div className="card-cover">
        <img src={item.img} alt={item.title} loading="lazy" />
        <button className="play-btn" title="Play">
          <i className="bi bi-play-fill"></i>
        </button>
      </div>
      <div className="card-title">{item.title}</div>
      <div className="card-sub">{item.subtitle}</div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Recently played thumbnail cards
   ------------------------------------------------------------------ */
function RecentCard({ item }) {
  return (
    <div className="recent-card">
      <img src={item.img} alt={item.title} loading="lazy" />
      <span className="rc-info">{item.title}</span>
      <button className="play-btn" title="Play">
        <i className="bi bi-play-fill"></i>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------
   Section with "Show all" / "Show less" toggle
   ------------------------------------------------------------------ */
function Section({ title, items, layout }) {
  const [expanded, setExpanded] = useState(false);
  const INITIAL = 6;
  const visibleItems = expanded ? items : items.slice(0, INITIAL);

  return (
    <div className="section">
      <div className="section-title">
        <h2>{title}</h2>
        {items.length > INITIAL && (
          <a
            href="#"
            className="show-all"
            onClick={(e) => {
              e.preventDefault();
              setExpanded((v) => !v);
            }}
          >
            {expanded ? "Show less" : "Show all"}
          </a>
        )}
      </div>
      <div className={expanded ? "grid-cards" : layout}>
        {visibleItems.map((item) => (
          <MusicCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Player bar (bottom)
   ------------------------------------------------------------------ */
function PlayerBar() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(35); // percent 0-100
  const [volume, setVolume] = useState(70);
  const timerRef = useRef(null);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(timerRef.current);
            return 100;
          }
          return p + 0.5;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [playing]);

  const togglePlay = () => setPlaying((p) => !p);
  const seek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setProgress(Math.min(100, Math.max(0, pct)));
  };

  const seconds = Math.round((progress / 100) * currentTrack.duration);

  return (
    <footer className="player-bar">
      {/* Left: track info */}
      <div className="track-info">
        <img src={currentTrack.img} alt="Album art" />
        <div style={{ minWidth: 0 }}>
          <div className="ti-name">{currentTrack.title}</div>
          <div className="ti-artist">{currentTrack.artist}</div>
        </div>
        <div className="track-actions">
          <i className="bi bi-heart"></i>
          <i className="bi bi-pip"></i>
        </div>
      </div>

      {/* Center: controls + progress */}
      <div className="player-center">
        <div className="player-controls">
          <button className="pc-btn" title="Shuffle"><i className="bi bi-shuffle"></i></button>
          <button className="pc-btn" title="Previous"><i className="bi bi-skip-start-fill"></i></button>
          <button className="pc-btn play-pause" onClick={togglePlay} title={playing ? "Pause" : "Play"}>
            <i className={`bi bi-${playing ? "pause-fill" : "play-fill"}`}></i>
          </button>
          <button className="pc-btn" title="Next"><i className="bi bi-skip-end-fill"></i></button>
          <button className="pc-btn" title="Repeat"><i className="bi bi-arrow-repeat"></i></button>
        </div>
        <div className="progress-wrap">
          <span className="progress-time">1:0{Math.floor(seconds / 60)}</span>
          <div className="progress-bar-track" onClick={seek}>
            <div className="progress-bar-fill" style={{ width: progress + "%" }}></div>
          </div>
          <span className="progress-time">3:20</span>
        </div>
      </div>

      {/* Right: volume */}
      <div className="volume-wrap">
        <i className="bi bi-volume-up-fill"></i>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          className="volume-slider"
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------
   Main content area
   ------------------------------------------------------------------ */
function HomeContent() {
  return (
    <div className="content">
      <h1 className="greeting">{getGreeting()}</h1>

      {/* Recently played */}
      <div className="recent-grid">
        {recentlyPlayed.map((item) => (
          <RecentCard key={item.id} item={item} />
        ))}
      </div>

      {/* Your top mixes */}
      <Section title="Your top mixes" items={topMixes} layout="h-scroll" />

      {/* Made for you */}
      <Section title="Made for you" items={madeForYou} layout="h-scroll" />

      {/* Recommended albums */}
      <Section title="Recommended albums" items={recommendedAlbums} layout="grid-cards" />

      <footer style={{ margin: "36px 0 16px", fontSize: "0.8rem", color: "var(--text-tertiary)" }}>
        Made with ❤️ • HTML • CSS • JS • Bootstrap • React — a Spotify web player clone.
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------
   App root - manages theme state & layout
   ------------------------------------------------------------------ */
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("spotify-theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    document.body.classList.toggle("light-mode", !darkMode);
    localStorage.setItem("spotify-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((d) => !d);

  return (
    <div className="spotify-app">
      <Sidebar playlists={playlists} />
      <main className="main-content">
        <Topbar darkMode={darkMode} onToggleTheme={toggleTheme} />
        <HomeContent />
      </main>
      <PlayerBar />
    </div>
  );
}

/* Mount the app */
ReactDOM.createRoot(document.getElementById("root")).render(<App />);

