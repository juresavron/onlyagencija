import { collagePhotoSources } from "./responsive-photos";
import "./collage.css";

export type CreatorCollageText = {
  label: string;
  caption: string;
  sourceLabel: string;
  phoneLabel: string;
  planningLabel: string;
  approvalLabel: string;
  contentLabel: string;
};

const gallery = [
  { file: "portrait-sunlight.webp", width: 1200, height: 800 },
  { file: "creator-studio.webp", width: 1200, height: 864 },
  { file: "portrait-color.webp", width: 800, height: 800 },
  { file: "portrait-blue.webp", width: 800, height: 1141 },
  { file: "editorial-fashion.jpg", width: 1400, height: 2097 },
  { file: "portrait-sunlight.webp", width: 1200, height: 800 },
] as const;

/** Decorative creative direction, with a visible stock-image disclosure. */
export default function CreatorCollage({ text }: { text: CreatorCollageText }) {
  return (
    <figure className="creator-collage" aria-label={text.label}>
      <div className="creator-collage-stage" aria-hidden="true">
        <div className="creator-collage-photo creator-collage-photo-one">
          <img
            {...collagePhotoSources("portrait-sunlight.webp", "frame")}
            alt=""
            width="1200"
            height="800"
            fetchPriority="low"
            decoding="async"
          />
        </div>
        <div className="creator-collage-photo creator-collage-photo-two">
          <img
            {...collagePhotoSources("creator-studio.webp", "frame")}
            alt=""
            width="1200"
            height="864"
            fetchPriority="low"
            decoding="async"
          />
        </div>
        <div className="creator-collage-photo creator-collage-photo-three">
          <img
            {...collagePhotoSources("portrait-blue.webp", "frame")}
            alt=""
            width="800"
            height="1141"
            fetchPriority="low"
            decoding="async"
          />
        </div>

        <div className="creator-collage-phone">
          <div className="creator-collage-phone-top">
            <span />
            <i />
            <span className="creator-collage-signal">•••</span>
          </div>
          <div className="creator-collage-brand">
            Only<span>top</span>
          </div>
          <div className="creator-collage-cover">
            <img
              {...collagePhotoSources("editorial-fashion.jpg", "main")}
              alt=""
              width="1400"
              height="2097"
              fetchPriority="high"
              decoding="async"
            />
            <div className="creator-collage-cover-label">
              <span>{text.contentLabel}</span>
            </div>
          </div>
          <div className="creator-collage-gallery">
            {gallery.map((photo, index) => (
              <img
                {...collagePhotoSources(photo.file, "thumbnail")}
                alt=""
                width={photo.width}
                height={photo.height}
                decoding="async"
                key={`${photo.file}-${index}`}
              />
            ))}
          </div>
          <div className="creator-collage-home-indicator" />
        </div>
      </div>
      <figcaption className="creator-collage-caption">
        <p className="creator-collage-disclosure">{text.caption}</p>
        <p className="creator-collage-credits">
          <span className="creator-collage-credit-label">
            {text.sourceLabel}
          </span>
          <span className="creator-collage-credit-links">
            <a
              href="https://unsplash.com/photos/a-woman-in-a-black-dress-posing-for-a-picture-aHJ0hciTzG4"
              target="_blank"
              rel="noreferrer"
            >
              Simone Perrone
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/agency/photos/LICENSE.html"
              target="_blank"
              rel="noreferrer"
            >
              Creative Tim
            </a>
          </span>
        </p>
      </figcaption>
    </figure>
  );
}
