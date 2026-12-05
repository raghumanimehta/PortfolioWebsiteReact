import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { formatPublishedDate } from "./formatPublishedDate";
import "./BlogPages.css";

/** @typedef {import("./types").BlogMetadata} BlogMetadata */

/**
 * @param {{ posts?: BlogMetadata[] }} props
 */
function BlogListPage({ posts = [] }) {
    const hasPosts = posts.length > 0;

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [currentPage]);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    // Extract items for the current page
    const currentPosts = posts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.max(1, Math.ceil(posts.length / itemsPerPage));

    return (
        <div className="blog-shell">
            <Navbar />
            <main className="blog-page blog-page--list">
                <header className="blog-intro">
                    <h1>Writing</h1>
                    <p>Notes on computer science, building software, and figuring things out along the way.</p>
                </header>
                {hasPosts ? (
                    <section className="blog-list" aria-label="Blog posts">
                        {currentPosts.map((post) => (
                            <Link className="blog-card__link" to={`/blog/${post.slug}`} key={post.slug}>
                                <article className={`blog-card${post.coverImage ? " blog-card--with-cover" : ""}`}>
                                    {post.coverImage ? (
                                        <div className="blog-card__cover-wrapper">
                                            <img
                                                className="blog-card__cover"
                                                src={post.coverImage}
                                                alt={`${post.title} cover`}
                                            />
                                        </div>
                                    ) : null}
                                    <div className="blog-card__body">
                                        <div className="blog-card__meta">
                                            <time dateTime={post.publishedAt}>{formatPublishedDate(post.publishedAt)}</time>
                                            {post.readingTime ? <span>{post.readingTime}</span> : null}
                                            {post.featured ? <span>Featured</span> : null}
                                        </div>
                                        <h2>{post.title}</h2>
                                        <p>{post.excerpt}</p>
                                        {post.tags.length > 0 ? (
                                            <ul className="blog-tag-list" aria-label={`${post.title} tags`}>
                                                {post.tags.map((tag) => (
                                                    <li key={tag}>{tag}</li>
                                                ))}
                                            </ul>
                                        ) : null}
                                        <span className="blog-card__cta">Read article <span aria-hidden="true">↗</span></span>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </section>
                ) : (
                    <section className="blog-empty-state" aria-live="polite">
                        <p className="blog-empty-state__eyebrow">No posts wired in yet</p>
                        <h2>Your blog list scaffold is ready.</h2>
                        <p>
                            Pass a <code>BlogMetadata[]</code> into <code>BlogListPage</code> when you are ready to
                            add pagination and real post summaries.
                        </p>
                    </section>
                )}


                {totalPages > 1 && <section className="blog-pagination" aria-label="Blog pagination">
                    <div className="blog-pagination__controls">
                        <button type="button"
                            className="blog-pagination__button"
                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}>Previous</button>
                        <span className="blog-pagination__status">Page {currentPage} of {totalPages}</span>
                        <button type="button"
                            className="blog-pagination__button"
                            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}>
                            Next
                        </button>
                    </div>
                </section>}
            </main>
        </div>
    )
}

export default BlogListPage;
