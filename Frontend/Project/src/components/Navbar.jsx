import { useEffect, useState } from "react";
import { useAuth } from "./Context/Contextapi";
import { Link, Outlet, useLocation } from "react-router-dom";

const Navbar = () => {
  let { token, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => setOpen(false);

  // close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // stronger shadow once the page has been scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const authLinks = (
    <>
      {!token ? (
        <Link to="/signup" className="register-button" onClick={closeMenu}>
          SignUp
        </Link>
      ) : (
        ""
      )}
      {!token ? (
        <Link to="/login" className="register-button" onClick={closeMenu}>
          Login
        </Link>
      ) : (
        <Link
          onClick={() => {
            logout();
            closeMenu();
          }}
          to="/"
          className="register-button"
        >
          Logout
        </Link>
      )}
    </>
  );

  return (
    <div>
      <nav className={`header${scrolled ? " scrolled" : ""}`}>
        <div className="logoBlock">
          <h1 className="logo">EduTech</h1>
        </div>
        <ul id="primary-nav" className={`nav-links${open ? " active" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/all-bootcamps" onClick={closeMenu}>
              Bootcamps
            </Link>
          </li>
          <li>
            <Link to="/careers" onClick={closeMenu}>
              Careers
            </Link>
          </li>
          <li>
            <Link to="/aboutus" onClick={closeMenu}>
              AboutUs
            </Link>
          </li>
          <li>
            <Link to="/profile" onClick={closeMenu}>
              Profile
            </Link>
          </li>
          {/* login / signup live inside the menu on small screens */}
          <li className="nav-auth-mobile">{authLinks}</li>
        </ul>
        <div className="button_block">{authLinks}</div>
        <button
          type="button"
          className={`menu-icon${open ? " open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      <Outlet />
    </div>
  );
};

export default Navbar;
