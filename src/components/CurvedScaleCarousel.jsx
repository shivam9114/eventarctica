import { useLayoutEffect, useRef } from "react";

export default function ScrollDrivenImageRail() {
  const railImages = [
    "https://confettipartyco.in/wp-content/uploads/2025/05/Confetti-Party-Co-3-29.webp",
    "https://media.licdn.com/dms/image/v2/C4E22AQF-FDcyLfW-wg/feedshare-shrink_800/feedshare-shrink_800/0/1639113484378?e=2147483647&v=beta&t=ukyKBE44xKiHwOi72OSdkQAVECGcJwkWbbOTdk1eEqE",
    "https://content.jdmagicbox.com/v2/comp/delhi/s7/011pxx11.xx11.190913100445.y4s7/catalogue/ab-event-decoration-greater-noida-greater-noida-balloon-decorators-j31aym80y8.jpg",
    "https://360brightmedia.com/wp-content/uploads/Robot-2-min-768x1024.jpg",
    "https://contarctica.com/wp-content/uploads/2025/01/Marketing-Agency-In-Delhi.webp",
    "https://contarctica.com/wp-content/uploads/2025/01/Event-Magic-by-Contarctica.webp"
  ];

  const railRef = useRef(null);
  const railOffset = useRef(0);
  const lastScrollPos = useRef(window.scrollY);

  useLayoutEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const ITEM_WIDTH = 260 + 18;
    const TOTAL_WIDTH = ITEM_WIDTH * railImages.length;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const delta = currentScroll - lastScrollPos.current;

      railOffset.current -= delta * 1.2;

      if (railOffset.current <= -TOTAL_WIDTH) {
        railOffset.current = 0;
      }

      if (railOffset.current > 0) {
        railOffset.current = -TOTAL_WIDTH;
      }

      rail.style.transform = `translate3d(${railOffset.current}px, 0, 0)`;
      lastScrollPos.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="scroll-rail-section">
      <div className="scroll-rail-viewport">
        <div className="scroll-rail-track" ref={railRef}>
          {[...railImages, ...railImages].map((img, index) => (
            <div className="scroll-rail-card" key={index}>
              <img src={img} alt="" />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .scroll-rail-section {
          padding: 120px 0;
          background: #ffffff;
          overflow: hidden;
        }

        .scroll-rail-viewport {
          width: 100%;
          overflow: hidden;
        }

        .scroll-rail-track {
          display: flex;
          gap: 18px;
          width: max-content;
          will-change: transform;
        }

        .scroll-rail-card {
          width: 260px;
          height: 380px;
          border-radius: 28px;
          overflow: hidden;
          flex-shrink: 0;
          background: #f0f0f0;
          
        }

        .scroll-rail-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
      `}</style>
    </section>
  );
}
