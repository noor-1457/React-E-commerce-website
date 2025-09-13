import React from "react";
import "./Hero.css";
import hand_icon from "../Assets/waving-hand.png";
import arrow_icon from "../Assets/right-arrow.png";
import hero_image from "../Assets/hero-image2.png";

export const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>
        <div className="hand-hand-icon">
          <p>new</p>
          <img src={hand_icon} alt="" />
        </div>
        <p>collections</p>
        <p>for everyone</p>
        <div className="hero-latest-btn">
          <div>Latest Collection</div>
          <img src={arrow_icon} alt="" width="40px" height="40px" />
        </div>
      </div>

      <div className="hero-right">
        <img src={hero_image} alt="" width="400px" height="400px" />
      </div>
    </div>
  );
};
