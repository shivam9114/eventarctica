import { useState, useEffect } from "react";

const images = [
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-4.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-3.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-7.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-6.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-1.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-2.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-5.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-7.webp",
];

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      <section className="gallery-section">
        <div className="gallery-grid">
          {images.map((src, i) => (
            <div
              key={i}
              className="gallery-item"
              onClick={() => setActiveIndex(i)}
            >
              <img src={src} alt="" />
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX */}
      {activeIndex !== null && (
        <div className="lightbox" onClick={close}>
          <button
            className="lightbox-btn lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
          >
            ‹
          </button>

          <img
            src={images[activeIndex]}
            alt=""
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="lightbox-btn lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
          >
            ›
          </button>
        </div>
      )}

      {/* STYLES */}
      <style>{`
        .gallery-section {
          padding: 90px 6%;
          background: #fff;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .gallery-item {
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
        }

        .gallery-item img {
          width: 100%;
          height: 260px;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .gallery-item:hover img {
          transform: scale(1.08);
        }

        /* LIGHTBOX */
        .lightbox {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .lightbox img {
          max-width: 85%;
          max-height: 85%;
          border-radius: 12px;
        }

        .lightbox-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #fff;
          font-size: 56px;
          cursor: pointer;
          padding: 12px;
          user-select: none;
        }

        .lightbox-prev {
          left: 40px;
        }

        .lightbox-next {
          right: 40px;
        }

        /* RESPONSIVE */
        @media (max-width: 1200px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }

          .gallery-item img {
            height: 220px;
          }
        }
      `}</style>
    </>
  );
}
