import React, { useState } from "react";
import { projects } from "./IProject.ts";
import ProjectDiagram from "./ProjectDiagrams.jsx";
import "../styles/Prjoects.css";

export default function Projects() {
    const [expandedProjects, setExpandedProjects] = useState({});

    const toggleProject = (title) => {
        setExpandedProjects((prev) => ({ ...prev, [title]: !prev[title] }));
    };

    const processProject = () => {
        return projects.map((project) => {
            const isExpanded = Boolean(expandedProjects[project.title]);
            return (
                <article key={project.title} className="experience-item experience-card project">
                    <div className="project-card-body">
                        <div className="course-header">
                            <div className="experience-header">
                                <h3>{project.title}</h3>
                                <span className="project-focus-tag">{project.focus}</span>
                                <p className="date" style={{ textAlign: "left" }}>
                                    {project.duration}
                                </p>
                            </div>
                        </div>
                        <p className="project-impact">{project.impact}</p>
                        <button
                            type="button"
                            className="mobile-expand-btn"
                            onClick={() => toggleProject(project.title)}
                            aria-expanded={isExpanded}
                        >
                            {isExpanded ? "Show less" : (project.diagram ? "Show diagram & details" : "Show more")}
                        </button>
                        <div className={`mobile-collapsible${isExpanded ? " is-expanded" : ""}`}>
                            {project.diagram && (
                                <ProjectDiagram
                                    id={project.diagram.id}
                                    caption={project.diagram.caption}
                                    note={project.diagram.note}
                                />
                            )}
                            <div className="project-detail-grid">
                                <div className="project-detail-block">
                                    <h4>Problem</h4>
                                    <p>{project.problem}</p>
                                </div>
                                <div className="project-detail-block">
                                    <h4>My work</h4>
                                    <ul>
                                        {project.myWork.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="project-footer">
                            <div className="project-tech">
                                <h4>Tech</h4>
                                <div className="tech-tags">
                                    {project.technologies.map((tech) => (
                                        <span key={tech} className="course-tag">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="project-links" aria-label={`${project.title} links`}>
                                <h4>Links</h4>
                                <div>
                                    {project.links.map((link) => (
                                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            );
        });
    };
    return (
        <section className="projects content-section">
            <h2>Projects</h2>
            <div className="ProjectsHolder content-list">
                {processProject()}
            </div>
        </section>
    );
}
