import React, { useState } from 'react';
import "./styles/Experience.css";
import { TechTag } from "./TechTag.jsx";
import ProjectDiagram from "./Projects/ProjectDiagrams.jsx";
import oblivipagePoster from "../../assets/oblivipage-poster.pdf";

const experiences = [
  {
    labels: ["Work", "Co-op"],
    title: <>Robotics Software Engineer <span className="no-break">Co-op</span></>,
    organization: "Red Rabbit Robotics",
    organizationLink: "https://www.redrabbitrobotics.ai/",
    roleDetail: "Burnaby, BC · On-site",
    duration: "Sept 2026 – Dec 2026",
    tags: ["C++", "Python", "gRPC", "FastAPI", "PyTorch", "CI/CD"],
    bullets: [
      "Engineered C++ and Python robotics software for a multithreaded manipulation system coordinating robot state across computer vision, operator controls, and camera-to-robot calibration over gRPC and FastAPI.",
      "Architected a deterministic software harness and guardrails for computer-vision models, including task-based autonomous model switching, and trained a YOLO11 garment pick-point model in PyTorch with augmented in-house data.",
      "Implemented robot control gateway components for waypoint execution, fault handling, and shutdown sequencing alongside lane-dependent arm approaches and state-transition edge-case handling.",
      "Developed telemetry and logging for sensor data and motor actuations (torque, velocity, position error, and jerk) and streamlined motor gain-tuning workflows to support hardware debugging and calibration.",
      "Migrated company repositories from Bitbucket to GitHub and established CI/CD pipelines and Linux developer workflows."
    ]
  },
  {
    labels: ["Research", "Co-op"],
    title: <>Undergraduate Research Assistant <span className="no-break">Co-op</span></>,
    organization: "Systopia Lab, UBC",
    organizationLink: "https://systopia.cs.ubc.ca/",
    roleDetail: "Vancouver, BC",
    duration: "May 2026 – Aug 2026",
    tags: ["C", "Linux", "userfaultfd", "Path ORAM", "Syscall User Dispatch", "AMD SEV-SNP"],
    diagram: {
      id: "oblivipage",
      caption: "ObliviPage architecture: userspace paging & Path ORAM workflow",
      note: "Preloadable Linux library (liboblivipage.so) with no source or kernel changes. Evaluated on an AMD SEV-SNP CVM across Nginx (1.02×–10.9×), Redis (2.44×–55.9×), and SQLite3 (7.89×–39.6×) for active set sizes N = 128, 256, 512, 1024."
    },
    bullets: [
      "Co-designed ObliviPage (liboblivipage.so), a preloadable C userspace library protecting Confidential Virtual Machines (AMD SEV-SNP / Intel TDX) from hypervisor controlled-channel page-access attacks without source changes or kernel modifications.",
      "Implemented Linux userspace paging using userfaultfd, Syscall User Dispatch (SUD), mmap, and madvise to maintain a configurable active set of N pages, rotating GVA-to-GPA mappings via an ORAM-backed O-Store on eviction and fault.",
      "Engineered the O-Handler fault path around page-fault, syscall, and Path ORAM latency while handling dynamic linking, bootstrapping, and memory-layout constraints.",
      "Evaluated performance overhead and physical-page access-trace obfuscation on an AMD SEV-SNP CVM across Nginx, Redis, and SQLite3, demonstrating the configurable security/performance trade-off across active set sizes N."
    ],
    links: [
      { label: "ObliviPage Poster (PDF)", url: oblivipagePoster }
    ]
  },
  {
    labels: ["Leadership"],
    title: "Software Lead",
    organization: "UBC Sailbot",
    organizationLink: "https://ubcsailbot.org/",
    roleDetail: "Vancouver, BC",
    duration: "Feb 2025 – Present",
    tags: ["ROS 2", "Python", "OMPL", "Docker", "GitHub Actions"],
    bullets: [
      "Lead a 30-member software team across 5 subteams, setting technical direction and coordinating code reviews and integration for Polaris, an autonomous research sailboat.",
      "Design the ROS 2 autonomy architecture and software interfaces, including an RRT*-based OMPL route planner and navigation data flow.",
      "Curtailed unnecessary path-generation runs from multiple times per second to roughly once every several minutes by improving navigation behaviour.",
      "Built Python simulations with mocked wind, GPS, ocean drift, and vessel kinematics, and coordinated Raspberry Pi deployment with electrical and mechanical teams across five successful on-water tests.",
      "Standardized Dockerized Linux builds, GitHub Actions checks, and AI-assisted code review workflows while keeping architectural decisions with the team."
    ],
    links: [
      { label: "GitHub", url: "https://github.com/UBCSailbot/sailbot_workspace" }
    ]
  },
  {
    labels: ["Teaching"],
    title: "Undergraduate Teaching Assistant",
    roleDetail: "CPSC 317: Computer Networking",
    organization: "UBC Department of Computer Science",
    organizationLink: "https://www.cs.ubc.ca/",
    duration: "Jan 2026 – Apr 2026",
    tags: ["C", "Java", "Networking", "Sockets"],
    bullets: [
      "Led tutorials and office hours covering IP forwarding, UDP/TCP transport, POSIX sockets, DNS, HTTP clients, and encryption.",
      "Guided students through debugging C and Java client-server assignments and isolating packet-level protocol bugs."
    ]
  },
  {
    labels: ["Teaching"],
    title: "Undergraduate Teaching Assistant",
    roleDetail: "CPSC 310: Software Engineering",
    organization: "UBC Department of Computer Science",
    organizationLink: "https://www.cs.ubc.ca/",
    duration: "Sept 2025 – Dec 2025",
    tags: ["TypeScript", "Node.js", "Testing", "CI/CD"],
    bullets: [
      "Mentored 50+ students on TypeScript, Node.js, REST APIs, automated testing, and software architecture across a semester-long project.",
      "Conducted code reviews and helped teams resolve CI pipeline failures, test flakiness, and design bottlenecks."
    ]
  }
];

