import React from "react";
import { useNavigate } from "react-router-dom";
import "./navbar.css";

const Navbar = ({ userName }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("email");
    // posts কে রাখা হলো যাতে logout এর পরও সংরক্ষিত থাকে
    alert("Logged out successfully! 👋");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>📱 Social Feed</h2>
        </div>

        <div className="navbar-content">
          <span className="navbar-user">Welcome, {userName}! 👋</span>
          <button className="navbar-profile-btn" onClick={() => navigate("/profile")}>
            👤 Profile
          </button>
          <button className="navbar-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
