import "./Navbar.css";
import { NavLink } from "react-router-dom";
function Navbar() {
  return (
    <nav>
      <h2>MyApp</h2>

      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;