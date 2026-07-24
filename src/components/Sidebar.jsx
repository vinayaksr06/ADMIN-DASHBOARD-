import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBed,
  FaClipboardList,
  FaUsers,
  FaTags,
  FaImages,
  FaUtensils,
  FaFileAlt,
  FaChartBar,
  FaSignOutAlt,
  FaHotel,
} from "react-icons/fa";

import "../styles/sidebar.css";

function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/", icon: <FaTachometerAlt /> },
    { name: "Rooms", path: "/rooms", icon: <FaBed /> },
    { name: "Bookings", path: "/bookings", icon: <FaClipboardList /> },
    { name: "Customers", path: "/customers", icon: <FaUsers /> },
    { name: "Offers", path: "/offers", icon: <FaTags /> },
    { name: "Gallery", path: "/gallery", icon: <FaImages /> },
    { name: "Restaurant", path: "/restaurant", icon: <FaUtensils /> },
    { name: "CMS", path: "/cms", icon: <FaFileAlt /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <FaHotel />
        </div>

        <div>
          <h2>NAYAK</h2>
          <span>Luxury Beach Hotel</span>
        </div>
      </div>

      <ul className="menu">
        {menu.map((item) => (
          <li
            key={item.path}
            className={location.pathname === item.path ? "active" : ""}
          >
            <Link to={item.path}>
              <span className="menu-icon">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="logout">
        <FaSignOutAlt />
        <span>Logout</span>
      </div>
    </aside>
  );
}

export default Sidebar;