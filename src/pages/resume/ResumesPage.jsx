import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { resumes } from "./resumes";
import "./ResumesPage.css";

export default function ResumesPage() {
    const [selectedId, setSelectedId] = useState(resumes[0].id);
    const activeResume = resumes.find((item) => item.id === selectedId) || resumes[0];

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, []);

    return (
        <div className="resumes-shell">
            <Navbar />
            <main className="resumes-page">
                <Link className="resumes-back-link" to="/">
                    <span aria-hidden="true">←</span> Back to home
                </Link>

                <header className="resumes-header">
                    <h1>Resumes</h1>
                    <p>
                        Each one-page resume is tailored to a different technical focus. Start with <strong>Systems &amp; Infrastructure</strong> for systems/robotics roles or <strong>General Software Engineering</strong> for generalist roles, or open and download any PDF directly.
                    </p>
                </header>

                <div className="resumes-layout">
                    <section className="resumes-list" aria-label="Resume tracks">
                        {resumes.map((resume) => {
                            const isSelected = resume.id === activeResume.id;
                            return (
                                <article
                                    key={resume.id}
                                    className={`resume-track-card${isSelected ? " active" : ""}`}
                                    onClick={() => setSelectedId(resume.id)}
                                >
                                    <div className="resume-track-top">
                                        <div className="resume-track-heading">
                                            <h2>{resume.title}</h2>
                                            {resume.badge && (
                                                <span className="resume-track-badge">{resume.badge}</span>
                                            )}
                                        </div>
                                        <span className="resume-track-focus">{resume.focus}</span>
                                    </div>
                                    <p className="resume-track-summary">{resume.summary}</p>
                                    <div className="resume-track-highlights">
                                        {resume.highlights.map((highlight) => (
                                            <span key={highlight} className="course-tag">
                                                {highlight}
                                            </span>
                                        ))}
                                    </div>
                                    <div
                                        className="resume-track-actions"
                                        onClick={(event) => event.stopPropagation()}
                                    >
                                        <button
                                            type="button"
                                            className={`resume-preview-btn${isSelected ? " active" : ""}`}
                                            onClick={() => setSelectedId(resume.id)}
                                            aria-pressed={isSelected}
                                        >
                                            {isSelected ? "Previewing" : "Preview"}
                                        </button>
                                        <a
                                            href={resume.file}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="secondary-link resume-action-link resume-open-link"
                                        >
                                            Open PDF
                                        </a>
                                        <a
                                            href={resume.file}
                                            download={resume.downloadName}
                                            className="secondary-link resume-action-link"
                                        >
                                            Download
                                        </a>
                                    </div>
                                </article>
                            );
                        })}
                    </section>

                    <section className="resume-viewer-panel" aria-label={`${activeResume.title} PDF preview`}>
                        <div className="resume-viewer-toolbar">
                            <div className="resume-viewer-meta">
                                <strong>{activeResume.title}</strong>
                                <span>{activeResume.focus}</span>
                            </div>
                            <div className="resume-viewer-actions">
                                <a
                                    href={activeResume.file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="primary-link resume-action-link"
                                >
                                    Open PDF
                                </a>
                                <a
                                    href={activeResume.file}
                                    download={activeResume.downloadName}
                                    className="secondary-link resume-action-link"
                                >
                                    Download
                                </a>
                            </div>
                        </div>
                        <div className="resume-viewer-frame-wrap">
                            <object
                                key={activeResume.id}
                                data={`${activeResume.file}#navpanes=0&view=FitH`}
                                type="application/pdf"
                                aria-label={`${activeResume.title} Resume PDF`}
                                className="resume-viewer-iframe"
                            >
                                <div className="resume-viewer-fallback">
                                    <h3>Inline PDF preview isn’t supported in this browser.</h3>
                                    <p>{activeResume.summary}</p>
                                    <div className="resume-track-highlights">
                                        {activeResume.highlights.map((highlight) => (
                                            <span key={highlight} className="course-tag">
                                                {highlight}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="resume-viewer-actions">
                                        <a
                                            href={activeResume.file}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="primary-link resume-action-link"
                                        >
                                            Open PDF in new tab
                                        </a>
                                        <a
                                            href={activeResume.file}
                                            download={activeResume.downloadName}
                                            className="secondary-link resume-action-link"
                                        >
                                            Download PDF
                                        </a>
                                    </div>
                                </div>
                            </object>
                        </div>
                        <div className="resume-viewer-footer">
                            <span>
                                Preview blank or blocked by your browser?{" "}
                                <a href={activeResume.file} target="_blank" rel="noopener noreferrer">
                                    Open PDF in a new tab
                                </a>{" "}
                                or{" "}
                                <a href={activeResume.file} download={activeResume.downloadName}>
                                    download directly
                                </a>
                                .
                            </span>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
