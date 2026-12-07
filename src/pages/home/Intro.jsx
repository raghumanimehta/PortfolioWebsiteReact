import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import "./styles/Intro.css"
import profilePic from '../../assets/profile-picture.jpg';


function Intro() {
  const introRef = useRef(null);
  const [profileHeight, setProfileHeight] = useState(null);

  const ensureConsistentHeight = useCallback(() => {
    if (!introRef.current) return;

    if (window.matchMedia("(max-width: 768px)").matches) {
      setProfileHeight(null);
      return;
    }

    setProfileHeight(introRef.current.offsetHeight);
  }, []);

  useEffect(() => {
    ensureConsistentHeight();

    const resizeObserver = new ResizeObserver(() => {
      ensureConsistentHeight();
    });

    if (introRef.current) {
      resizeObserver.observe(introRef.current);
    }

    window.addEventListener("resize", ensureConsistentHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", ensureConsistentHeight);
    };
  }, [ensureConsistentHeight]);

  return (
    <div className='outer-container'>
      <div className='dp-container' style={profileHeight ? { height: `${profileHeight}px` } : undefined}>
        <img src={profilePic} alt="Raghumani Mehta" />
      </div>
      <div className="intro" ref={introRef}>
        <p className="intro-eyebrow">Systems / Robotics / Networking</p>
        <h1 className="hero-name">Raghumani Mehta</h1>
        <dl className="hero-facts" aria-label="Education and co-op availability">
          <div className="hero-fact">
            <dt>Education</dt>
            <dd>
              <strong>UBC · B.Sc. CS, Minor in Physics</strong>
              <span>Expected Nov 2028 · 86.6% avg</span>
            </dd>
          </div>
          <div className="hero-fact">
            <dt>Availability</dt>
            <dd>
              <strong>Winter / Summer 2027 <span className="no-break">Co-op</span></strong>
              <span>Up to 12 months</span>
            </dd>
          </div>
          <div className="hero-fact">
            <dt>Location</dt>
            <dd>
              <strong>Vancouver, BC</strong>
              <span>Open to relocate</span>
            </dd>
          </div>
        </dl>
        <div className="hero-actions" aria-label="Primary links">
          <Link to="/resume" className="primary-link">View Resume</Link>
          <a href="/?section=projects" className="secondary-link" onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            document.getElementById('projects')?.scrollIntoView({
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
            });
          }}>View Projects</a>
          <a href="https://github.com/raghumanimehta" className="secondary-link" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/mehta-raghu" className="secondary-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </div>
  );
}

export default Intro;
