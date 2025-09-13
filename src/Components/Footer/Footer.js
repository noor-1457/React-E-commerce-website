import React from "react";
import "./Footer.css";
import logo from "../Assets/ecommerce-logo-png-13.png";
import insta_icon from "../Assets/insta-png.png";
import fb_icon from "../Assets/fb-png.png";
import git_icon from "../Assets/github-png.png";
export const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-logo">
        <img src={logo} alt="" width="50px" height="50px" />
        <p>Dukaan.com</p>
      </div>
      <ul className="footer-links">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <div className="footer-social-icon">
        <div className="footer-icons-container">
          <img src={insta_icon} alt="" />
        </div>
        <div className="footer-icons-container">
          <img src={fb_icon} alt="" />
        </div>
        <div className="footer-icons-container">
          <img src={git_icon} alt="" />
        </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2025 - All Right Reserved</p>
      </div>
    </div>
  );
};
