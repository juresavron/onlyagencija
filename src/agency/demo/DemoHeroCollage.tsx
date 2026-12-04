import { ArrowUpRight, Check, Sparkles } from "lucide-react";

const photos = [
  "editorial-fashion.jpg",
  "portrait-sunlight.webp",
  "creator-studio.webp",
  "portrait-color.webp",
  "portrait-blue.webp",
  "editorial-fashion.jpg",
];

export default function DemoHeroCollage() {
  return (
    <figure className="demo-hero-collage">
      <div className="demo-hero-stage" aria-hidden="true">
        <svg className="demo-hero-scribble" viewBox="0 0 170 180" fill="none">
          <path d="M29 72 135 26 24 93 141 49 23 115 147 74 31 137 151 99 40 158 142 127" />
        </svg>
        <div className="demo-collage-photo demo-collage-photo-one">
          <img
            src="/agency/photos/portrait-sunlight.webp"
            alt=""
            width="1200"
            height="800"
          />
        </div>
        <div className="demo-collage-photo demo-collage-photo-two">
          <img
            src="/agency/photos/creator-studio.webp"
            alt=""
            width="1200"
            height="864"
          />
        </div>
        <div className="demo-collage-photo demo-collage-photo-three">
          <img
            src="/agency/photos/portrait-blue.webp"
            alt=""
            width="800"
            height="1141"
          />
        </div>
        <div className="demo-hero-phone">
          <div className="demo-phone-top">
            <span>9:41</span>
            <i />
            <span>•••</span>
          </div>
          <div className="demo-phone-brand">
            Only<span>top</span>
            <Sparkles size={16} />
          </div>
          <div className="demo-phone-subtitle">
            THE CREATIVE EDIT <span>CONCEPT</span>
          </div>
          <div className="demo-phone-cover">
            <img
              src="/agency/photos/editorial-fashion.jpg"
              alt=""
              width="1400"
              height="2097"
              fetchPriority="high"
            />
            <div>
              <span>Make it yours.</span>
              <ArrowUpRight size={22} />
            </div>
          </div>
          <div className="demo-phone-gallery">
            {photos.map((photo, index) => (
              <img
                src={`/agency/photos/${photo}`}
                alt=""
                key={`${photo}-${index}`}
              />
            ))}
          </div>
          <div className="demo-phone-bottom">
            <span>Create.</span>
            <span>Review.</span>
            <span>Publish.</span>
          </div>
        </div>
        <div className="demo-collage-note demo-collage-note-top">
          <Sparkles size={18} />
          <span>
            Your ideas.<strong>A clear direction.</strong>
          </span>
        </div>
        <div className="demo-collage-note demo-collage-note-bottom">
          <div className="demo-collage-check">
            <Check size={17} />
          </div>
          <span>
            Final approval<strong>Always yours.</strong>
          </span>
        </div>
        <svg className="demo-hero-star" viewBox="0 0 64 64" fill="none">
          <path d="m32 3 5.5 21.5L59 19 43 34l13 17-22-9-13 18 2-23L3 30l22-6L21 5l11 15Z" />
        </svg>
      </div>
      <figcaption className="demo-collage-caption">
        Illustrative stock imagery · not agency clients. Photos:{" "}
        <a
          href="https://unsplash.com/photos/a-woman-in-a-black-dress-posing-for-a-picture-aHJ0hciTzG4"
          target="_blank"
          rel="noreferrer"
        >
          Simone Perrone
        </a>{" "}
        /{" "}
        <a href="/agency/photos/LICENSE.html" target="_blank" rel="noreferrer">
          Creative Tim
        </a>
        .
      </figcaption>
    </figure>
  );
}
