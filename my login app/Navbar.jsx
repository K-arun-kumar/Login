
import { Link } from "react-router-dom";

function Navbar({ user }) {
  return (
    <nav className="navbar">
      <h2 className="logo">
        {user ? user.email.charAt(0).toUpperCase() : "Login"}
      </h2>
      <div>
        <Link to="/">Login</Link>
        {user && <Link to="/nxt">NXT Page</Link>}
      </div>
    </nav>
  );
}

export default Navbar;
