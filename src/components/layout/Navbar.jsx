import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        <Link to="/" className="logo">
          Travis
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="#">Destinations</Link>
          <Link to="#">Packages</Link>
          <Link to="#">Contact</Link>
          <Link to="/login" className="nav-cta">
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
