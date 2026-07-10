import { useEffect, useRef, useState } from "react";

const images = [
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-1.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-2.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-3.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-4.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-5.webp",
  "https://bootstrapmade.com/content/demo/Evently/assets/img/events/gallery-6.webp",
];

export default function AutoScrollGallery() {
  const sectionRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  const started = useRef(false);
  const scrollVelocity = useRef(0);
  const lastScrollY = useRef(window.scrollY);

  /* ---------- START ONCE (NO FLICKER) ---------- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          startAnimation();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  /* ---------- SCROLL DIRECTION EFFECT ---------- */
  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      scrollVelocity.current = current - lastScrollY.current;
      lastScrollY.current = current;

      // decay velocity smoothly
      clearTimeout(onScroll.tid);
      onScroll.tid = setTimeout(() => {
        scrollVelocity.current *= 0.15;
      }, 80);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------- ANIMATION LOOP ---------- */
  const startAnimation = () => {
    let x1 = 0;
    let x2 = 0;

    const animate = () => {
      const scrollInfluence = scrollVelocity.current * 0.15;

      x1 += 0.15 + scrollInfluence;
      x2 -= 0.15 + scrollInfluence;

      row1Ref.current.style.transform = `translate3d(${-x1}px,0,0)`;
      row2Ref.current.style.transform = `translate3d(${-x2}px,0,0)`;

      requestAnimationFrame(animate);
    };

    animate();
  };

  return (
    <section ref={sectionRef} className="auto-gallery">
      <div className="gallery-row">
        <div ref={row1Ref} className="track">
          {[...images, ...images].map((img, i) => (
            <img key={i} src={img} alt="" />
          ))}
        </div>
      </div>

      <div className="gallery-row reverse">
        <div ref={row2Ref} className="track">
          {[...images, ...images].map((img, i) => (
            <img key={i} src={img} alt="" />
          ))}
        </div>
      </div>

      <style>{`
        .auto-gallery {
          padding: 120px 0;
          background: radial-gradient(circle at top, #2b1f66, #0b0720);
          overflow: hidden;
        }

        .gallery-row {
          overflow: hidden;
          margin-bottom: 36px;
        }

        .track {
          display: flex;
          gap: 32px;
          will-change: transform;
        }

        .track img {
          width: calc(33.33vw - 48px);
          height: 280px;
          object-fit: cover;
          border-radius: 18px;
          flex-shrink: 0;
        }

        .reverse .track {
          flex-direction: row-reverse;
        }

        @media (max-width: 900px) {
          .track img {
            width: 80vw;
            height: 220px;
          }
        }
      `}</style>
    </section>
  );
}
