import "./Hero.css";
import mainImg from "../assets/image.png";
import smallImg from "../assets/image.png";

const Hero = () => {
  const bubbles = Array.from({ length: 15 });

  return (
    <section className="hero" id="home">
      {/* Bubbles */}
      <div className="bubbles-container">
        {bubbles.map((_, index) => {
          const size = 15 + Math.random() * 35;

          return (
            <span
              key={index}
              className="bubble"
              style={{
                left: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDuration: `${8 + Math.random() * 8}s`,
                animationDelay: `${Math.random() * 6}s`,
              }}
            />
          );
        })}
      </div>

      <div className="hero-container">
        {/* LEFT SIDE */}
        <div className="hero-content">
          <span className="hero-tag">
            🫧 Premium Laundry Services
          </span>

          <h1>
            Professional Laundry &
            <span> Dry Cleaning Services</span>
          </h1>

          <p>
            Clean Clothes. Better Care. Fast pickup, premium cleaning and
            doorstep delivery. Experience hassle-free laundry services with
            Kishtwar Laundry Cleaners.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Book Pickup
            </button>

            <a
              href="https://wa.me/917051912391"
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hero-image">
          <div className="main-circle">
            <img src={mainImg} alt="Laundry Service" />
          </div>

          <div className="small-circle">
            <img src={smallImg} alt="Laundry" />
          </div>

          <div className="floating-card card1">
            ✓ Professional Team
          </div>

          <div className="floating-card card2">
            ✓ Affordable Pricing
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;