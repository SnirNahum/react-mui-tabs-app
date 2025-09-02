import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <header className="header">
      <div className="header-logo">My App</div>
      <nav className="header-nav">
        <ul className="header-links">
          <li>
            <NavLink to="/" end className="header-link">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="header-link">
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
