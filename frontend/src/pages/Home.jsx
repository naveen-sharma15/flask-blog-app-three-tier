import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { Link } from "react-router-dom";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axiosClient.get("/posts").then((res) => {
      setPosts(res.data);
    });
  }, []);

  const featured = posts.length > 0 ? posts[0] : null;

  return (
    <>

      {/* HERO SECTION */}
      <section className="hero text-white text-center">
        <div className="container">
          <h1 className="fw-bold">Welcome to FlaskBlog</h1>
          <p className="mt-3">
            A beautiful, modern, gradient-powered blog platform.
          </p>

          <div className="d-flex justify-content-center mt-4">
            <input
              type="text"
              className="search-input form-control form-control-lg rounded-pill px-4 shadow-lg"
              placeholder="Search articles..."
              style={{ maxWidth: "480px", height: "52px" }}
            />
          </div>
        </div>
      </section>

      <div className="container mt-5">

        {/* FEATURED POST */}
        <h3 className="fw-bold mb-3">Featured Post ⭐</h3>

        <div className="featured-card p-5 rounded-4 shadow-lg bg-white">
          {featured ? (
            <>
              <h2 className="fw-bold">{featured.title}</h2>
              <p className="mt-2">{featured.content.substring(0, 200)}...</p>

              <div className="mt-3">
                <span className="badge bg-primary">New</span>
                <span className="badge bg-secondary ms-2">Trending</span>
              </div>

              <Link to={`/post/${featured.id}`} className="btn btn-primary mt-4 px-4">
                Read Featured →
              </Link>
            </>
          ) : (
            <p>No posts yet.</p>
          )}
        </div>
      </div>

      {/* LATEST POSTS */}
      <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold">Latest Posts</h3>
        </div>

        <div className="row g-4">
          {posts.map((p) => (
            <div className="col-lg-4 col-md-6" key={p.id}>
              <div className="post-card p-4 rounded-4 shadow-sm bg-white">
                <h5 className="fw-bold">{p.title}</h5>
                <p className="mt-2">{p.content.substring(0, 150)}...</p>

                <p className="text-muted small mt-2">
                  By: <strong>{p.author}</strong>
                </p>

                <Link to={`/post/${p.id}`} className="btn btn-primary mt-3 px-4">
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
