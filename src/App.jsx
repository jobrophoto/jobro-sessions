import { useEffect, useState } from "react";
import FilterBar from "./components/FilterBar";
import PhotoGrid from "./components/PhotoGrid";
import Lightbox from "./components/Lightbox";
import { photos } from "./data/photos";
import BookingFlow from "./components/BookingFlow";
import logo from "./assets/logo.svg";
import Hero from "./components/Hero";
import FeaturedWork from "./components/FeaturedWork";
import About from "./components/About";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";

function App() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [openIndex, setOpenIndex] = useState(null);
  const [view, setView] = useState("home");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const visiblePhotos =
    activeCategory === "ALL"
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  const featuredTitles = [
    "Denim and hoodie",
    "Omega Speedmaster",
    "Backlit profile",
    "Prince striped bolero",
    "Amp and guitar",
  ];

  const featured = featuredTitles
    .map((title) => photos.find((photo) => photo.title === title))
    .filter(Boolean);

  function handleSelect(id) {
    setOpenIndex(visiblePhotos.findIndex((photo) => photo.id === id));
  }
  function close() {
    setOpenIndex(null);
  }
  function prev() {
    setOpenIndex((i) => (i - 1 + visiblePhotos.length) % visiblePhotos.length);
  }
  function next() {
    setOpenIndex((i) => (i + 1) % visiblePhotos.length);
  }
  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  return (
    <main>
      <h1 className="visually-hidden">JOBRO SESSIONS</h1>
      <header
        className={
          view === "home" ? "site-header site-header--overlay" : "site-header"
        }
      >
        <button
          className="logo-button"
          onClick={() => setView("home")}
          aria-label="JOBRO SESSIONS, go to the home page"
        >
          <img className="logo" src={logo} alt="" height="32" />
        </button>
        <nav className="nav" data-active={view}>
          <button
            className={
              view === "archive" ? "nav__link nav__link--active" : "nav__link"
            }
            onClick={() => setView("archive")}
          >
            WORK
          </button>
          <button
            className={
              view === "book" ? "nav__link nav__link--active" : "nav__link"
            }
            onClick={() => setView("book")}
          >
            BOOK
          </button>
        </nav>
      </header>

      {view === "home" && (
        <>
          <Hero onBook={() => setView("book")} />
          <FeaturedWork
            photos={featured}
            total={photos.length}
            onViewAll={() => setView("archive")}
          />
          <About />
        </>
      )}

      {view === "archive" && (
        <>
          <Reveal>
            <h2 className="page-title">THE ARCHIVE</h2>
            <p className="page-meta">SAVED: {favorites.length}</p>
          </Reveal>
          <FilterBar active={activeCategory} onChange={setActiveCategory} />
          <PhotoGrid
            key={activeCategory}
            photos={visiblePhotos}
            onSelect={handleSelect}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
          {openIndex !== null && (
            <Lightbox
              photos={visiblePhotos}
              index={openIndex}
              onClose={close}
              onPrev={prev}
              onNext={next}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </>
      )}

      {view === "book" && (
        <div className="page--narrow">
          <BookingFlow
            favorites={favorites}
            onDone={() => setView("archive")}
          />
        </div>
      )}

      <Footer />
    </main>
  );
}

export default App;
