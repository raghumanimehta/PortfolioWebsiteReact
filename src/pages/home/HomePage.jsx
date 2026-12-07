import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Intro from './Intro';
import Focus from './Focus';
import Skills from './Skills';
import Projects from './Projects/Projects'
import Experience from './Experience';
import Contact from './Contact';
import Achievements from './Achievements';

const HOME_SCROLL_TARGET_KEY = "portfolio-home-scroll-target";

function HomePage() {
    const location = useLocation();

    useEffect(() => {
        const hasPendingTarget = Boolean(
            sessionStorage.getItem(HOME_SCROLL_TARGET_KEY)
            || new URLSearchParams(location.search).get("section")
        );
        if (!hasPendingTarget) {
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    }, [location.key, location.search]);

    return (
        <>
            <Navbar />
            <main className="content">
                <section id="home">
                    <Intro />
                </section>
                <section id="focus">
                    <Focus />
                </section>
                <section id="experience">
                    <Experience />
                </section>
                <section id="achievements">
                    <Achievements />
                </section>
                <section id="projects">
                    <Projects />
                </section>
                <section id="skills">
                    <Skills />
                </section>
                <section id="contact">
                    <Contact />
                </section>
            </main>
        </>
    );
}

export default HomePage;
