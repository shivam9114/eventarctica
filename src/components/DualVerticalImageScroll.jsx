import { useState } from "react";

export default function BlissSplitHoverSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="blissx-section">
      {/* LEFT TEXT */}
      <div className="blissx-text">
        <h2 className="blissx-title">
          <span>Behind the Scene </span> Look Event Production
        </h2>

        <p className="blissx-desc">
          Take the plunge into pure relaxation with thoughtfully curated
          experiences designed to refresh your senses and elevate every moment.
          {open && (
            <>
              {" "}
              From serene poolside escapes to immersive leisure environments,
              every detail is crafted to help you slow down, reconnect, and
              truly unwind in a setting that feels effortless and indulgent.
            </>
          )}
        </p>

        <button
          className="blissx-link"
          onClick={() => setOpen(!open)}
        >
          {open ? "READ LESS" : "READ MORE"}
        </button>
      </div>

      {/* RIGHT IMAGES */}
      <div className="blissx-images">

        {/* UP COLUMN */}
        <div className="blissx-column blissx-up">
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" />
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" />
          <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21" />

          {/* duplicate for loop */}
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" />
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" />
          <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21" />
        </div>

        {/* DOWN COLUMN */}
        <div className="blissx-column blissx-down">
          <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" />
          <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21" />
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" />

          {/* duplicate for loop */}
          <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" />
          <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21" />
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" />
        </div>

      </div>

      <style>{`
        .blissx-section {
          display: grid;
          grid-template-columns: 35% 65%;
          gap: 40px;
          padding: 130px 8%;
          background: #f7efe7;
        }

        .blissx-text {
          align-content: center;
        }

        .blissx-title {
          font-size: 40px;
          font-weight: 600;
          margin-bottom: 28px;
          color: #333;
        }

        .blissx-title span {
          color: #ff7800;
        }

        .blissx-desc {
          font-size: 16px;
          line-height: 1.75;
          max-width: 460px;
          margin-bottom: 26px;
          color: black;
        
        }

        .blissx-link {
          background: none;
          border: none;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 1px;
          color: #ff7800;
          cursor: pointer;
        }

        /* IMAGE AREA */
        .blissx-images {
          display: flex;
          gap: 10px;
          height: 620px !important;
          overflow: hidden;
        }

        .blissx-column {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .blissx-column img {
          width: 380px;
          height: 390px;
          object-fit: cover;
          border-radius: 22px;
          display: block;
        }

        /* ===== Animation setup ===== */
        .blissx-up,
        .blissx-down {
          animation-duration: 10s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          animation-play-state: paused;
        }

        .blissx-up {
          animation-name: blissxScrollUp;
        }

        .blissx-down {
          animation-name: blissxScrollDown;
        }

        /* START animation only on hover */
        .blissx-images:hover .blissx-up,
        .blissx-images:hover .blissx-down {
          animation-play-state: running;
        }

        @keyframes blissxScrollUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }

        @keyframes blissxScrollDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .blissx-section {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .blissx-images {
            justify-content: center;
            height: auto;
          }
        }
      `}</style>
    </section>
  );
}