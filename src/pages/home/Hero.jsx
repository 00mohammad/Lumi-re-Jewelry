import { asset } from "../../utils/asset.js";

export default function Hero() {
  return (
    <section className="hero" aria-label="Lumière Jewelry introduction">
      <div className="header-bottom">
        <div className="hero-content">
          <h1 className="hero-title">
            Disc
            <span className="hero-word">
              <span className="hero-oval"></span>
            </span>
            <span className="hero-ver">ver the</span>
          </h1>

          <h2 className="hero-title">best jewelry</h2>
          <h2 className="hero-title">in the world</h2>

          <p>
            Exquisite adornments for every occasion,
            Crafted with precision and passion.
            Elegance and glamour in every design,
            Indulge in luxury, make every moment sublime.
          </p>

          <img className="hero-accent-image" src={asset("images/hero-accent.png")} alt="" width="142" height="142" fetchPriority="high" />
        </div>

        <div className="hero-image">
          <img className="hero-main-image" src={asset("images/hero-jewelry-desktop.png")} alt="A selection of fine jewelry" width="613" height="716" fetchPriority="high" />
        </div>
      </div>

      <img className="hero-secondary-image hero-desktop-image" src={asset("images/hero-jewelry-desktop.png")} alt="" width="613" height="716" fetchPriority="high" />
      <img className="hero-secondary-image hero-mobile-image" src={asset("images/hero-jewelry-mobile.png")} alt="" width="336" height="387" fetchPriority="high" />
    </section>
  );
}
