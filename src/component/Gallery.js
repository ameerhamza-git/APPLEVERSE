import React, { useEffect } from "react";
import "./carasoul.css";
import { initCarousel } from "./carasoul"; // Make sure this exports initCarousel

export default function Gallery() {
  useEffect(() => {
    initCarousel();
  }, []);

  return (
    <div>
      <div className="carasoulContainer">
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>        
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>
        <div className="carasoulItem"></div>
      </div>

      <div className="carasoulNavBar">
        <div className="carasoulBtn">
          <img
            id="prevBtn"
            className="icon"
            src="https://cdn-icons-png.flaticon.com/128/2722/2722991.png"
            alt="Previous"
          />
        </div>

        <div className="carasoulProfileInfo"></div>

        <div className="carasoulInfo">
          <span>Vincent van Gogh</span>
          <span>1853 - 1890</span>
          <span>Zundert, Netherlands</span>
        </div>

        <div className="carasoulSearchBtn">
          <img
            className="icon"
            src="https://cdn-icons-png.flaticon.com/128/2801/2801881.png"
            alt="Search"
          />
        </div>

        <div className="carasoulBtn">
          <img
            id="nextBtn"
            className="icon"
            src="https://cdn-icons-png.flaticon.com/128/2989/2989988.png"
            alt="Next"
          />
        </div>
      </div>
    </div>
  );
}
