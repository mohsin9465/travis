import Navbar from "../components/layout/Navbar";
import Button from "@mui/material/Button";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Explore the World with Travis</h1>
          <p>
            Discover unforgettable destinations, curated tours, and seamless
            travel experiences — all in one place.
          </p>
          <div className="hero-actions">
            <button className="primary-btn">Plan Your Trip</button>
            <Button variant="outlined">View Packages</Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h2>Why Travel with Us</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>🌍 Worldwide Destinations</h3>
            <p>From beaches to mountains, explore trips across the globe.</p>
          </div>

          <div className="feature-card">
            <h3>🧭 Expert Guides</h3>
            <p>Travel with experienced professionals who know every detail.</p>
          </div>

          <div className="feature-card">
            <h3>💼 Hassle-Free Planning</h3>
            <p>We handle bookings, stays, and itineraries for you.</p>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="destinations">
        <h2>Popular Destinations</h2>

        <div className="destination-grid">
          <div className="destination-card">
            <span>Paris</span>
          </div>
          <div className="destination-card">
            <span>Bali</span>
          </div>
          <div className="destination-card">
            <span>Dubai</span>
          </div>
          <div className="destination-card">
            <span>Switzerland</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Your Journey Starts Here</h2>
        <p>Sign in and start planning your next adventure today.</p>
        <button className="primary-btn">Get Started</button>
      </section>
    </>
  );
}
