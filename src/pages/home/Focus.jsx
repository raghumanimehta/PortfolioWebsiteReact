import React from "react";
import "./styles/Focus.css";

export default function Focus() {
  return (
    <section className="content-section">
      <div className="focus-section">
        <div className="section-kicker">Recent &amp; Current Work</div>
        <h2>Robotics backends, systems security, and autonomous navigation.</h2>
        <p>
          Most recently, I engineered multithreaded C++ and Python robotics software,
          computer-vision guardrails, and gRPC/FastAPI services at <a href="https://www.redrabbitrobotics.ai/" target="_blank" rel="noopener noreferrer">Red Rabbit Robotics</a>,
          following Linux userspace paging and confidential VM security research at <a href="https://systopia.cs.ubc.ca/" target="_blank" rel="noopener noreferrer">UBC Systopia Lab</a>.
          Right now, I lead the 30-member software team at <a href="https://ubcsailbot.org/" target="_blank" rel="noopener noreferrer">UBC Sailbot</a> and build low-level storage and networking projects in Rust and C++.
        </p>
      </div>
    </section>
  );
}
