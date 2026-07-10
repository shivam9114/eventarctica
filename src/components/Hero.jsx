import bannerVideo from "/src/assets/hero-video.mp4";
// import bannerVideo from "https://codewithjitender.github.io/hf-event-landing/images/hero-video.mp4";

export default function Hero() {
  return (
    // <section className="hero-banner">
    <section className="hero-banner" id="home">
      {/* Background Video */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={bannerVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* Top Pills */}
      {/* <div className="hero-tags">
        <span>✉ Mail Marketing</span>
        <span>🌐 Best Ideas</span>
      </div> */}

      {/* Main Content */}
      <div className="hero-content">
        <h1 className="hero-hash">#Establishing Brands</h1>

        <div className="hero-highlight">
          <span>With Intention</span>
          <span className="globe">🌍</span>
          <span>And</span>
        </div>

        <h2 className="hero-sub">
          Fervor 
          {/* <span className="arrow">↘</span> */}
        </h2>

        <p className="hero-desc">
          Ullamcorper sit amet risus nullam eget felis eget nunc
          lobortis. Quam id leo in vitae turpis. Laoreet non
          curabitur gravida arcu ac.
        </p>
      </div>

      {/* Right Badge */}
      <div className="hero-badge">
        <svg className="badge-svg" viewBox="0 0 200 200">
          <defs>
            <path
              id="circlePath"
              d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
            />
          </defs>
          <text className="badge-text">
            <textPath href="#circlePath">
              AGENCY AND BEST CRAFT DESIGNING AGENCY
            </textPath>
          </text>
        </svg>

        <div className="badge-center">
          <div className="badge-logo"></div>
        </div>
      </div>
    </section>
  );
}
