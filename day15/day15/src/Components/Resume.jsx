import React from "react";
import resume from "../assets/resume.pdf";
import "./style.css";

const Resume = () => {
  return (
    <section id="resume" className="resume-section">
      <h2 className="resume-title">Resume</h2>

      <div className="resume-container">
        <iframe
          src={resume}
          title="Resume"
          className="resume-frame"
        ></iframe>
      </div>

      <div className="resume-buttons">
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className="resume-btn view"
        >
          👁 View Fullscreen
        </a>

        <a
          href={resume}
          download
          className="resume-btn download"
        >
          📄 Download Resume
        </a>
      </div>
    </section>
  );
};

export default Resume;
