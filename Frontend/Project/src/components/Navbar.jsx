import { useAuth } from "./Context/Contextapi";
import { Link, Outlet } from "react-router-dom";

const Navbar = () => {
  let { token, logout } = useAuth();
  return (
    <div>
      <nav className="header">
        <div className="logoBlock">
          <h1 className="logo">EduTech</h1>
        </div>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/all-bootcamps">Bootcamps</Link>
          </li>
          <li>
            <Link to="/careers">Careers</Link>
          </li>
          <li>
            <Link to="/aboutus">AboutUs</Link>
          </li>
          <li>
            <Link to="/profile">Profile</Link>
          </li>
        </ul>
        <div className="button_block">
          {!token ? (
            <Link to="/signup" className="register-button">
              SignUp
            </Link>
          ) : (
            ""
          )}
          {!token ? (
            <Link to="/login" className="register-button">
              Login
            </Link>
          ) : (
            <Link onClick={logout} to="/" className="register-button">
              Logout
            </Link>
          )}
        </div>
      </nav>
      <Outlet />
    </div>
  );
};

export default Navbar;
