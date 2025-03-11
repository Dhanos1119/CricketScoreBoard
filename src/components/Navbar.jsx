/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ Ensure Link is correctly imported
import "./Navbar.css";
import admin from './admin.png'; // Admin Image

const Navbar = () => {
  

  return (
    <nav className="navbar">
      {/* Admin Icon */}
      <img src={admin} alt="Admin" className="admin" />
      {/* Navigation Links */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/livescore">Live Score</Link></li>
        <li><Link to="/results">Results</Link></li>
        <li><Link to="/upcomingmatches" >Upcoming Matches</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
