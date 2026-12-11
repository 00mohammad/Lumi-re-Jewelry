import Logo from "../components/common/Logo.jsx";
import { socials } from "../constants/socials.js";
import { asset } from "../utils/asset.js";

export default function Footer() {
  return (
    <footer>
      <section className="footer-main">
        <div className="footer-container">
          <div className="footer-image footer-image-left">
            <img
              src={asset("images/jewelry-product-01.png")}
              alt="Diamond bow ring"
              width="543"
              height="654"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="footer-center">
            <div className="footer-image footer-image-top">
              <img
                src={asset("images/jewelry-product-03.png")}
                alt="A selection of fine jewelry"
                width="317"
                height="317"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="footer-newsletter">
              <p>
                Get informed about new
                <br />
                products by signing up for
                <br />
                Khurshid newsletter
              </p>

              <a href="#" className="newsletter-button">
                <svg
                  className="newsletter-button-bg"
                  viewBox="0 0 300 80"
                  aria-hidden="true"
                >
                  <path
                    d="M40 0 H176 C194 0 202 24 216 24 C230 24 238 0 256 0 H260 A40 40 0 0 1 260 80 H256 C238 80 230 56 216 56 C202 56 194 80 176 80 H40 A40 40 0 0 1 40 0 Z"
                    fill="#DDA247"
                  />
                </svg>

                <span className="newsletter-text">Newsletters</span>

                <svg
                  className="newsletter-arrow"
                  viewBox="0 0 28 28"
                  aria-hidden="true"
                >
                  <path
                    d="M5 23 L23 5 M8 5 H23 V20"
                    fill="none"
                    stroke="#111"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-right">
            <img
              className="footer-sun-jewelry"
              src={asset("images/sun-jewelry.png")}
              alt="Sun Jewelry"
              width="233"
              height="233"
              loading="lazy"
              decoding="async"
            />

            <div className="footer-image footer-image-bottom">
              <img
                src={asset("images/jewelry-product-02.png")}
                alt="Diamond bracelet"
                width="317"
                height="317"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="footer-bottom">
        <div className="footer-bottom-container">
          <Logo variant="footer" />

          <p className="footer-copyright">Written by Programmer Honarmand</p>

          <div className="footer-socials">
            {socials.map((social) => (
              <a
                href={social.href}
                aria-label={social.label}
                key={social.label}
                {...(social.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <img src={asset(social.icon)} alt="" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </footer>
  );
}
