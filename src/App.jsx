import React, { useEffect } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import BlogListPage from "./pages/blog/BlogListPage";
import BlogPostPage from "./pages/blog/BlogPostPage";
import ResumesPage from "./pages/resume/ResumesPage";
import { blogPosts } from "./pages/blog/posts";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
    const navigate = useNavigate();

    useEffect(() => {
        if (window.location.hash.startsWith("#/")) {
            const target = window.location.hash.slice(1);
            navigate(target, { replace: true });
        }
    }, [navigate]);

    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/resume" element={<ResumesPage />} />
            <Route path="/blog" element={<BlogListPage posts={blogPosts.map((post) => post.metadata)} />} />
            <Route
                path="/blog/my-journey-as-a-computer-science-student:y1"
                element={<Navigate to="/blog/my-journey-as-a-computer-science-student-y1" replace />}
            />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}
