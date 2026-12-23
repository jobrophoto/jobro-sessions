import { useEffect } from "react";

function Lightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
  favorites,
  onToggleFavorite,
}) {
  const photo = photos[index];

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="lightbox">
      <button className="lightbox__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <p className="lightbox__count">
        {index + 1} / {photos.length}
      </p>
      <button
        className="lightbox__star"
        onClick={() => onToggleFavorite(photo.id)}
        aria-label={
          favorites.includes(photo.id) ? "Remove from saved" : "Save photo"
        }
      >
        {favorites.includes(photo.id) ? "★" : "☆"}
      </button>
      <img className="lightbox__image" src={photo.src} alt={photo.title} />
      <h2>{photo.title}</h2>
      <p>
        {photo.date} · {photo.category}
      </p>
      <div className="lightbox__arrows">
        <button
          className="lightbox__nav"
          onClick={onPrev}
          aria-label="Previous photo"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              d="M15 5l-7 7 7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          className="lightbox__nav"
          onClick={onNext}
          aria-label="Next photo"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              d="M9 5l7 7-7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default Lightbox;
