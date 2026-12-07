import React, { useCallback, useRef, useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./styles/Navbar.css";

const HOME_SCROLL_TARGET_KEY = "portfolio-home-scroll-target";

const navItems = [
    { label: "Home", section: "home" },
    { label: "Experience", section: "experience" },
    { label: "Achievements", section: "achievements" },
    { label: "Projects", section: "projects" },
];

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
    const [menuOpen, setMenuOpen] = useState(false);
    const activeLockRef = useRef({ section: null, until: 0 });
    const navRef = useRef(null);
    const isHomePage = location.pathname === "/";

    const scrollToSection = useCallback((sectionId) => {
        const element = document.getElementById(sectionId);
        if (!element) return false;

        activeLockRef.current = {
            section: sectionId,
            until: Date.now() + 1200,
        };
        setActiveSection(sectionId);

        const navbar = document.querySelector(".navbar");
        const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 0;
        const extraOffset = 8;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
            top: Math.max(elementPosition - navbarHeight - extraOffset, 0),
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
        setMenuOpen(false);
        return true;
    }, []);

    const goToSection = (sectionId, event) => {
        if (event?.currentTarget) {
            event.currentTarget.blur();
        }

        if (!isHomePage) {
            sessionStorage.setItem(HOME_SCROLL_TARGET_KEY, sectionId);
            setMenuOpen(false);
            navigate("/");
            return;
        }

        setMenuOpen(false);
        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => scrollToSection(sectionId));
        });
    };

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        if (!isHomePage) {
            setActiveSection("");
        }
    }, [isHomePage]);

    useEffect(() => {
        if (!isHomePage) return;

        const queryTarget = new URLSearchParams(location.search).get("section");
        const storedTarget = sessionStorage.getItem(HOME_SCROLL_TARGET_KEY) || queryTarget;
        if (!storedTarget) return;

        sessionStorage.removeItem(HOME_SCROLL_TARGET_KEY);
        if (queryTarget) {
            navigate("/", { replace: true });
        }
        window.requestAnimationFrame(() => scrollToSection(storedTarget));
    }, [isHomePage, location.search, navigate, scrollToSection]);

    useEffect(() => {
        if (!menuOpen) return;

        const handleOutsideClick = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    useEffect(() => {
        const clearActiveLock = () => {
            activeLockRef.current = { section: null, until: 0 };
        };

        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            if (!isHomePage) return;

            if (activeLockRef.current.section && Date.now() < activeLockRef.current.until) {
                setActiveSection(activeLockRef.current.section);
                return;
            }

            if (window.scrollY <= 40) {
                setActiveSection("home");
                return;
            }

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
                setActiveSection("contact");
                return;
            }

            const sections = ["home", "experience", "achievements", "projects", "contact"];
            const navbar = document.querySelector(".navbar");
            const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 0;
            const activationLine = navbarHeight + Math.min(window.innerHeight * 0.28, 180);
            let nextActive = "home";

            for (let section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= activationLine) {
                        nextActive = section;
                    }
                }
            }

            setActiveSection(nextActive);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("wheel", clearActiveLock, { passive: true });
        window.addEventListener("touchmove", clearActiveLock, { passive: true });
        handleScroll();
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("wheel", clearActiveLock);
            window.removeEventListener("touchmove", clearActiveLock);
        };
    }, [isHomePage]);

    return (
        <nav ref={navRef} className={`navbar ${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
            <div className="navbar-container">
                <div className="navbar-top-row">
                    <button
                        type="button"
                        onClick={(event) => goToSection("home", event)}
                        className="navbar-logo"
                    >
                        <span className="navbar-logo-name">Raghumani Mehta</span>
                    </button>
                    <div className="mobile-nav-controls">
                        <button
                            type="button"
                            onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
                            className="theme-toggle mobile-theme-toggle"
                            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        >
                            {theme === "dark" ? "Light" : "Dark"}
                        </button>
                        <button
                            type="button"
                            onClick={() => setMenuOpen((open) => !open)}
                            className="menu-toggle"
                            aria-expanded={menuOpen}
                            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        >
                            {menuOpen ? "Close" : "Menu"}
                        </button>
                    </div>
                </div>
                <ul className={`nav-menu ${menuOpen ? "open" : ""}`}>
                    {navItems.map((item) => (
                        <li className="nav-item" key={item.section}>
                            <button
                                type="button"
                                onClick={(event) => goToSection(item.section, event)}
                                className={`nav-link ${isHomePage && activeSection === item.section ? "active" : ""}`}
                            >
                                {item.label}
                            </button>
                        </li>
                    ))}
                    <li className="nav-item resume-nav-item">
                        <NavLink
                            to="/resume"
                            className={({ isActive }) => `nav-link resume-link${isActive ? " active" : ""}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            Resume
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink
                            to="/blog"
                            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            Blog
                        </NavLink>
                    </li>
                    <li className="nav-item desktop-theme-item">
                        <button
                            type="button"
                            onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
                            className="theme-toggle desktop-theme-toggle"
                            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        >
                            {theme === "dark" ? "Light" : "Dark"}
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            type="button"
                            onClick={(event) => goToSection("contact", event)}
                            className={`nav-link ${isHomePage && activeSection === "contact" ? "active" : ""}`}
                        >
                            Contact
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
