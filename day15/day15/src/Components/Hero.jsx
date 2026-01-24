import React from "react";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <h1>
        Turning thoughts into <span>beautiful</span> web stories
      </h1>

      <div className="intro">
        <img src="/profile.jpg" alt="profile" />
        <p>
          Hello, I'm <strong>Talagana Rajesh</strong><br />
          Full Stack Developer
        </p>
      </div>

      <a href="#contact" className="connect-btn">
        Let’s Connect
      </a>
    </section>
  );
};

export default Hero;



