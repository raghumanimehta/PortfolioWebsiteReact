import React from 'react';
import "./styles/Experience.css";
import { TechTag } from "./TechTag.jsx";

const experiences = [
  {
    labels: ["Work", "Co-op"],
    title: "Robotics Software Engineer Co-op",
    organization: "Red Rabbit Robotics",
    organizationLink: "https://www.redrabbitrobotics.ai/",
    roleDetail: "Burnaby, BC · On-site",
    duration: "Sept 2026 - Dec 2026",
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
    title: "Undergraduate Research Assistant Co-op",
    organization: "Systopia Lab, UBC",
    organizationLink: "https://systopia.cs.ubc.ca/",
    roleDetail: "Vancouver, BC",
    duration: "May 2026 - Aug 2026",
    tags: ["C", "Linux", "userfaultfd", "Virtual Memory", "Cloud Security"],
    bullets: [
      "Built a C framework to protect confidential virtual machines from memory access-pattern leakage caused by an untrusted hypervisor.",
      "Implemented Linux userspace paging with userfaultfd, mmap, page-fault handling, and controlled remapping to obscure page-level access patterns.",
      "Designed the paging path around page-fault and syscall overhead while accounting for dynamic linking and memory-layout constraints.",
      "Evaluated the framework on Nginx, Redis, and SQLite to measure obfuscation and performance overhead, and authored system design and research documentation."
    ]
  },
  {
    labels: ["Leadership"],
    title: "Software Lead",
    organization: "UBC Sailbot",
    organizationLink: "https://ubcsailbot.org/",
    roleDetail: "Vancouver, BC",
    duration: "Feb 2025 - Present",
    tags: ["ROS 2", "Python", "OMPL", "Docker", "GitHub Actions"],
    bullets: [
      "Lead a 30-member software team across 5 subteams, setting technical direction and coordinating code reviews and integration for Polaris, an autonomous research sailboat.",
      "Design the ROS 2 autonomy architecture and software interfaces, including an RRT*-based OMPL route planner and navigation data flow.",
      "Curtailed unnecessary path-generation runs from multiple times per second to roughly once every several minutes by improving navigation behaviour.",
      "Built Python simulations with mocked wind, GPS, ocean drift, and vessel kinematics, and coordinated Raspberry Pi deployment with electrical and mechanical teams across five successful on-water tests.",
      "Standardized Dockerized Linux builds, GitHub Actions checks, and AI-assisted code review workflows while keeping architectural decisions with the team."
    ]
  },
  {
    labels: ["Teaching"],
    title: "Undergraduate Teaching Assistant",
    roleDetail: "CPSC 317: Computer Networking",
    organization: "UBC Department of Computer Science",
    organizationLink: "https://www.cs.ubc.ca/",
    duration: "Jan 2026 - Apr 2026",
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
    duration: "Sept 2025 - Dec 2025",
    tags: ["TypeScript", "Node.js", "Testing", "CI/CD"],
    bullets: [
      "Mentored 50+ students on TypeScript, Node.js, REST APIs, automated testing, and software architecture across a semester-long project.",
      "Conducted code reviews and helped teams resolve CI pipeline failures, test flakiness, and design bottlenecks."
    ]
  }
];

function Experience() {
  return (
    <section className="experience content-section">
      <h2>Experience</h2>
      <div className="experience-list content-list">
        {experiences.map((experience) => (
          <article key={`${experience.title}-${experience.roleDetail}-${experience.duration}`} className="experience-item experience-card">
            <div className="experience-card-header">
              <div className="experience-content">
                <div className="experience-header">
                  <h3>{experience.title}</h3>
                  {experience.roleDetail && <p className="role-detail">{experience.roleDetail}</p>}
                  <p className="company">
                    {experience.organizationLink ? (
                      <a href={experience.organizationLink} target="_blank" rel="noopener noreferrer">{experience.organization}</a>
                    ) : (
                      experience.organization
                    )}
                  </p>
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
            <ul className="experience-bullets">
              {experience.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
