function Hero({ onBook, onViewWork }) {
  return (
    <section className="hero">
      <img
        className="hero__image"
        src="/photos/hero.jpg"
        alt="guitarist portrait"
      />
      <div className="hero__text">
        <h1 className="hero__title">JOBRO SESSIONS</h1>
        <p className="hero__tagline">PORTRAIT / PRODUCT / COVER ART</p>
        <div className="hero__actions">
          <button className="button button--primary" onClick={onBook}>
            BOOK A SESSION
          </button>
          <button className="button button--secondary" onClick={onViewWork}>
            VIEW THE WORK
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
