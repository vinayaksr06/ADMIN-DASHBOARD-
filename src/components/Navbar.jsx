import {
  FaBell,
  FaSearch,
  FaCog,
} from "react-icons/fa";

import "../styles/navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <h2>Luxury Hotel Admin</h2>
        <p>Welcome back, Administrator 👋</p>
      </div>

      <div className="nav-right">
        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search rooms, bookings..."
          />
        </div>

        <button className="icon-btn">
          <FaBell />
          <span className="badge">3</span>
        </button>

        <button className="icon-btn">
          <FaCog />
        </button>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Admin"
          />

          <div className="profile-info">
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;