import Reveal from "./Reveal";

function FeaturedWork({ photos, total, onViewAll }) {
  return (
    <section className="featured">
      <div className="featured__head">
        <Reveal>
          <h2 className="featured__title">SEE MY WORK</h2>
        </Reveal>
        <button className="link-button" onClick={onViewAll}>
          VIEW ALL {total} →
        </button>
      </div>
      <Reveal>
        <div className="featured__row">
          {photos.map((photo) => (
            <figure className="featured__card" key={photo.id}>
              <img src={photo.src} alt={photo.title} loading="lazy" />
              <figcaption>
                <p className="tile__title">{photo.title}</p>
                <p className="tile__category">{photo.category}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
export default FeaturedWork;
