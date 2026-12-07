
function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="hero-label">
          ✦ YOUR JOURNEY BEYOND EARTH BEGINS HERE
        </span>

        <h1>
          EXPLORE THE
          <br />
          <span>INFINITE</span> UNIVERSE
        </h1>

        <p>
          Discover distant galaxies, mysterious planets,
          and the wonders hidden beyond our world.
        </p>

        <a href="#universe" className="explore-button">
          Explore the Universe <span>↗</span>
        </a>
      </div>

      <div className="hero-bottom">
        <span>01 — BEYOND OUR WORLD</span>
        <span>SCROLL TO DISCOVER ↓</span>
      </div>
    </section>
  );
}

export default Hero;
