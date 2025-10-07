

import { Link, useNavigate } from "react-router-dom";

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirm = window.confirm("Are you sure you want to logout?");
    console.log("confirm",confirm);
    if (confirm) {
      setUser(null);
      navigate("/");
    }
  };

  
  const firstLetter =
    user && user.email ? user.email.charAt(0).toUpperCase() :"";

  return (
    <nav className="navbar">
     
      <div className="navbar-left">
        
        {!user ? (
          <></>
        ) : (
          <>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About us</Link>
            <Link to="/help" className="nav-link">Help</Link>
            <Link to="/nxt" className="nav-link">NXT Page</Link>

          </>
        )}
        
      </div>

      <div className="navbar-right">
         {firstLetter ? (
          <div onClick={handleLogout} className="avatar">{firstLetter}</div>
        ) : (
          <img
          src="/profile-logo.webp"
          alt="Default Logo"
          className="navbar-logo" />
        )}
        </div>
    </nav>
  );
}

export default Navbar;

