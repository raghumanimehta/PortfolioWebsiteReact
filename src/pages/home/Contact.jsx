import React from "react";
import { Link } from "react-router-dom";
import "./styles/Contact.css";

const contactItems = [
  {
    label: "Email",
    value: "raghumani2003@outlook.com",
    href: "mailto:raghumani2003@outlook.com"
  },
  {
    label: "GitHub",
    value: "github.com/raghumanimehta",
    href: "https://github.com/raghumanimehta"
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mehta-raghu",
    href: "https://www.linkedin.com/in/mehta-raghu"
  },
  {
    label: "Location",
    value: "Vancouver, BC (Open to relocate)"
  },
  {
    label: "Co-op Availability",
    value: "Winter / Summer 2027 · Up to 12 months"
  },
  {
    label: "Most Recent Co-op",
    value: "Robotics Software Engineer Co-op · Red Rabbit Robotics",
    href: "https://www.redrabbitrobotics.ai/"
  }
];

export default function Contact() {
  return (
    <section className="content-section">
      <div className="contact-section">
        <div>
          <h2>Get in touch.</h2>
        </div>
        <div className="contact-grid">
          {contactItems.map((item) => (
            <div key={item.label} className="contact-item">
              <span>{item.label}</span>
              {item.href ? (
                <a href={item.href} target={item.href.startsWith("mailto:") ? undefined : "_blank"} rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}>
                  {item.value}
                </a>
              ) : (
                <strong>{item.value}</strong>
              )}
            </div>
          ))}
        </div>
        <Link className="primary-link contact-resume" to="/resume">
          View Resume
        </Link>
      </div>
    </section>
  );
}
