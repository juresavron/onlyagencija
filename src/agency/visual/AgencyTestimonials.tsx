import { collagePhotoSources } from "./responsive-photos";
import { getTestimonialsCopy, TESTIMONIALS } from "./testimonials";
import "./agency-testimonials.css";

/** Supplied testimonials and decorative photography have separate attribution. */
export default function AgencyTestimonials({ marketId }: { marketId: string }) {
  const copy = getTestimonialsCopy(marketId);

  return (
    <section
      className="agency-testimonials"
      aria-labelledby="agency-testimonials-title"
    >
      <div className="visual-container">
        <div className="agency-testimonials-panel">
          <header className="agency-testimonials-heading">
            <h2 className="h2" id="agency-testimonials-title">
              {copy.title}
            </h2>
          </header>
          <div className="agency-testimonials-layout">
            <figure className="agency-testimonials-photography">
              <div className="agency-testimonials-photos" aria-hidden="true">
                <div className="agency-testimonials-photo agency-testimonials-photo-lead">
                  <img
                    {...collagePhotoSources("course-poolside.jpg", "main")}
                    alt=""
                    width="564"
                    height="834"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="agency-testimonials-photo-pair">
                  <div className="agency-testimonials-photo">
                    <img
                      {...collagePhotoSources("course-niche-pink.png", "frame")}
                      alt=""
                      width="768"
                      height="768"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="agency-testimonials-photo">
                    <img
                      {...collagePhotoSources(
                        "course-creator-room.jpg",
                        "frame",
                      )}
                      alt=""
                      width="1480"
                      height="1514"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
              <figcaption className="agency-testimonials-photo-note">
                <p>{copy.photoNote}</p>
                <a href="/agency/photos/COURSE_ASSETS.html">
                  {copy.creditLabel}
                </a>
              </figcaption>
            </figure>
            <div className="agency-testimonials-feedback">
              <div className="agency-testimonials-grid">
                {TESTIMONIALS.map(({ id, initials }) => (
                  <figure
                    className="agency-testimonial-card card-base"
                    key={id}
                  >
                    <blockquote>
                      <p>{copy.quotes[id]}</p>
                    </blockquote>
                    <figcaption>
                      <span className="sr-only">{copy.attributionLabel}: </span>
                      <cite>{initials}</cite>
                    </figcaption>
                  </figure>
                ))}
              </div>
              {copy.translationNote && (
                <p className="agency-testimonials-translation">
                  {copy.translationNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