function Experience() {
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (cardKey) => {
    setExpandedCards((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }));
  };

  return (
    <section className="experience content-section">
      <h2>Experience</h2>
      <div className="experience-list content-list">
        {experiences.map((experience) => {
          const cardKey = `${experience.organization}-${experience.roleDetail}-${experience.duration}`;
          const hasCollapsible = Boolean(experience.diagram) || experience.bullets.length > 2;
          const isExpanded = Boolean(expandedCards[cardKey]);
          const leadBullets = hasCollapsible ? experience.bullets.slice(0, 1) : experience.bullets;
          const extraBullets = hasCollapsible ? experience.bullets.slice(1) : [];

          return (
            <article key={cardKey} className="experience-item experience-card">
              <div className="experience-card-header">
                <div className="experience-content">
                  <div className="experience-header">
                    <h3>{experience.title}</h3>
                    <p className="company">
                      {experience.organizationLink ? (
                        <a href={experience.organizationLink} target="_blank" rel="noopener noreferrer">{experience.organization}</a>
                      ) : (
                        experience.organization
                      )}
                    </p>
                    {experience.roleDetail && <p className="role-detail">{experience.roleDetail}</p>}
                  </div>
                  <div className="experience-labels">
                    {experience.labels.map((label) => (
                      <span
                        key={label}
                        className={`experience-label${label === "Co-op" ? " experience-label-accent" : ""}`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="experience-meta">
                  <p className="date">{experience.duration}</p>
                  <div className="tech-tags">
                    {experience.tags.map((tech) => (
                      <TechTag key={tech} tech={tech} />
                    ))}
                  </div>
                </div>
              </div>
              {experience.diagram && (
                <div className={`mobile-collapsible${isExpanded ? " is-expanded" : ""}`}>
                  <ProjectDiagram
                    id={experience.diagram.id}
                    caption={experience.diagram.caption}
                    note={experience.diagram.note}
                  />
                </div>
              )}
              <ul className="experience-bullets">
                {leadBullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
                {extraBullets.map((bullet) => (
                  <li
                    key={bullet}
                    className={`mobile-collapsible-item${isExpanded ? " is-expanded" : ""}`}
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
              {hasCollapsible && (
                <button
                  type="button"
                  className="mobile-expand-btn"
                  onClick={() => toggleCard(cardKey)}
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? "Show less" : (experience.diagram ? "Show diagram & details" : "Show more")}
                </button>
              )}
              {experience.links && experience.links.length > 0 && (
                <div className="achievement-links experience-links" aria-label={`${experience.organization} links`}>
                  {experience.links.map((link) => (
                    <a key={link.label} className="secondary-link" href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Experience;
