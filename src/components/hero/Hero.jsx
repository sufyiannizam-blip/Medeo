import "./hero.css";
import React from "react";

import heroImeg from "../../assets/eyJidWNrZXQiOiJwcmQtbWVkZW8tdjIiLCJrZXkiOiJ0ZW1wL2NyZWF0ZV9tZWRpYXNfZnJvbV91cGxvYWQvMDFrZ256eTQ3ZTQ5ZDkwdmU2MTRzempwZmoucG5nIiwiZWRpdHMiOnsicmVzaXplIjp7ImZpdCI6ImNvbnRhaW4ifX19.webp";
const Hero = () => {
  return (
    <>
      <div className="hero-esction animate__fadeInUp">
        <div className="hero-text">
          <nav className="breadcrumb">
            <a href="#">Home</a>
            <span class="separator">&rsaquo;</span>
            <a href="#">Features</a>
            <span class="separator">&rsaquo;</span>
            <span class="current">Reaction Video</span>
          </nav>
          <div>
            <h1>Create Viral Reaction Videos with </h1>
            <h1>Medeo AI</h1>
          </div>
          <div>
            <p>
              Generate engaging split-screen reaction videos instantly. AI
              avatars react
              <p>
                to trending content with expressive emotions and dynamic
                captions—
              </p>
            </p>
            <p>perfect for TikTok, YouTube, and Instagram.</p>
          </div>

          <div>
            <button className="btn">Start for Free</button>
          </div>
        </div>
        <div className="hero-img">
          <img src={heroImeg} alt="" />
        </div>
      </div>
    </>
  );
};

export default Hero;
